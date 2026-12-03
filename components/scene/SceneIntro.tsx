"use client";

import { useEffect, useRef, useState } from "react";
import { Mrs_Saint_Delafield } from "next/font/google";
import { sfx } from "@/lib/ambient";

const signature = Mrs_Saint_Delafield({ weight: "400", subsets: ["latin"] });

/**
 * The door: a tall oak pivot door in a terracotta block wall, signed at the top. A short loading beat ("Preparing the workspace"), then a
 * click on the door turns it on its pivot and moves through it into the room.
 * Skipped for returning visitors, deep links and reduced motion (see Scene).
 */
export default function SceneIntro({ onDone, onOpening, ready = true, sound = true, onSound }: { onDone: () => void; onOpening?: () => void; ready?: boolean; sound?: boolean; onSound?: () => void }) {
  const [opening, setOpening] = useState(false);
  // The door is offered once the room behind it is ready.
  const phase: "loading" | "ready" | "opening" = opening ? "opening" : ready ? "ready" : "loading";
  const root = useRef<HTMLDivElement>(null);
  const [knocked, setKnocked] = useState(0);

  // The door leans a little toward the pointer.
  const onMove = (e: React.PointerEvent) => {
    const r = root.current;
    if (!r) return;
    r.style.setProperty("--mx", String((e.clientX / window.innerWidth) * 2 - 1));
    r.style.setProperty("--my", String((e.clientY / window.innerHeight) * 2 - 1));
  };
  // Knock on the door: it shudders and a voice from inside answers.
  const knock = (e: React.MouseEvent) => {
    e.stopPropagation();
    sfx("knock");
    setKnocked((k) => k + 1);
  };
  useEffect(() => {
    if (!knocked) return;
    const t = window.setTimeout(() => setKnocked(0), 2600);
    return () => window.clearTimeout(t);
  }, [knocked]);

  // The entrance, in order: latch, the heavy door turns, you walk through, the room takes over.
  const timers = useRef<number[]>([]);
  useEffect(() => () => timers.current.forEach(window.clearTimeout), []);
  const enter = () => {
    if (phase !== "ready") return;
    setOpening(true);
    const at = (ms: number, run: () => void) => timers.current.push(window.setTimeout(run, ms));
    sfx("tick");
    at(220, () => sfx("door"));
    [1650, 2300, 2800].forEach((ms) => at(ms, () => sfx("step")));
    at(2450, () => onOpening?.());
    at(3350, onDone);
  };

  return (
    <div ref={root} onPointerMove={onMove} className={`intro ${phase === "opening" ? "opening" : ""}`} role="dialog" aria-label="Welcome to Israel Afolabi's studio">
      <div className="intro-bg" />

      <div className="intro-stage" aria-hidden>
        <div className="pv-sign">
          <span className={`pv-name ${signature.className}`}>Israel Afolabi</span>
          <svg className="pv-flourish" viewBox="0 0 320 26" fill="none">
            <path d="M6 18C70 6 150 4 232 9c34 2 62 1 82-6-20 14-52 19-96 20" pathLength={1} />
          </svg>
          {knocked > 0 ? (
            <span className="intro-say">Come in, it&apos;s open.</span>
          ) : (
            <span className="mono-label pv-role">AI engineer · automation</span>
          )}
        </div>

        <div className="pv-set">
          <span className="pv-number">07</span>
          <div className={`pv-frame ${phase === "ready" ? "is-ready" : ""} ${knocked ? "knocked" : ""}`} onClick={enter}>
            <div className="pv-opening">
              <div className="pv-inside">
                <svg viewBox="0 0 100 218" preserveAspectRatio="xMidYMid slice">
                  {/* back wall, side walls, ceiling and a floor that runs away from you */}
                  <rect width="100" height="218" fill="#0f3f9e" />
                  <path d="M0 0L18 34V158L0 218Z" fill="#0a2d73" />
                  <path d="M100 0L82 34V158L100 218Z" fill="#0c3485" />
                  <path d="M0 0H100L82 34H18Z" fill="#e8e1d2" />
                  <path d="M0 218L18 158H82L100 218Z" fill="#a8794a" />
                  <path d="M30 158L16 218M43 158L38 218M57 158L62 218M70 158L84 218M11 180H89M5 200H95" stroke="#7d5530" strokeWidth="0.7" fill="none" />
                  {/* window, picture, lamp, desk, screen and chair */}
                  <rect x="25" y="52" width="26" height="36" fill="#bfe0ff" stroke="#fff" strokeWidth="2" />
                  <path d="M38 52V88M25 70H51" stroke="#fff" strokeWidth="1.4" />
                  <rect x="60" y="58" width="15" height="19" fill="#fffdf7" stroke="#14161b" strokeWidth="1.4" />
                  <circle cx="67.5" cy="67" r="4" fill="#d7262e" />
                  <defs>
                    <radialGradient id="pv-lamp"><stop offset="0" stopColor="#ffd98a" stopOpacity="0.65" /><stop offset="1" stopColor="#ffd98a" stopOpacity="0" /></radialGradient>
                  </defs>
                  <circle cx="65" cy="116" r="24" fill="url(#pv-lamp)" />
                  <rect x="35" y="108" width="28" height="19" rx="1.5" fill="#0b0d12" />
                  <path d="M38 112H55M38 116H59M38 120H50" stroke="#4fd0ff" strokeWidth="1.3" />
                  <path d="M47 127H51V132H47Z" fill="#0b0d12" />
                  <path d="M69 132V118L63 110" stroke="#14161b" strokeWidth="1.6" fill="none" />
                  <path d="M60 106L70 108L66 115Z" fill="#d7262e" />
                  <rect x="22" y="132" width="56" height="5" fill="#d9b27c" />
                  <path d="M25 137V170M75 137V170" stroke="#14161b" strokeWidth="2.4" />
                  <rect x="39" y="134" width="20" height="25" rx="7" fill="#d7262e" />
                  <path d="M49 159V172M40 175L49 171L58 175" stroke="#14161b" strokeWidth="2" fill="none" />
                </svg>
              </div>
              <div className="pv-light" />
              <div className="pv-door">
                <button type="button" className="pv-knocker" tabIndex={-1} onClick={knock} title="Knock" />
                <span className="pv-pull" />
              </div>
            </div>
            <div className="pv-glass" />
          </div>
          <div className="pv-plant">
            {[0, 1, 2, 3, 4, 5, 6].map((i) => <i key={i} style={{ "--i": i } as React.CSSProperties} />)}
            <b />
          </div>
          <span className="pv-step" />
          <span className="pv-spill" />
        </div>
      </div>

      <button type="button" className="intro-sound" onClick={onSound} aria-pressed={sound}>
        <span className="eq" data-on={sound} aria-hidden><i /><i /><i /><i /></span>
        <span>Sound {sound ? "on" : "off"}</span>
      </button>

      <div className="intro-ui">
        {phase === "loading" ? (
          <span className="pv-wait" role="status" aria-label="Preparing the workspace"><i /><i /><i /></span>
        ) : (
          <button type="button" onClick={enter} className="sr-only pv-key" disabled={phase === "opening"}>
            Open the door and enter
          </button>
        )}
      </div>
    </div>
  );
}
