/**
 * Shared pieces for the OpenGraph images.
 *
 * Satori (behind next/og) needs real font binaries and cannot read woff2, so
 * fonts are fetched from Google with a `text=` subset, which returns truetype
 * and keeps each download tiny. The fetch is memoised per process, so building
 * 126 lesson images costs one request per font, not one per image.
 */

export const palette = {
  ground: "#e1e4e2",
  panel: "#eef0ee",
  ink: "#14171a",
  muted: "#59605d",
  hair: "#c6cac7",
  signal: "#ff4a0f",
  measure: "#2f55d4",
};

const cache = new Map<string, Promise<ArrayBuffer>>();

function fetchFont(family: string, text: string) {
  const url =
    `https://fonts.googleapis.com/css2?family=${family}` +
    `&text=${encodeURIComponent(text)}`;

  const load = fetch(url)
    .then((r) => r.text())
    .then((css) => {
      const src = css.match(/src: url\((.+?)\) format\('truetype'\)/);
      if (!src) throw new Error(`No truetype face returned for ${family}`);
      return fetch(src[1]).then((r) => r.arrayBuffer());
    });

  cache.set(url, load);
  return load;
}

function memo(family: string, text: string) {
  const url = `https://fonts.googleapis.com/css2?family=${family}&text=${encodeURIComponent(text)}`;
  return cache.get(url) ?? fetchFont(family, text);
}

/** Every glyph any OG image can need, so one subset serves them all. */
const GLYPHS =
  "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789" +
  " .,:;·—–-—'’\"“”()[]/&+%°×?!θπ→↗";

export async function ogFonts() {
  const [display, mono] = await Promise.all([
    memo("Archivo:wdth,wght@112,700", GLYPHS),
    memo("IBM+Plex+Mono:wght@500", GLYPHS),
  ]);

  return [
    { name: "Archivo", data: display, style: "normal" as const, weight: 700 as const },
    { name: "Plex", data: mono, style: "normal" as const, weight: 500 as const },
  ];
}

/**
 * The three-link arm from the site, posed at a given fraction of full reach,
 * returned as a data URI. Satori renders SVG reliably through <img>.
 */
export function armSvg(t: number, width = 560) {
  const BASE = { x: 158, y: 200 };
  const L = [70, 58, 30];
  const HOME = [118, -128, -72];
  const OUT = [50, -32, -16];
  const REACH = L[0] + L[1] + L[2];

  const joints = HOME.map((h, i) => h + (OUT[i] - h) * t);
  const pts = [BASE];
  let acc = 0;
  for (let i = 0; i < joints.length; i++) {
    acc += joints[i];
    const rad = (acc * Math.PI) / 180;
    pts.push({
      x: pts[i].x + L[i] * Math.cos(rad),
      y: pts[i].y - L[i] * Math.sin(rad),
    });
  }

  const path = pts.map((p) => `${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" L ");
  const tip = pts[3];
  const rad = (acc * Math.PI) / 180;
  const nx = -Math.sin(rad);
  const ny = -Math.cos(rad);
  const dx = Math.cos(rad);
  const dy = -Math.sin(rad);
  const jaws = [-1, 1]
    .map((s) => {
      const ax = tip.x + nx * 6.5 * s;
      const ay = tip.y + ny * 6.5 * s;
      return `<path d="M ${ax.toFixed(1)} ${ay.toFixed(1)} L ${(ax + dx * 9).toFixed(1)} ${(ay + dy * 9).toFixed(1)}" stroke="${palette.signal}" stroke-width="4" stroke-linecap="round" fill="none"/>`;
    })
    .join("");

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 250" width="${width}" height="${(width * 250) / 320}">
    <path d="M ${BASE.x + REACH} ${BASE.y} A ${REACH} ${REACH} 0 0 0 ${BASE.x - REACH} ${BASE.y}" fill="none" stroke="${palette.measure}" stroke-width="1" stroke-dasharray="2 5" opacity="0.3"/>
    <line x1="10" y1="${BASE.y}" x2="310" y2="${BASE.y}" stroke="${palette.ink}" stroke-width="1" opacity="0.35"/>
    <path d="M ${BASE.x - 19} ${BASE.y} L ${BASE.x - 12} ${BASE.y - 17} L ${BASE.x + 12} ${BASE.y - 17} L ${BASE.x + 19} ${BASE.y} Z" fill="${palette.ink}"/>
    <path d="M ${path}" fill="none" stroke="${palette.ink}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
    ${pts
      .slice(0, 3)
      .map(
        (p) =>
          `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="6" fill="${palette.panel}" stroke="${palette.ink}" stroke-width="2.5"/>`,
      )
      .join("")}
    ${jaws}
  </svg>`;

  return `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;
}

/** Faint graph-paper field, matching the hero panel on the site. */
export function gridSvg(w: number, h: number, step = 44) {
  const lines: string[] = [];
  for (let x = 0; x <= w; x += step)
    lines.push(`<line x1="${x}" y1="0" x2="${x}" y2="${h}"/>`);
  for (let y = 0; y <= h; y += step)
    lines.push(`<line x1="0" y1="${y}" x2="${w}" y2="${y}"/>`);

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><g stroke="${palette.ink}" stroke-width="1" opacity="0.06">${lines.join("")}</g></svg>`;
  return `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;
}
