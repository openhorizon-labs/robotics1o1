"use client";

import Link from "next/link";
import { useEffect } from "react";
import { learner, useLearner } from "@/lib/progress";

type Sibling = { slug: string; code: string; title: string } | null;

export function LessonControls({
  slug,
  prev,
  next,
  hasCheck,
}: {
  slug: string;
  prev: Sibling;
  next: Sibling;
  hasCheck: boolean;
}) {
  const record = useLearner().lessons[slug];
  const isDone = record?.done !== undefined;
  const passed = record?.check?.passed !== undefined;

  // Remember the visit, so "Continue" can return here.
  useEffect(() => {
    learner.visit(slug);
  }, [slug]);

  return (
    <div className="mt-14 border-t border-ink pt-8">
      <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
      <button
        type="button"
        onClick={() => learner.toggle(slug)}
        aria-pressed={isDone}
        className={`inline-flex items-center gap-3 border px-5 py-3 text-sm font-medium transition-colors ${
          isDone
            ? "border-hair text-muted hover:border-ink hover:text-ink"
            : "border-ink bg-ink text-panel hover:border-signal hover:bg-signal"
        }`}
      >
        <span
          aria-hidden
          className="h-[13px] w-[13px] rounded-full border-2"
          style={{
            borderColor: isDone ? "var(--color-signal)" : "currentColor",
            backgroundColor: isDone ? "var(--color-signal)" : "transparent",
          }}
        />
        {isDone ? "Completed" : "Mark complete"}
      </button>
      {hasCheck && (
        <p className="text-sm text-muted">
          {passed ? (
            <>Check passed · first try {record?.check?.first}/{record?.check?.total}</>
          ) : isDone ? (
            <>
              Marked complete without the check.{" "}
              <a href="#check" className="text-ink underline decoration-hair underline-offset-4 hover:text-signal-deep">
                Take it
              </a>
            </>
          ) : (
            <>
              Or{" "}
              <a href="#check" className="text-ink underline decoration-hair underline-offset-4 hover:text-signal-deep">
                pass the check
              </a>{" "}
              to complete it.
            </>
          )}
        </p>
      )}
      </div>

      <nav className="mt-8 grid gap-px border border-hair sm:grid-cols-2">
        {prev ? (
          <Link
            href={`/lessons/${prev.slug}`}
            className="group flex flex-col gap-1 bg-ground p-5 transition-colors hover:bg-panel"
          >
            <span className="t-legend text-muted">← Previous · {prev.code}</span>
            <span className="text-[0.975rem] group-hover:text-signal-deep">
              {prev.title}
            </span>
          </Link>
        ) : (
          <span className="flex flex-col gap-1 bg-ground p-5">
            <span className="t-legend text-hair">← Previous</span>
            <span className="text-[0.975rem] text-hair">Start of the course</span>
          </span>
        )}

        {next ? (
          <Link
            href={`/lessons/${next.slug}`}
            className="group flex flex-col gap-1 bg-ground p-5 text-right transition-colors hover:bg-panel sm:border-l sm:border-hair"
          >
            <span className="t-legend text-muted">Next · {next.code} →</span>
            <span className="text-[0.975rem] group-hover:text-signal-deep">
              {next.title}
            </span>
          </Link>
        ) : (
          <span className="flex flex-col gap-1 bg-ground p-5 text-right sm:border-l sm:border-hair">
            <span className="t-legend text-hair">Next →</span>
            <span className="text-[0.975rem] text-hair">End of the course</span>
          </span>
        )}
      </nav>
    </div>
  );
}
