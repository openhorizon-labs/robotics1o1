"use client";

import Link from "next/link";
import { useProgress } from "@/lib/progress";
import type { Source } from "@/lib/types";

export type MapLesson = {
  slug: string;
  code: string;
  title: string;
  minutes: number;
};

export type MapStep = {
  /** Storage key for build steps; unused for learn steps. */
  key: string;
  code: string;
  title: string;
  detail: string;
  kind: "learn" | "build";
  lessons: MapLesson[];
  sources: Source[];
};

export type MapStage = {
  id: string;
  title: string;
  goal: string;
  steps: MapStep[];
};

function duration(minutes: number) {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return h ? `${h} h ${m} m` : `${m} m`;
}

/**
 * One pathway drawn as a route: stages as sections, steps as stations on a
 * spine. Learn steps derive completion from their lessons, so ticking one here
 * is the same act as ticking those lessons on the course index. Build steps
 * are the reader's own call — circles for lessons, squares for bench work,
 * the drafting habit of giving different things different symbols.
 */
export function PathMap({
  stages,
  minutes,
}: {
  stages: MapStage[];
  minutes: number;
}) {
  const { completed, toggle, setMany } = useProgress();
  const done = new Set(completed);

  const stepDone = (step: MapStep) =>
    step.lessons.length
      ? step.lessons.every((l) => done.has(l.slug))
      : done.has(step.key);

  const flip = (step: MapStep) => {
    if (step.lessons.length) {
      setMany(
        step.lessons.map((l) => l.slug),
        !stepDone(step),
      );
    } else {
      toggle(step.key);
    }
  };

  const allSteps = stages.flatMap((s) => s.steps);
  const doneCount = allSteps.filter(stepDone).length;
  const progress = allSteps.length ? doneCount / allSteps.length : 0;

  return (
    <div>
      <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1 border-b-2 border-ink pb-4">
        <p className="t-data text-sm" aria-live="polite">
          <span className={doneCount ? "text-signal-deep" : "text-ink"}>
            {String(doneCount).padStart(2, "0")}
          </span>
          <span className="text-hair"> / </span>
          {allSteps.length} steps
        </p>
        <p className="t-data text-xs text-muted">
          {duration(minutes)} of reading on the route
        </p>
        <div
          aria-hidden
          className="ml-auto hidden h-[3px] w-40 bg-hair sm:block"
        >
          <div
            className="h-full bg-signal transition-[width] duration-500"
            style={{ width: `${progress * 100}%` }}
          />
        </div>
      </div>

      <ol className="mt-10 space-y-14">
        {stages.map((stage) => {
          const stageDone = stage.steps.filter(stepDone).length;

          return (
            <li key={stage.id}>
              <div className="border-b border-ink pb-3">
                <div className="flex flex-wrap items-baseline gap-x-4">
                  <span
                    className={`t-data text-sm ${
                      stageDone === stage.steps.length
                        ? "text-signal-deep"
                        : "text-muted"
                    }`}
                  >
                    {stage.id}
                  </span>
                  <h2 className="t-display text-2xl sm:text-[1.75rem]">
                    {stage.title}
                  </h2>
                  <span className="t-data ml-auto text-xs text-muted">
                    {stageDone}/{stage.steps.length}
                  </span>
                </div>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
                  {stage.goal}
                </p>
              </div>

              <ol className="mt-1">
                {stage.steps.map((step, i) => {
                  const isDone = stepDone(step);
                  const isLast = i === stage.steps.length - 1;
                  const isBuild = step.kind === "build";

                  return (
                    <li key={step.key} className="relative flex">
                      <div className="relative w-8 shrink-0 sm:w-10">
                        <span
                          aria-hidden
                          className={`absolute top-0 left-[11px] w-px ${
                            isLast ? "h-10" : "h-full"
                          } ${
                            isDone
                              ? "bg-ink"
                              : "border-l border-dashed border-hair bg-transparent"
                          }`}
                        />
                        <button
                          type="button"
                          onClick={() => flip(step)}
                          aria-pressed={isDone}
                          className={`absolute top-[30px] left-1 h-[15px] w-[15px] border-2 transition-colors ${
                            isBuild ? "" : "rounded-full"
                          }`}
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
                            {isDone ? "Mark not complete" : "Mark complete"}:{" "}
                            {step.title}
                          </span>
                        </button>
                      </div>

                      <div className="min-w-0 flex-1 border-b border-hair py-6 pr-1">
                        <p className="t-legend flex flex-wrap gap-x-3">
                          <span
                            className={
                              isBuild ? "text-signal-deep" : "text-measure"
                            }
                          >
                            {isBuild ? "Build" : "Learn"}
                          </span>
                          <span className="text-hair">{step.code}</span>
                        </p>
                        <h3
                          className={`t-display mt-2 text-xl ${
                            isDone ? "text-muted" : ""
                          }`}
                        >
                          {step.title}
                        </h3>
                        <p className="mt-2 max-w-xl text-[0.925rem] leading-relaxed text-muted">
                          {step.detail}
                        </p>

                        {step.lessons.length > 0 && (
                          <ul className="mt-4 max-w-xl">
                            {step.lessons.map((lesson) => {
                              const lessonDone = done.has(lesson.slug);
                              return (
                                <li key={lesson.slug}>
                                  <Link
                                    href={`/lessons/${lesson.slug}`}
                                    prefetch={false}
                                    className="group flex items-baseline gap-3 border-b border-hair py-2 transition-colors hover:bg-panel"
                                  >
                                    <span
                                      aria-hidden
                                      className="h-[7px] w-[7px] shrink-0 self-center rounded-full border"
                                      style={{
                                        borderColor: lessonDone
                                          ? "var(--color-ink)"
                                          : "var(--color-hair)",
                                        backgroundColor: lessonDone
                                          ? "var(--color-ink)"
                                          : "transparent",
                                      }}
                                    />
                                    <span
                                      className={`t-data text-xs ${
                                        lessonDone
                                          ? "text-muted"
                                          : "text-signal-deep"
                                      }`}
                                    >
                                      {lesson.code}
                                    </span>
                                    <span
                                      className={`text-[0.925rem] ${
                                        lessonDone ? "text-muted" : "text-ink"
                                      } group-hover:text-signal-deep`}
                                    >
                                      {lesson.title}
                                    </span>
                                    <span className="t-data ml-auto shrink-0 text-xs text-muted">
                                      {lesson.minutes} min
                                    </span>
                                  </Link>
                                </li>
                              );
                            })}
                          </ul>
                        )}

                        {step.sources.length > 0 && (
                          <ul className="mt-3 max-w-xl">
                            {step.sources.map((source) => (
                              <li key={source.url}>
                                <a
                                  href={source.url}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="group flex items-baseline gap-3 py-1.5"
                                >
                                  <span className="t-legend shrink-0 text-hair">
                                    {source.kind}
                                  </span>
                                  <span className="text-[0.875rem] leading-snug text-muted group-hover:text-signal-deep">
                                    {source.label}
                                  </span>
                                  <span
                                    aria-hidden
                                    className="t-data ml-auto shrink-0 text-xs text-hair group-hover:text-signal-deep"
                                  >
                                    ↗
                                  </span>
                                </a>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </li>
                  );
                })}
              </ol>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
