import { ImageResponse } from "next/og";
import { armSvg, gridSvg, ogFonts, palette } from "@/lib/og";
import { getPathway, pathCounts, pathways } from "@/lib/paths";
import { ogSize, site } from "@/lib/site";

export const alt = site.title;
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return pathways.map((path) => ({ slug: path.slug }));
}

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  // params is a Promise in Next 16 — reading it synchronously silently yields
  // undefined and every image falls back to the generic card.
  const { slug } = await params;
  const path = getPathway(slug);
  const fonts = await ogFonts();

  if (!path) {
    return new ImageResponse(
      (
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: palette.ground,
            fontFamily: "Archivo",
            fontSize: 56,
            color: palette.ink,
          }}
        >
          Robotics 1O1
        </div>
      ),
      { ...size, fonts },
    );
  }

  const counts = pathCounts(path);
  const at = pathways.findIndex((p) => p.slug === path.slug);
  // Pose the arm by the route's place in the listing, so the set of pathway
  // cards reads as successive frames of the same machine.
  const through = (at + 1) / pathways.length;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          background: palette.ground,
          fontFamily: "Archivo",
          position: "relative",
        }}
      >
        <img
          src={gridSvg(size.width, size.height)}
          width={size.width}
          height={size.height}
          alt=""
          style={{ position: "absolute", top: 0, left: 0 }}
        />

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "44px 64px 0",
          }}
        >
          <div style={{ display: "flex", fontSize: 27, color: palette.ink }}>
            <span>Robotics 1</span>
            <span style={{ color: palette.signal }}>O</span>
            <span>1</span>
          </div>
          <div
            style={{
              display: "flex",
              fontFamily: "Plex",
              fontSize: 19,
              letterSpacing: 2,
              color: palette.muted,
            }}
          >
            PATHWAY {String(at + 1).padStart(2, "0")} / {pathways.length}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            height: 1,
            background: palette.hair,
            margin: "22px 64px 0",
          }}
        />

        <div style={{ display: "flex", flex: 1, padding: "40px 64px 0" }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              width: 700,
              justifyContent: "center",
            }}
          >
            <div
              style={{
                display: "flex",
                fontFamily: "Plex",
                fontSize: 21,
                letterSpacing: 2.4,
                color: palette.signal,
              }}
            >
              {path.stages.length} STAGES · {counts.steps} STEPS ·{" "}
              {counts.builds} BUILDS
            </div>

            <div
              style={{
                display: "flex",
                marginTop: 20,
                fontSize: path.title.length > 24 ? 58 : 68,
                lineHeight: 1.04,
                letterSpacing: -1.8,
                color: palette.ink,
              }}
            >
              {path.title}
            </div>

            <div
              style={{
                display: "flex",
                marginTop: 24,
                paddingLeft: 18,
                borderLeft: `4px solid ${palette.signal}`,
                fontFamily: "Plex",
                fontSize: 23,
                lineHeight: 1.45,
                color: palette.muted,
                maxWidth: 660,
              }}
            >
              {path.job}
            </div>
          </div>

          <div
            style={{
              display: "flex",
              flex: 1,
              alignItems: "center",
              justifyContent: "flex-end",
            }}
          >
            <img src={armSvg(through, 360)} width={360} height={281} alt="" />
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            padding: "0 64px 26px",
            fontFamily: "Plex",
            fontSize: 18,
            letterSpacing: 1.6,
            color: palette.muted,
          }}
        >
          <span>{counts.lessons} LESSONS ON THE ROUTE</span>
          <span>{Math.round(counts.minutes / 60)} H OF READING</span>
        </div>

        <div style={{ display: "flex", height: 12, background: palette.hair }}>
          <div
            style={{
              display: "flex",
              width: `${through * 100}%`,
              background: palette.signal,
            }}
          />
        </div>
      </div>
    ),
    { ...size, fonts },
  );
}
