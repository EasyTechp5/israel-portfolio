"use client";

import { useId } from "react";
import { LOGO_VIEWBOX, logoCore, logoGradient, logoRings } from "@/lib/logo";

/** The rotating orbit logo. Decorative: pair it with the name or an aria-label. */
export default function LogoMark({ size = 40, className = "" }: { size?: number; className?: string }) {
  const id = `logo-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  return (
    <svg viewBox={LOGO_VIEWBOX} width={size} height={size} className={`flex-shrink-0 ${className}`} aria-hidden focusable="false">
      <defs dangerouslySetInnerHTML={{ __html: logoGradient(id) }} />
      <g className="logo-spin" dangerouslySetInnerHTML={{ __html: logoRings(id) }} />
      <g dangerouslySetInnerHTML={{ __html: logoCore() }} />
    </svg>
  );
}
