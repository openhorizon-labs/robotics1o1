"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { learner, useHydrated, useLearner } from "@/lib/progress";

/** Bookmark a lesson for later. Listed on the learning dashboard. */
export function SaveToggle({ slug }: { slug: string }) {
  const saved = useLearner().lessons[slug]?.saved !== undefined;

  return (
    <button
      type="button"
      onClick={() => learner.toggleSaved(slug)}
      aria-pressed={saved}
      className={`t-legend inline-flex items-center gap-2 border px-2.5 py-1.5 transition-colors ${
        saved
          ? "border-ink text-ink"
          : "border-hair text-muted hover:border-ink hover:text-ink"
      }`}
    >
      <svg viewBox="0 0 12 14" aria-hidden className="h-3 w-2.5">
        <path
          d="M1 1h10v12L6 9.5 1 13z"
          fill={saved ? "var(--color-signal)" : "none"}
          stroke={saved ? "var(--color-signal)" : "currentColor"}
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
      </svg>
      {saved ? "Saved" : "Save for later"}
    </button>
  );
}

/**
 * Private notes on a lesson, saved as you type (debounced) and on blur.
 * Collapsed until there is something in it.
 */
export function LessonNotes({ slug }: { slug: string }) {
  const stored = useLearner().lessons[slug]?.note ?? "";
  const [draft, setDraft] = useState<string | null>(null);
  const [status, setStatus] = useState<"idle" | "saving" | "saved">("idle");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  // Opens itself when a note exists; once the reader toggles it, their
  // choice wins, so clearing the text mid-edit never snaps it shut.
  const [userOpen, setUserOpen] = useState<boolean | null>(null);

  const value = draft ?? stored;

  const flush = (text: string) => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = null;
    learner.setNote(slug, text);
    setStatus("saved");
  };

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );

  return (
    <details
      className="group mt-10 max-w-xl border border-hair open:border-ink"
      open={userOpen ?? Boolean(stored)}
      onToggle={(e) => setUserOpen(e.currentTarget.open)}
    >
      <summary className="flex cursor-pointer list-none items-baseline gap-3 px-5 py-4 [&::-webkit-details-marker]:hidden">
        <span className="t-legend text-muted group-open:text-ink">Your notes</span>
        {stored && (
          <span className="t-data text-xs text-muted">
            {stored.trim().split(/\s+/).length} words
          </span>
        )}
        <span aria-hidden className="t-data ml-auto text-xs text-hair group-open:rotate-90">
          ›
        </span>
      </summary>
      <div className="border-t border-hair px-5 py-4">
        <label htmlFor={`notes-${slug}`} className="sr-only">
          Notes on this lesson
        </label>
        <textarea
          id={`notes-${slug}`}
          value={value}
          rows={5}
          placeholder="What clicked, what did not, what to look up at the source…"
          onChange={(e) => {
            const text = e.target.value;
            setDraft(text);
            setStatus("saving");
            if (timer.current) clearTimeout(timer.current);
            timer.current = setTimeout(() => flush(text), 600);
          }}
          onBlur={() => draft !== null && flush(draft)}
          className="w-full resize-y border border-hair bg-ground px-3 py-2.5 text-[0.95rem] leading-relaxed outline-none placeholder:text-muted/70 focus:border-ink"
        />
        <p className="t-data mt-2 text-xs text-muted" aria-live="polite">
          {status === "saving"
            ? "Saving…"
            : status === "saved"
              ? "Saved in this browser."
              : "Private. Kept in this browser only."}
        </p>
      </div>
    </details>
  );
}

export type PrereqPart = { id: string; title: string; lessons: string[] };

/**
 * A soft gate: says which earlier parts this one leans on and how much of
 * each is done. Rendered only after hydration, so readers with the
 * prerequisites done never see it flash in and out.
 */
export function PrereqNotice({ parts }: { parts: PrereqPart[] }) {
  const hydrated = useHydrated();
  const { lessons } = useLearner();
  if (!hydrated || !parts.length) return null;

  const rows = parts.map((p) => ({
    ...p,
    done: p.lessons.filter((s) => lessons[s]?.done !== undefined).length,
  }));
  const gaps = rows.filter((r) => r.done < r.lessons.length);
  if (!gaps.length) return null;

  return (
    <aside className="mt-6 max-w-xl border-l-2 border-measure bg-panel px-4 py-3 text-[0.9rem] leading-relaxed">
      <p className="t-legend text-measure">Builds on</p>
      <ul className="mt-1.5">
        {gaps.map((part) => (
          <li key={part.id} className="flex items-baseline gap-3 py-0.5">
            <Link
              href={`/lessons/${
                part.lessons.find((s) => lessons[s]?.done === undefined) ??
                part.lessons[0]
              }`}
              className="text-ink underline decoration-hair underline-offset-4 transition-colors hover:text-signal-deep"
            >
              {part.id} {part.title}
            </Link>
            <span className="t-data ml-auto text-xs text-muted">
              {part.done}/{part.lessons.length} done
            </span>
          </li>
        ))}
      </ul>
      <p className="mt-1.5 text-[0.85rem] text-muted">
        Fine to read on. If something here does not land, the gap is probably
        in one of these.
      </p>
    </aside>
  );
}
