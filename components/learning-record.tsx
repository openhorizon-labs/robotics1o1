"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Wordmark } from "@/components/wordmark";
import type { LearnOutline } from "@/lib/learn";
import { summarise } from "@/lib/learner-stats";
import { learner, useHydrated, useLearner, type LearnerState } from "@/lib/progress";

const date = (at: number) =>
  new Date(at).toLocaleDateString(undefined, {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

/**
 * A printable transcript. Deliberately called a record, not a certificate:
 * it is kept by the learner, in their browser, and nobody has verified it.
 * The page says so in print, too.
 */
export function LearningRecord({ outline }: { outline: LearnOutline }) {
  const hydrated = useHydrated();
  const state = useLearner();
  if (!hydrated) {
    return (
      <p className="t-legend py-24 text-center text-muted" aria-live="polite">
        Reading your record…
      </p>
    );
  }
  return <Record outline={outline} state={state} />;
}

function Record({ outline, state }: { outline: LearnOutline; state: LearnerState }) {
  const [now] = useState(() => Date.now());
  const s = useMemo(() => summarise(outline, state, now), [outline, state, now]);
  const [onlyDone, setOnlyDone] = useState(true);
  const rec = (slug: string) => state.lessons[slug];

  const modules = outline.modules
    .map((m) => ({
      ...m,
      shown: onlyDone ? m.lessons.filter((l) => rec(l.slug)?.done !== undefined) : m.lessons,
      done: m.lessons.filter((l) => rec(l.slug)?.done !== undefined).length,
    }))
    .filter((m) => m.shown.length);

  return (
    <div className="py-10 print:py-0">
      <div className="mb-8 flex flex-wrap items-center gap-4 print:hidden">
        <Link
          href="/learn"
          className="t-legend border border-hair px-3 py-2 text-muted transition-colors hover:border-ink hover:text-ink"
        >
          ← My learning
        </Link>
        <label className="flex items-center gap-2 text-sm text-muted">
          <input
            type="checkbox"
            checked={onlyDone}
            onChange={(e) => setOnlyDone(e.target.checked)}
            className="accent-[var(--color-signal)]"
          />
          Completed lessons only
        </label>
        <button
          type="button"
          onClick={() => window.print()}
          className="ml-auto border border-ink bg-ink px-4 py-2.5 text-sm font-medium text-panel transition-colors hover:border-signal hover:bg-signal"
        >
          Print or save as PDF
        </button>
      </div>

      <article className="border border-ink bg-panel p-6 sm:p-10 print:border-0 print:bg-transparent print:p-0">
        <header className="flex flex-wrap items-start justify-between gap-6 border-b-2 border-ink pb-6">
          <div>
            <Wordmark className="text-xl" />
            <p className="t-legend mt-3 text-muted">Learning record</p>
          </div>
          <div className="text-right">
            <input
              defaultValue={state.name ?? ""}
              onBlur={(e) => learner.setName(e.target.value)}
              placeholder="Your name"
              aria-label="Name shown on the record"
              className="t-display w-64 max-w-full border-b border-dashed border-hair bg-transparent text-right text-2xl outline-none placeholder:text-hair focus:border-ink print:border-0 print:placeholder:text-transparent"
            />
            <p className="t-data mt-2 text-xs text-muted">Issued {date(now)}</p>
          </div>
        </header>

        <dl className="grid grid-cols-2 gap-y-4 border-b border-hair py-6 sm:grid-cols-4">
          {[
            ["Lessons complete", `${s.done.length} / ${s.entries.length}`],
            ["Checks passed", `${s.passed.length} / ${s.checkable.length}`],
            ["First-try accuracy", s.accuracy === null ? "—" : `${Math.round(s.accuracy * 100)}%`],
            ["Study time", `${Math.floor(s.studyMinutes / 60)} h ${s.studyMinutes % 60} m`],
          ].map(([k, v]) => (
            <div key={k}>
              <dt className="t-legend text-muted">{k}</dt>
              <dd className="t-display mt-2 text-2xl">{v}</dd>
            </div>
          ))}
        </dl>

        {modules.length === 0 ? (
          <p className="py-10 text-center text-muted">
            Nothing completed yet. Finish a lesson and it appears here.
          </p>
        ) : (
          <div className="mt-6 space-y-6">
            {modules.map((m) => (
              <section key={m.id} className="break-inside-avoid">
                <h2 className="flex items-baseline gap-3 border-b border-ink pb-1.5">
                  <span className="t-data text-xs text-muted">{m.id}</span>
                  <span className="text-[0.975rem] font-semibold">{m.title}</span>
                  <span className="t-data ml-auto text-xs text-muted">
                    {m.done}/{m.lessons.length}
                  </span>
                </h2>
                <table className="w-full text-[0.875rem]">
                  <thead className="sr-only">
                    <tr>
                      <th>Lesson</th>
                      <th>Title</th>
                      <th>Completed</th>
                      <th>Check, first try</th>
                    </tr>
                  </thead>
                  <tbody>
                    {m.shown.map((l) => {
                      const r = rec(l.slug);
                      return (
                        <tr key={l.slug} className="border-b border-hair last:border-b-0">
                          <td className="t-data w-12 py-1.5 text-xs text-muted">{l.code}</td>
                          <td className="py-1.5">{l.title}</td>
                          <td className="t-data w-28 py-1.5 text-right text-xs text-muted">
                            {r?.done === undefined ? "—" : r.done === 0 ? "date unknown" : date(r.done)}
                          </td>
                          <td className="t-data w-24 py-1.5 text-right text-xs">
                            {r?.check ? (
                              <span className={r.check.passed !== undefined ? "text-ink" : "text-muted"}>
                                {r.check.first}/{r.check.total}
                                {r.check.passed !== undefined ? " ✓" : ""}
                              </span>
                            ) : (
                              <span className="text-hair">{l.hasCheck ? "not taken" : "—"}</span>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </section>
            ))}
          </div>
        )}

        <footer className="mt-10 border-t border-hair pt-4 text-[0.75rem] leading-relaxed text-muted">
          Self-reported. This record was kept by the learner in their own
          browser and has not been verified by anyone; it is not a certificate.
          Check scores are first attempts at multiple-choice questions written
          against each lesson; ✓ means the check was later passed with every
          answer right. Course: Robotics 1O1, {s.entries.length} lessons built
          from Stanford, MIT and Berkeley syllabi.
        </footer>
      </article>
    </div>
  );
}
