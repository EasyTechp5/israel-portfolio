"use client";

import { useEffect, useRef } from "react";

const TAIL = 24; // frames of movement the tail remembers
const HOT = "a, button, [role='tab'], label, summary, select, input[type='range'], input[type='submit']";
const TYPING = "textarea, input:not([type='range']):not([type='submit']):not([type='button']):not([type='checkbox']):not([type='radio'])";

/**
 * "Agent orbit" glass cursor with a comet tail. Mouse and trackpad only: touch
 * screens keep their normal behaviour, and text fields keep the text cursor.
 */
export default function GlassCursor() {
  const root = useRef<HTMLDivElement>(null);
  const body = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = root.current, orb = body.current, point = dot.current, cv = canvas.current;
    const ctx = cv?.getContext("2d");
    if (!el || !orb || !point || !cv || !ctx) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const html = document.documentElement;
    let mx = 0, my = 0, x = 0, y = 0, raf = 0, shown = false;
    let trail: { x: number; y: number }[] = [];

    const size = () => {
      const r = window.devicePixelRatio || 1;
      cv.width = window.innerWidth * r;
      cv.height = window.innerHeight * r;
      ctx.setTransform(r, 0, 0, r, 0, 0);
    };

    // One tapering shape from the orb to the tip, so there are no joins to show.
    const drawTail = () => {
      const n = trail.length;
      if (n < 3) return;
      const head = trail[0], tip = trail[n - 1];
      if (Math.hypot(head.x - tip.x, head.y - tip.y) < 2) return;
      const left: [number, number][] = [], right: [number, number][] = [];
      trail.forEach((p, i) => {
        const a = trail[Math.max(i - 1, 0)], b = trail[Math.min(i + 1, n - 1)];
        const len = Math.hypot(a.x - b.x, a.y - b.y) || 1;
        const half = 9 * (1 - i / (n - 1));
        const nx = (-(a.y - b.y) / len) * half, ny = ((a.x - b.x) / len) * half;
        left.push([p.x + nx, p.y + ny]);
        right.push([p.x - nx, p.y - ny]);
      });
      const paint = ctx.createLinearGradient(head.x, head.y, tip.x, tip.y);
      paint.addColorStop(0, "rgba(0, 85, 218, 0.5)");
      paint.addColorStop(0.6, "rgba(77, 155, 255, 0.28)");
      paint.addColorStop(1, "rgba(34, 195, 245, 0)");
      ctx.beginPath();
      ctx.moveTo(left[0][0], left[0][1]);
      for (const [px, py] of left) ctx.lineTo(px, py);
      for (let i = right.length - 1; i >= 0; i--) ctx.lineTo(right[i][0], right[i][1]);
      ctx.closePath();
      ctx.fillStyle = paint;
      ctx.fill();
    };

    const frame = () => {
      const ease = calm ? 1 : 0.28;
      x += (mx - x) * ease;
      y += (my - y) * ease;
      orb.style.transform = `translate(${x}px, ${y}px)`;
      point.style.transform = `translate(${mx}px, ${my}px)`; // stays exactly under the pointer

      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      if (!calm) {
        trail.unshift({ x, y });
        if (trail.length > TAIL) trail.length = TAIL;
        drawTail();
      }

      // Rest once everything has caught up with the pointer.
      const last = trail[trail.length - 1];
      const settled = Math.abs(mx - x) < 0.1 && Math.abs(my - y) < 0.1 && (!last || Math.hypot(last.x - x, last.y - y) < 0.5);
      if (settled) ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      raf = settled ? 0 : requestAnimationFrame(frame);
    };
    const wake = () => { if (!raf) raf = requestAnimationFrame(frame); };

    const hide = () => {
      shown = false;
      trail = [];
      el.dataset.on = "false";
      html.classList.remove("glass-cursor");
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    };

    const move = (e: PointerEvent) => {
      if (e.pointerType === "touch") return hide();
      const t = e.target instanceof Element ? e.target : null;
      if (t?.closest(TYPING) || t?.tagName === "IFRAME") return hide();
      mx = e.clientX;
      my = e.clientY;
      if (!shown) {
        shown = true;
        x = mx;
        y = my;
        trail = [];
        el.dataset.on = "true";
        html.classList.add("glass-cursor");
      }
      el.dataset.hot = String(Boolean(t?.closest(HOT)));
      wake();
    };

    const down = () => {
      if (!shown) return;
      el.dataset.press = "true";
      if (calm) return;
      const ring = document.createElement("span");
      ring.className = "gc-ripple";
      ring.style.left = `${mx}px`;
      ring.style.top = `${my}px`;
      el.appendChild(ring);
      window.setTimeout(() => ring.remove(), 520);
    };
    const up = () => { el.dataset.press = "false"; };

    size();
    window.addEventListener("resize", size);
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);
    window.addEventListener("blur", hide);
    html.addEventListener("pointerleave", hide);

    return () => {
      cancelAnimationFrame(raf);
      hide();
      window.removeEventListener("resize", size);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("blur", hide);
      html.removeEventListener("pointerleave", hide);
    };
  }, []);

  return (
    <div ref={root} className="gc" data-on="false" aria-hidden>
      <canvas ref={canvas} className="gc-tail" />
      <div ref={body} className="gc-pos">
        <div className="gc-orbit"><i /><i /></div>
        <div className="gc-orb" />
      </div>
      <div ref={dot} className="gc-pos"><div className="gc-dot" /></div>
    </div>
  );
}
