import { ImageResponse } from "next/og";
import { armSvg, gridSvg, ogFonts, palette } from "@/lib/og";
import { pathways, pathCounts } from "@/lib/paths";
import { ogSize, site } from "@/lib/site";

export const alt = site.title;
export const size = ogSize;
export const contentType = "image/png";

export default async function Image() {
  const fonts = await ogFonts();
  const lessons = new Set(
    pathways.flatMap((p) => p.stages.flatMap((s) => s.steps.flatMap((x) => x.lessons ?? []))),
  ).size;
  const builds = pathways.reduce((sum, p) => sum + pathCounts(p).builds, 0);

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
            {pathways.length} PATHWAYS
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
              ROADMAPS FOR ROBOTICS AND PHYSICAL AI
            </div>

            <div
              style={{
                display: "flex",
                marginTop: 20,
                fontSize: 66,
                lineHeight: 1.04,
                letterSpacing: -1.8,
                color: palette.ink,
              }}
            >
              Pick the thing you want to build.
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
              Actuators, arms, walking, perception, VLAs — guided routes
              through one free curriculum.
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
            <img src={armSvg(0.55, 360)} width={360} height={281} alt="" />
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
          <span>{lessons} LESSONS ROUTED</span>
          <span>{builds} BUILD MILESTONES</span>
        </div>

        <div style={{ display: "flex", height: 12, background: palette.signal }} />
      </div>
    ),
    { ...size, fonts },
  );
}
