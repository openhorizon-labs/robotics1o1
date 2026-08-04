import { ImageResponse } from "next/og";
import { plain } from "@/lib/markup";
import { armSvg, gridSvg, ogFonts, palette } from "@/lib/og";
import { allLessons, getLesson, levels, totalLessons } from "@/lib/course";
import { ogSize, site } from "@/lib/site";

export const alt = site.title;
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return allLessons.map(({ lesson }) => ({ slug: lesson.slug }));
}

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  // params is a Promise in Next 16 — reading it synchronously silently yields
  // undefined and every image falls back to the generic card.
  const { slug } = await params;
  const entry = getLesson(slug);
  const fonts = await ogFonts();

  if (!entry) {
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

  const { lesson, module, index } = entry;
  const level = levels.find((l) => l.id === module.level)?.title ?? "";
  // Pose the arm at this lesson's position in the course, so every image is
  // literally a different frame of the same machine.
  const through = (index + 1) / totalLessons;
  const title = plain(lesson.title);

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
            {String(index + 1).padStart(3, "0")} / {totalLessons}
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
              {lesson.code} · {module.title.toUpperCase()} · {level.toUpperCase()}
            </div>

            <div
              style={{
                display: "flex",
                marginTop: 20,
                fontSize: title.length > 42 ? 54 : 66,
                lineHeight: 1.04,
                letterSpacing: -1.8,
                color: palette.ink,
              }}
            >
              {title}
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
              {plain(lesson.summary)}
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
          <span>{lesson.minutes} MIN READ</span>
          <span>{Math.round(through * 100)}% THROUGH THE COURSE</span>
        </div>

        {/* Progress rule: filled to exactly this lesson's position. */}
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
