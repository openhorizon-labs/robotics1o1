"use client";

import Link from "next/link";
import { useProgress } from "@/lib/progress";
import type { OutlineStep, PathOutline } from "@/lib/paths";

function duration(minutes: number) {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return h ? `${h} h ${m} m` : `${m} m`;
}

function useDoneSteps() {
  const { completed } = useProgress();
  const done = new Set(completed);
  return (steps: OutlineStep[]) =>
    steps.filter((s) =>
      s.lessons.length
        ? s.lessons.every((slug) => done.has(slug))
        : done.has(s.key),
    ).length;
}

/**
 * The pathway listing. Each card is a route summary: what it leaves you able
 * to do, how much of it is reading, how much is bench work, and how far along
 * you already are — because pathways share lessons, starting a second one
 * usually starts partly done. That is the point of drawing routes through one
 * curriculum instead of writing ten.
 */
export function PathCards({ outlines }: { outlines: PathOutline[] }) {
  const countDone = useDoneSteps();

  return (
    <ol className="grid gap-x-8 sm:grid-cols-2">
      {outlines.map((path, i) => {
        const doneSteps = countDone(path.steps);
        const total = path.steps.length;
        const progress = total ? doneSteps / total : 0;

        return (
          <li key={path.slug}>
            <Link
              href={`/paths/${path.slug}`}
              className="group flex h-full flex-col border-b border-hair py-6 transition-colors hover:bg-panel sm:px-3 sm:-mx-3"
            >
              <p className="t-legend flex gap-3 text-muted">
                <span className="text-signal-deep">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span>
                  {path.stages} stages · {total} steps
                </span>
                {doneSteps > 0 && (
                  <span className="ml-auto text-ink">
                    {Math.round(progress * 100)}%
                  </span>
                )}
              </p>

              <h3 className="t-display mt-3 text-2xl group-hover:text-signal-deep sm:text-[1.65rem]">
                {path.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {path.job}
              </p>

              <p className="t-data mt-4 flex items-baseline gap-x-2 pt-1 text-xs text-muted">
                {path.lessons} lessons
                <span className="text-hair">·</span>
                {duration(path.minutes)}
                <span className="text-hair">·</span>
                {path.builds} builds
                <span
                  aria-hidden
                  className="ml-auto text-hair transition-colors group-hover:text-signal-deep"
                >
                  →
                </span>
              </p>

              <div aria-hidden className="mt-3 h-[3px] w-full bg-hair">
                <div
                  className="h-full bg-ink transition-[width] duration-500"
                  style={{ width: `${progress * 100}%` }}
                />
              </div>
            </Link>
          </li>
        );
      })}
    </ol>
  );
}

/** The compact pathway rail for the home page, between hero and curriculum. */
export function PathsBand({ outlines }: { outlines: PathOutline[] }) {
  const countDone = useDoneSteps();

  return (
    <section className="border-b border-hair py-12">
      <div className="flex flex-wrap items-baseline gap-x-4">
        <h2 className="t-display text-3xl sm:text-[2.1rem]">Pathways</h2>
        <p className="text-sm text-muted">
          Routes through the course, each aimed at one thing you want to build.
        </p>
        <Link
          href="/paths"
          className="t-legend ml-auto border border-hair px-3 py-2 text-muted transition-colors hover:border-ink hover:text-ink"
        >
          All pathways →
        </Link>
      </div>

      <ol className="mt-8 grid gap-x-6 sm:grid-cols-2 lg:grid-cols-5">
        {outlines.map((path) => {
          const doneSteps = countDone(path.steps);
          const total = path.steps.length;

          return (
            <li key={path.slug}>
              <Link
                href={`/paths/${path.slug}`}
                className="group flex h-full flex-col border-t-2 border-ink py-3 transition-colors hover:text-signal-deep"
              >
                <span className="text-[0.95rem] font-medium leading-snug">
                  {path.title}
                </span>
                <span className="t-data mt-2 mb-1 text-xs text-muted">
                  {doneSteps > 0 ? (
                    <>
                      <span className="text-signal-deep">{doneSteps}</span>
                      <span className="text-hair"> / </span>
                      {total} steps
                    </>
                  ) : (
                    <>{total} steps</>
                  )}
                  <span className="text-hair"> · </span>
                  {duration(path.minutes)}
                </span>
              </Link>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
