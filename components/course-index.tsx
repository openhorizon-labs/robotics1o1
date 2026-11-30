"use client";

import Link from "next/link";
import { Arm } from "@/components/arm";
import { Footer } from "@/components/footer";
import { PathsBand } from "@/components/path-cards";
import { SiteHeader } from "@/components/site-header";
import { useLearner, useProgress } from "@/lib/progress";
import type { Stats } from "@/lib/course";
import type { PathOutline } from "@/lib/paths";
import type { Level } from "@/lib/types";

export type OutlineLesson = {
  slug: string;
  code: string;
  title: string;
  minutes: number;
};

export type OutlineModule = {
  id: string;
  title: string;
  job: string;
  level: Level;
  prereqs: string[];
  lessons: OutlineLesson[];
};

type LevelInfo = { id: Level; title: string; blurb: string };

function duration(minutes: number) {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return h ? `${h} h ${m} m` : `${m} m`;
}

export function CourseIndex({
  outline,
  levels,
  blurb,
  stats,
  paths,
}: {
  outline: OutlineModule[];
  levels: LevelInfo[];
  blurb: string;
  stats: Stats;
  paths: PathOutline[];
}) {
  const { completed, toggle } = useProgress();

  const all = outline.flatMap((m) => m.lessons);
  const done = new Set(completed.filter((slug) => all.some((l) => l.slug === slug)));
  const progress = all.length ? done.size / all.length : 0;
  const totalMinutes = all.reduce((sum, l) => sum + l.minutes, 0);

  // Resume where the reader last was, if that lesson is still open; otherwise
  // the first lesson not yet done, in reading order.
  const { lessons: records } = useLearner();
  const resume = all
    .filter((l) => !done.has(l.slug) && records[l.slug]?.visited)
    .sort((a, b) => records[b.slug].visited! - records[a.slug].visited!)[0];
  const next = resume ?? all.find((l) => !done.has(l.slug));
  const started = done.size > 0 || Boolean(resume);

  return (
    <div className="mx-auto max-w-5xl px-5 sm:px-8">
      <SiteHeader sticky>
        <p className="t-data hidden text-xs text-muted md:block" aria-live="polite">
          <span className="text-ink">{String(done.size).padStart(2, "0")}</span>
          <span className="text-hair"> / </span>
          {all.length}
          <span className="text-hair"> · </span>
          <span className="text-signal-deep">{Math.round(progress * 100)}%</span>
        </p>
      </SiteHeader>

      <section className="grid gap-10 border-b border-hair py-14 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:gap-14 lg:py-20">
        <div>
          <p className="t-legend text-muted">
            {outline.length} parts · {all.length} lessons · {duration(totalMinutes)}
          </p>
          <h1 className="t-display mt-5 text-[2.65rem] sm:text-6xl">
            Robotics and
            <br />
            physical AI,
            <br />
            from first{" "}
            <span className="text-signal">principles</span>.
          </h1>
          <p className="mt-6 max-w-md text-[0.975rem] leading-relaxed text-muted">
            {blurb}
          </p>

          {next && (
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href={`/lessons/${next.slug}`}
                className="inline-flex items-baseline gap-3 border border-ink bg-ink px-5 py-3 text-sm font-medium text-panel transition-colors hover:border-signal hover:bg-signal"
              >
                <span className="t-data text-xs opacity-70">{next.code}</span>
                {started ? `Continue: ${next.title}` : "Start the course"}
              </Link>
              <Link
                href={started ? "/learn" : "/paths"}
                className="inline-flex items-baseline gap-2 border border-hair px-5 py-3 text-sm font-medium text-muted transition-colors hover:border-ink hover:text-ink"
              >
                {started ? "My learning" : "Or pick a pathway"}
                <span aria-hidden className="t-data text-xs">→</span>
              </Link>
            </div>
          )}
        </div>

        <div className="lg:pl-4">
          <Arm progress={progress} />
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
            The arm is posed by your progress. It is stowed at home position now,
            and reaches full extension when the last lesson is marked complete.
          </p>
        </div>
      </section>

      <PathsBand outlines={paths} />

      <main className="py-14">
        {levels.map((level) => {
          const levelModules = outline.filter((m) => m.level === level.id);
          if (!levelModules.length) return null;

          const levelLessons = levelModules.flatMap((m) => m.lessons);
          const levelDone = levelLessons.filter((l) => done.has(l.slug)).length;

          return (
            <section key={level.id} className="mb-20 last:mb-0">
              <div className="border-b-2 border-ink pb-4">
                <div className="flex flex-wrap items-baseline gap-x-4">
                  <h2 className="t-display text-3xl sm:text-[2.1rem]">
                    {level.title}
                  </h2>
                  <span className="t-data ml-auto text-xs text-muted">
                    {levelDone}/{levelLessons.length}
                  </span>
                </div>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
                  {level.blurb}
                </p>
              </div>

              <div className="mt-8 space-y-12">
                {levelModules.map((module) => {
                  const moduleDone = module.lessons.filter((l) =>
                    done.has(l.slug),
                  ).length;
                  const moduleMinutes = module.lessons.reduce(
                    (s, l) => s + l.minutes,
                    0,
                  );
                  const moduleComplete = moduleDone === module.lessons.length;

                  return (
                    <section key={module.id}>
                      <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1 border-b border-ink pb-3">
                        <span
                          className={`t-data text-sm ${
                            moduleComplete ? "text-signal-deep" : "text-muted"
                          }`}
                        >
                          {module.id}
                        </span>
                        <h3 className="t-display text-2xl sm:text-[1.75rem]">
                          {module.title}
                        </h3>
                        <span className="text-sm text-muted">{module.job}</span>
                        <span className="t-data ml-auto text-xs text-muted">
                          {module.prereqs.length > 0 && (
                            <span className="text-hair">
                              after {module.prereqs.join(", ")} ·{" "}
                            </span>
                          )}
                          {moduleDone}/{module.lessons.length} ·{" "}
                          {duration(moduleMinutes)}
                        </span>
                      </div>

                      <ol className="mt-1">
                        {module.lessons.map((lesson, i) => {
                          const isDone = done.has(lesson.slug);
                          const isLast = i === module.lessons.length - 1;

                          return (
                            <li key={lesson.slug} className="group relative flex">
                              {/* Spine: solid where the work exists, hidden-line
                                  where it does not — the drafting convention,
                                  doing real work. */}
                              <div className="relative w-8 shrink-0 sm:w-10">
                                <span
                                  aria-hidden
                                  className={`absolute top-0 left-[11px] w-px ${
                                    isLast ? "h-1/2" : "h-full"
                                  } ${
                                    isDone
                                      ? "bg-ink"
                                      : "border-l border-dashed border-hair bg-transparent"
                                  }`}
                                />
                                <button
                                  type="button"
                                  onClick={() => toggle(lesson.slug)}
                                  aria-pressed={isDone}
                                  className="absolute top-[calc(50%-7px)] left-1 h-[15px] w-[15px] rounded-full border-2 transition-colors"
                                  style={{
                                    borderColor: isDone
                                      ? "var(--color-ink)"
                                      : "var(--color-hair)",
                                    backgroundColor: isDone
                                      ? "var(--color-ink)"
                                      : "var(--color-ground)",
                                  }}
                                >
                                  <span className="sr-only">
                                    {isDone ? "Mark not complete" : "Mark complete"}
                                    : {lesson.title}
                                  </span>
                                </button>
                              </div>

                              <Link
                                href={`/lessons/${lesson.slug}`}
                                prefetch={false}
                                className="grid flex-1 grid-cols-[2.8rem_1fr_auto] items-baseline gap-x-3 border-b border-hair py-3.5 pr-2 pl-1 transition-colors group-hover:bg-panel sm:gap-x-4"
                              >
                                <span
                                  className={`t-data text-xs ${
                                    isDone ? "text-muted" : "text-signal-deep"
                                  }`}
                                >
                                  {lesson.code}
                                </span>
                                <span
                                  className={`text-[0.975rem] ${
                                    isDone ? "text-muted" : "text-ink"
                                  }`}
                                >
                                  {lesson.title}
                                </span>
                                <span className="t-data text-xs whitespace-nowrap text-muted">
                                  {lesson.minutes} min
                                </span>
                              </Link>
                            </li>
                          );
                        })}
                      </ol>
                    </section>
                  );
                })}
              </div>
            </section>
          );
        })}
      </main>

      <Footer stats={stats} />
    </div>
  );
}
