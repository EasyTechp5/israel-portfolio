"use client";

import { useEffect } from "react";
import { faviconSvg } from "@/lib/logo";

const FRAMES = 24;

/**
 * Turns the browser-tab icon. Frames are drawn once, then swapped in turn.
 * Chrome, Edge and Firefox animate it; Safari keeps the still icon.
 * Stays still for visitors who prefer reduced motion.
 */
export default function FaviconSpin() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer = 0;
    let cancelled = false;

    const draw = (i: number) =>
      new Promise<string>((resolve, reject) => {
        const img = new Image();
        img.onload = () => {
          const c = document.createElement("canvas");
          c.width = c.height = 64;
          const ctx = c.getContext("2d");
          if (!ctx) return reject(new Error("no canvas"));
          ctx.drawImage(img, 0, 0, 64, 64);
          resolve(c.toDataURL("image/png"));
        };
        img.onerror = reject;
        img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(faviconSvg((360 / FRAMES) * i))}`;
      });

    Promise.all(Array.from({ length: FRAMES }, (_, i) => draw(i)))
      .then((frames) => {
        if (cancelled) return;
        let n = 0;
        timer = window.setInterval(() => {
          n = (n + 1) % FRAMES;
          document.querySelectorAll<HTMLLinkElement>('link[rel~="icon"]').forEach((link) => {
            link.type = "image/png";
            link.href = frames[n];
          });
        }, 100); // background tabs are slowed by the browser to about one step a second
      })
      .catch(() => {
        /* keep the still icon */
      });

    return () => {
      cancelled = true;
      window.clearInterval(timer);
    };
  }, []);

  return null;
}
