"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useTheme } from "next-themes";
import { ArrowRight, BarChart3, Play, BookOpen, Briefcase, Calendar, CalendarDays, FileText, Layers, Mail, Moon, Plus, Minus, Sun, User, X } from "lucide-react";
import { allPosts } from "@/lib/posts";
import { sfx, startAmbient, stopAmbient } from "@/lib/ambient";
import Typewriter from "@/components/Typewriter";
import LogoMark from "@/components/LogoMark";
import SceneIntro from "./SceneIntro";
import ScenePanel from "./ScenePanels";
import Stage2D from "./Stage2D";
import type { StageApi } from "./stage";
import { hotspots, isSceneId, links, type SceneId } from "@/lib/scene";

// The 3D room (three.js) is its own chunk: it loads only here, never on other pages.
const Stage3D = dynamic(() => import("./Stage3D"), { ssr: false });

const SEEN_KEY = "scene_intro_seen_v1";

// What each contents entry holds, in a line. Taken from the panels themselves: nothing new is claimed here.
const MENU_ICON = { work: Briefcase, call: CalendarDays, about: User, services: Layers, record: BarChart3, writing: BookOpen, resume: FileText, contact: Mail } as const;
const MENU_BLURB: Record<SceneId, string> = {
  work: "Systems I have built: what was wrong, and what each one does now.",
  call: "Twenty minutes, no pitch. An honest answer on whether automation is worth it.",
  about: "From teaching Mathematics to building AI systems for businesses.",
  services: "Fixed scope, fixed price, fixed date, quoted in writing first.",
  record: "1,500+ professionals trained, 10+ organizations, 3+ years automating.",
  writing: allPosts[0] ? `Latest: ${allPosts[0].h1}` : "Plain-language guides on AI automation.",
  resume: "AI Engineer and Automation Specialist. Read it or download the PDF.",
  contact: "WhatsApp is fastest. Lagos, working with clients worldwide.",
};
const MUTE_KEY = "scene_muted_v1";

/**
 * The home page shell: doors, contents menu, panels, controls. It hosts either
 * the live 3D room or, when 3D can't run, the illustrated room. Deep links
 * (/?open=work) open a panel directly; ?view=2d / ?view=3d force a stage.
 */
const SECRETS: Record<string, string> = {
  plane: "the paper plane", cat: "the sleeping cat", robot: "the desk robot", chair: "the spinning chair",
  mug: "the coffee mug", clock: "the wall clock", plant: "the plants", photo: "the wall photos", rain: "the rain",
};

export default function Scene({ children }: { children?: React.ReactNode }) {
  const { resolvedTheme, setTheme } = useTheme();
  // The theme is only known in the browser: render the neutral state on the server so hydration matches.
  const mounted = useSyncExternalStore(
    () => () => undefined,
    () => true,
    () => false,
  );
  const dark = mounted && resolvedTheme === "dark";

  const [mode, setMode] = useState<"2d" | "3d" | null>(null);
  const [stageReady, setStageReady] = useState(false);
  const [intro, setIntro] = useState(true);
  const [entered, setEntered] = useState(false);
  const [tour, setTour] = useState<number | null>(null);
  const [lamp, setLamp] = useState(false);
  const [open, setOpen] = useState<SceneId | null>(null);
  const [menu, setMenu] = useState(false);
  const api = useRef<StageApi | null>(null);
  const [muted, setMuted] = useState(false);
  const mutedRef = useRef(false);

  // Sound: browsers need a gesture first, so the beat starts on the visitor's first
  // click or key (the "Come in" button, usually). The choice to mute is remembered.
  useEffect(() => {
    let saved = false;
    try {
      saved = window.localStorage.getItem(MUTE_KEY) === "1";
    } catch {
      /* ignore */
    }
    mutedRef.current = saved;
    const t = window.setTimeout(() => setMuted(saved), 0);
    const kick = () => {
      if (!mutedRef.current) startAmbient();
      window.removeEventListener("pointerdown", kick);
      window.removeEventListener("keydown", kick);
    };
    window.addEventListener("pointerdown", kick);
    window.addEventListener("keydown", kick);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("pointerdown", kick);
      window.removeEventListener("keydown", kick);
    };
  }, []);

  const toggleSound = useCallback(() => {
    const next = !mutedRef.current;
    mutedRef.current = next;
    setMuted(next);
    try {
      window.localStorage.setItem(MUTE_KEY, next ? "1" : "0");
    } catch {
      /* ignore */
    }
    window.dispatchEvent(new Event("scene-muted"));
    if (next) stopAmbient();
    else startAmbient();
  }, []);

  /* ── Panels and deep links ── */
  const openPanel = useCallback((id: SceneId | null) => {
    setOpen(id);
    setMenu(false);
    setTour(null);
    const url = new URL(window.location.href);
    if (id) url.searchParams.set("open", id);
    else url.searchParams.delete("open");
    window.history.replaceState(null, "", `${url.pathname}${url.search}`);
  }, []);

  useEffect(() => {
    // Decide, once: which stage to run, and whether this visitor needs the doors.
    const params = new URLSearchParams(window.location.search);
    const param = params.get("open");
    const force = params.get("view");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let webgl = false;
    try {
      const c = document.createElement("canvas");
      webgl = !!(c.getContext("webgl2") || c.getContext("webgl"));
    } catch {
      webgl = false;
    }
    const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
    const weak = (nav.deviceMemory ?? 8) < 3 || nav.connection?.saveData === true;
    const next: "2d" | "3d" = force === "2d" ? "2d" : force === "3d" ? "3d" : webgl && !weak ? "3d" : "2d";

    let seen = false;
    try {
      seen = window.sessionStorage.getItem(SEEN_KEY) === "1";
    } catch {
      /* storage blocked: show the doors */
    }

    const t = window.setTimeout(() => {
      setMode(next);
      if (isSceneId(param)) setOpen(param);
      if (isSceneId(param) || reduced || seen) {
        setIntro(false);
        setEntered(true);
      }
    }, 0);
    return () => window.clearTimeout(t);
  }, []);

  const finishIntro = useCallback(() => {
    setIntro(false);
    try {
      window.sessionStorage.setItem(SEEN_KEY, "1");
    } catch {
      /* ignore */
    }
  }, []);

  useEffect(() => {
    if (!open && !menu && tour === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (tour !== null && e.key === "Escape") {
        setTour(null);
        return;
      }
      if (menu && !open && /^[1-8]$/.test(e.key)) {
        openPanel(hotspots[Number(e.key) - 1].id);
        return;
      }
      if (e.key !== "Escape") return;
      if (open) openPanel(null);
      else setMenu(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, menu, tour, openPanel]);

  // Little secrets in the room (click the plane, the cat, the chair...). Found ones are remembered.
  const [found, setFound] = useState<string[]>([]);
  const [toast, setToast] = useState<string | null>(null);
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("scene_found_v1") || "[]");
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (Array.isArray(saved)) setFound(saved.filter((x) => typeof x === "string"));
    } catch {}
  }, []);
  useEffect(() => {
    let t = 0;
    const onFound = (e: Event) => {
      const name = (e as CustomEvent<string>).detail;
      if (!SECRETS[name]) return;
      setFound((cur) => {
        if (cur.includes(name)) return cur;
        const next = [...cur, name];
        try { localStorage.setItem("scene_found_v1", JSON.stringify(next)); } catch {}
        setToast(next.length === Object.keys(SECRETS).length ? "You found every secret in the room. Thank you for looking so closely." : `Found: ${SECRETS[name]} · ${next.length} of ${Object.keys(SECRETS).length}`);
        window.clearTimeout(t);
        t = window.setTimeout(() => setToast(null), 3200);
        return next;
      });
    };
    window.addEventListener("scene-found", onFound);
    return () => { window.removeEventListener("scene-found", onFound); window.clearTimeout(t); };
  }, []);

  // Closing the menu without choosing sends the camera back from any preview.
  useEffect(() => {
    if (!menu && !open && tour === null) api.current?.peek?.(null);
  }, [menu, open, tour]);

  // The tour: fly to each object in turn, a few seconds apiece.
  useEffect(() => {
    if (tour === null) return;
    api.current?.peek?.(hotspots[tour].id);
    const id = window.setTimeout(() => setTour(tour >= hotspots.length - 1 ? null : tour + 1), 4200);
    return () => window.clearTimeout(id);
  }, [tour]);
  const startTour = () => {
    openPanel(null);
    setMenu(false);
    setTour(0);
  };

  const onReady = useCallback(() => setStageReady(true), []);
  // The doors begin to open: the latch, the creak, a few footsteps, and the camera walks in.
  const onOpening = useCallback(() => {
    setEntered(true);
    api.current?.enter?.();
    window.setTimeout(() => sfx("door"), 160);
    [900, 1400, 1900, 2400].forEach((ms) => window.setTimeout(() => sfx("step"), ms));
  }, []);
  const onFail = useCallback(() => setMode("2d"), []);
  const onLamp = useCallback(() => setLamp((v) => !v), []);

  const current = hotspots.find((h) => h.id === open) ?? null;
  const stageProps = { lamp, dark, open, intro, onOpen: openPanel, onLamp, music: !muted, onMusic: toggleSound, onReady, onFail, apiRef: api };

  return (
    <div className={`scene ${entered ? "entered" : ""} ${lamp ? "lamp-on" : ""} ${menu ? "menu-open" : ""} ${open ? "panel-open" : ""}`}>
      {mode === "3d" && <Stage3D {...stageProps} />}
      {mode === "2d" && <Stage2D {...stageProps} />}

      {/* ── Controls laid over the room ── */}
      <header className="scene-top">
        <div className="scene-bar">
          <button type="button" className="scene-btn" onClick={() => setMenu((v) => !v)} aria-expanded={menu} aria-controls="scene-menu">
            <span className="scene-burger" data-open={menu} aria-hidden><i /><i /></span>
            <span className="sr-only">{menu ? "Close contents" : "Open contents"}</span>
          </button>
          <span className="scene-name"><LogoMark size={28} />Israel Afolabi</span>
          <div className="flex items-center gap-2">
            <a href={links.cal} target="_blank" rel="noopener noreferrer" className="scene-btn scene-cta">
              <Calendar className="h-4 w-4" /> <span>Book a call</span>
            </a>
            <Link href="/overview" className="scene-btn scene-link">Plain page</Link>
            <button
              type="button"
              className="scene-btn"
              onClick={toggleSound}
              aria-pressed={!muted}
              aria-label={muted ? "Turn the music on" : "Turn the music off"}
            >
              <span className="eq" data-on={!muted} aria-hidden><i /><i /><i /><i /></span>
            </button>
            <button
              type="button"
              className="scene-btn"
              onClick={() => setTheme(dark ? "light" : "dark")}
              aria-label={dark ? "Switch to day" : "Switch to night"}
              suppressHydrationWarning
            >
              {dark ? <Sun className="h-[18px] w-[18px]" /> : <Moon className="h-[18px] w-[18px]" />}
            </button>
          </div>
        </div>
        <div className="scene-issue">{children}</div>
      </header>

      <section className="scene-title" aria-label="Introduction">
        <h1>
          Israel Afolabi
          <span className="sr-only">
            : AI Engineer, AI Automation Specialist and Agentic AI Builder. I build AI systems that make your
            business run itself.
          </span>
        </h1>
        {!intro && (
          <Typewriter
            text="AI engineer. This is my desk: have a look around."
            startDelay={500}
            speed={34}
            className="scene-sub"
          />
        )}
        <p className="scene-hint">Drag to look around · scroll to zoom · click anything{found.length > 0 && ` · secrets ${found.length}/${Object.keys(SECRETS).length}`}</p>
        <Link href="/overview" className="scene-plain">
          Prefer a plain page? <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </section>

      <div className="scene-zoom" role="group" aria-label="Zoom">
        <button type="button" className="scene-btn" onClick={() => api.current?.zoomBy(1 / 1.35)} aria-label="Zoom out"><Minus className="h-4 w-4" /></button>
        <button type="button" className="scene-btn scene-tour-btn" onClick={startTour}><Play className="h-3.5 w-3.5" /> Tour</button>
        <button type="button" className="scene-btn scene-fit" onClick={() => api.current?.fit()}>Fit</button>
        <button type="button" className="scene-btn" onClick={() => api.current?.zoomBy(1.35)} aria-label="Zoom in"><Plus className="h-4 w-4" /></button>
      </div>

      {toast && <div className="found-toast" role="status">{toast}</div>}

      {tour !== null && (
        <div className="tour-cap" role="status">
          <span className="tour-step">{String(tour + 1).padStart(2, "0")} / {String(hotspots.length).padStart(2, "0")}</span>
          <strong className="tour-title">{hotspots[tour].label}</strong>
          <span className="tour-desc">{MENU_BLURB[hotspots[tour].id]}</span>
          <span className="tour-actions">
            <button type="button" onClick={() => openPanel(hotspots[tour].id)}>Open</button>
            <button type="button" onClick={() => setTour(null)}>Stop</button>
          </span>
          <i key={tour} className="tour-bar" />
        </div>
      )}

      {/* ── Contents (the menu) ── */}
      {menu && (
        <nav id="scene-menu" className="scene-menu" aria-label="Contents">
          <div className="menu-inner">
            <div className="menu-head">
              <p className="mono-label">Contents</p>
              <p className="menu-tip">Hover to peek · press 1–8 · Esc to close</p>
            </div>
            <ol className="menu-list" onMouseLeave={() => api.current?.peek?.(null)}>
              {hotspots.map((h, i) => {
                const Icon = MENU_ICON[h.id];
                return (
                  <li key={h.id} className="menu-li" style={{ "--i": i } as React.CSSProperties}>
                    <button
                      type="button"
                      className="menu-item"
                      onClick={() => openPanel(h.id)}
                      onMouseEnter={() => api.current?.peek?.(h.id)}
                      onFocus={() => api.current?.peek?.(h.id)}
                    >
                      <span className="menu-num">{String(i + 1).padStart(2, "0")}</span>
                      <span className="menu-main">
                        <span className="menu-title">{h.label}</span>
                        <span className="menu-desc">{MENU_BLURB[h.id]}</span>
                      </span>
                      <span className="menu-side">
                        <span className="menu-obj">{h.object.replace(/^(On|In) the /, "")}</span>
                        <Icon className="menu-icon h-5 w-5" aria-hidden />
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
            <div className="menu-foot">
              <a href={links.cal} target="_blank" rel="noopener noreferrer" className="menu-cta">
                <Calendar className="h-4 w-4" /> Book a free call
              </a>
              <ul className="menu-pages">
                {[
                  ["/overview", "Plain overview"],
                  ["/service-packages", "Pricing"],
                  ["/projects", "All work"],
                  ["/blog", "Blog"],
                  ["/automation-audit", "Free audit"],
                  ["/resume", "Résumé"],
                ].map(([href, label]) => (
                  <li key={href}>
                    <Link href={href} className="link-arrow">{label} <ArrowRight className="h-4 w-4" /></Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </nav>
      )}

      {/* ── The panel that slides up ── */}
      {current && (
        <div className="scene-sheet-wrap" role="dialog" aria-modal="true" aria-label={current.title} onClick={() => openPanel(null)}>
          <article className="scene-sheet" onClick={(e) => e.stopPropagation()}>
            <span className="scene-sheet-grip" aria-hidden />
            <div className="flex items-start justify-between gap-6">
              <div>
                <p className="mono-label">{current.object}</p>
                <h2 className="mt-2 mb-6" style={{ fontSize: "clamp(2rem, 5vw, 3.4rem)" }}>{current.title}</h2>
              </div>
              <button type="button" className="sheet-close" onClick={() => openPanel(null)}>
                Close <X className="h-4 w-4" />
              </button>
            </div>
            <ScenePanel id={current.id} />
          </article>
        </div>
      )}

      {intro && <SceneIntro onDone={finishIntro} onOpening={onOpening} ready={stageReady} sound={!muted} onSound={toggleSound} />}
    </div>
  );
}
