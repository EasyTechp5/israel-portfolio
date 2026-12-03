/** The orbit logo: three agent trails turning around an intelligent core. */
const WHITE = "#FFFFFF", NAVY = "#0A1A3A", BLUE = "#0055DA", LIGHT = "#4D9BFF", CYAN = "#22C3F5";

export const LOGO_VIEWBOX = "90 5 220 220";
export const LOGO_CENTER = { x: 200, y: 115 };

function on(tilt: number, t: number) {
  const a = (tilt * Math.PI) / 180, r = (t * Math.PI) / 180;
  const x = 90 * Math.cos(r), y = 33 * Math.sin(r);
  return [+(200 + x * Math.cos(a) - y * Math.sin(a)).toFixed(1), +(115 + x * Math.sin(a) + y * Math.cos(a)).toFixed(1)];
}

function arc(tilt: number, from: number, to: number, color: string, width: number) {
  const d = Array.from({ length: 41 }, (_, i) => on(tilt, from + ((to - from) * i) / 40).join(" ")).join("L");
  return `<path d="M${d}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
}

const dot = (x: number, y: number, r: number, fill: string) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`;

/** The turning part. `gradient` is the id of the gradient in the surrounding <defs>. */
export function logoRings(gradient: string, bold = 1) {
  const tilts = [0, 60, 120];
  const trails = tilts.map((a) => arc(a, 15, 170, `url(#${gradient})`, 11 * bold) + arc(a, 195, 345, LIGHT, 3 * bold)).join("");
  const agents = tilts
    .map((a, i) => {
      const [x, y] = on(a, 15);
      return dot(x, y, 12.5, WHITE) + dot(x, y, 9, i === 1 ? CYAN : BLUE);
    })
    .join("");
  return trails + agents;
}

/** The still part in the middle. */
export function logoCore() {
  return (
    dot(200, 115, 34, WHITE) +
    dot(200, 115, 29, NAVY) +
    `<path d="M200 95.3C203.5 111.5 203.5 111.5 219.7 115C203.5 118.5 203.5 118.5 200 134.7C196.5 118.5 196.5 118.5 180.3 115C196.5 111.5 196.5 111.5 200 95.3Z" fill="${WHITE}"/>`
  );
}

export function logoGradient(id: string) {
  return `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="120" y1="40" x2="280" y2="200"><stop offset="0" stop-color="${CYAN}"/><stop offset="1" stop-color="${BLUE}"/></linearGradient>`;
}

/** A complete standalone SVG with the rings turned by `angle` degrees. */
export function logoSvg(angle = 0, size = 64, bold = 1) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${LOGO_VIEWBOX}" width="${size}" height="${size}"><defs>${logoGradient("g")}</defs><g transform="rotate(${angle} 200 115)">${logoRings("g", bold)}</g>${logoCore()}</svg>`;
}

/**
 * One animation frame for the browser tab. At 16px the three trails look almost
 * the same at every angle, so one large agent circles the core to make the
 * turning obvious.
 */
export function faviconSvg(angle: number, size = 64) {
  const dot = `<circle cx="200" cy="25" r="27" fill="#FFFFFF"/><circle cx="200" cy="25" r="21" fill="#D7262E"/>`;
  return logoSvg(angle, size, 1.5).replace("</svg>", `<g transform="rotate(${angle} 200 115)">${dot}</g></svg>`);
}
