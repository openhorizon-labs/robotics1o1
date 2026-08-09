/**
 * Canonical site identity, used by metadata, sitemap, robots and OG images.
 *
 * The URL resolves in this order so it is correct without configuration on
 * Vercel, and overridable anywhere else:
 *   1. NEXT_PUBLIC_SITE_URL — set this when hosting outside Vercel
 *   2. VERCEL_PROJECT_PRODUCTION_URL — injected automatically on Vercel
 *   3. localhost, for development
 */
function resolveUrl() {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/$/, "");

  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercel) return `https://${vercel}`;

  return "http://localhost:3000";
}

export const site = {
  url: resolveUrl(),
  name: "Robotics 1O1",
  title: "Robotics 1O1 — robotics and physical AI from first principles",
  description:
    "A free course and roadmap for robotics and physical AI: 126 lessons across 27 parts, plus guided pathways — build an actuator, build an arm, make robots walk, run a VLA on real hardware. Built from Stanford, MIT and Berkeley syllabi, with every lesson linked to its primary source.",
  author: "Saidev Dhal",
  authorUrl: "https://ref.saidev.codes/x",
  repo: "https://github.com/openhorizon-labs/robotics1o1",
  locale: "en_GB",
} as const;

export const ogSize = { width: 1200, height: 630 };
