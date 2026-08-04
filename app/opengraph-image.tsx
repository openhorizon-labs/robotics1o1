import { ImageResponse } from "next/og";
import { armSvg, gridSvg, ogFonts, palette } from "@/lib/og";
import { stats } from "@/lib/course";
import { ogSize, site } from "@/lib/site";

export const alt = site.title;
export const size = ogSize;
export const contentType = "image/png";

export default async function Image() {
  const fonts = await ogFonts();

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

        {/* Top rule and wordmark */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "44px 64px 0",
          }}
        >
          <div style={{ display: "flex", fontSize: 30, color: palette.ink }}>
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
            {stats.parts} PARTS · {stats.lessons} LESSONS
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

        {/* Headline and arm */}
        <div style={{ display: "flex", flex: 1, padding: "44px 64px 0" }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              width: 620,
              justifyContent: "center",
            }}
          >
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                fontSize: 68,
                lineHeight: 1.02,
                letterSpacing: -2,
                color: palette.ink,
              }}
            >
              <span>Robotics and</span>
              <span>physical AI, from</span>
              <span style={{ display: "flex" }}>
                first&nbsp;
                <span style={{ color: palette.signal }}>principles</span>.
              </span>
            </div>
            <div
              style={{
                display: "flex",
                marginTop: 26,
                fontFamily: "Plex",
                fontSize: 20,
                letterSpacing: 1.5,
                color: palette.muted,
              }}
            >
              STANFORD · MIT · BERKELEY · {stats.sources} SOURCES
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
            <img src={armSvg(0.62, 440)} width={440} height={344} alt="" />
          </div>
        </div>

        {/* Signal rule along the bottom, the one bold mark */}
        <div style={{ display: "flex", height: 12, background: palette.signal }} />
      </div>
    ),
    { ...size, fonts },
  );
}
