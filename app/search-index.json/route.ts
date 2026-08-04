import { buildIndex } from "@/lib/search";

// Prerendered at build time, so opening search costs one cached static fetch
// rather than shipping every lesson body in the initial page payload.
export const dynamic = "force-static";

export function GET() {
  return Response.json(buildIndex());
}
