import { dayKey, type LearnerState } from "@/lib/progress";
import type { LearnLesson, LearnOutline } from "@/lib/learn";

const DAY = 86_400_000;

/** After this long, a passed check is worth retaking. */
export const REVIEW_AFTER_DAYS = 21;

export type Entry = LearnLesson & { moduleId: string; moduleTitle: string };

/**
 * Everything the dashboard and the printed record show, derived from the
 * outline and the record in one pass. Pure, so it is easy to reason about:
 * the record can hold stale slugs, and they simply never match.
 */
export function summarise(outline: LearnOutline, state: LearnerState, now: number) {
  const entries: Entry[] = outline.modules.flatMap((m) =>
    m.lessons.map((l) => ({ ...l, moduleId: m.id, moduleTitle: m.title })),
  );
  const rec = (slug: string) => state.lessons[slug];

  const done = entries.filter((e) => rec(e.slug)?.done !== undefined);
  const checkable = entries.filter((e) => e.hasCheck);
  const attempted = checkable.filter((e) => rec(e.slug)?.check);
  const passed = attempted.filter((e) => rec(e.slug)!.check!.passed !== undefined);

  const firstRight = attempted.reduce((s, e) => s + rec(e.slug)!.check!.first, 0);
  const firstTotal = attempted.reduce((s, e) => s + rec(e.slug)!.check!.total, 0);

  const resume = entries
    .filter((e) => rec(e.slug)?.visited && rec(e.slug)?.done === undefined)
    .sort((a, b) => rec(b.slug)!.visited! - rec(a.slug)!.visited!)[0];
  const nextUp = entries.find((e) => rec(e.slug)?.done === undefined);

  const retry = attempted.filter((e) => rec(e.slug)!.check!.passed === undefined);
  const refresh = passed
    .filter((e) => now - rec(e.slug)!.check!.last > REVIEW_AFTER_DAYS * DAY)
    .sort((a, b) => rec(a.slug)!.check!.last - rec(b.slug)!.check!.last);
  const untested = done.filter((e) => e.hasCheck && !rec(e.slug)?.check?.passed);

  const saved = entries
    .filter((e) => rec(e.slug)?.saved !== undefined)
    .sort((a, b) => rec(b.slug)!.saved! - rec(a.slug)!.saved!);
  const notes = entries.filter((e) => rec(e.slug)?.note);

  return {
    entries,
    done,
    checkable,
    attempted,
    passed,
    accuracy: firstTotal ? firstRight / firstTotal : null,
    resume,
    nextUp,
    retry,
    refresh,
    untested,
    saved,
    notes,
    streak: streaks(state.days, now),
    studyMinutes: done.reduce((s, e) => s + e.minutes, 0),
  };
}

/** Current and longest runs of consecutive active days, by local calendar. */
export function streaks(days: Record<string, number>, now: number) {
  const active = new Set(Object.keys(days).filter((d) => days[d] > 0));

  // A streak stays alive through today until the day is over.
  let current = 0;
  let cursor = active.has(dayKey(now)) ? now : now - DAY;
  while (active.has(dayKey(cursor))) {
    current++;
    cursor -= DAY;
  }

  let longest = 0;
  let run = 0;
  let prev: number | null = null;
  for (const day of [...active].sort()) {
    const [y, m, d] = day.split("-").map(Number);
    const at = new Date(y, m - 1, d).getTime();
    // Compare calendar days, tolerant of DST hours.
    run = prev !== null && Math.round((at - prev) / DAY) === 1 ? run + 1 : 1;
    longest = Math.max(longest, run);
    prev = at;
  }

  return { current, longest, activeDays: active.size };
}

/** The last `weeks` whole weeks, Monday-first columns, ending with this week. */
export function activityGrid(days: Record<string, number>, now: number, weeks = 15) {
  const today = new Date(now);
  today.setHours(12, 0, 0, 0);
  const weekday = (today.getDay() + 6) % 7; // Monday = 0
  const start = new Date(today);
  start.setDate(today.getDate() - weekday - (weeks - 1) * 7);

  const columns: { key: string; count: number; future: boolean }[][] = [];
  for (let w = 0; w < weeks; w++) {
    const col = [];
    for (let d = 0; d < 7; d++) {
      const at = new Date(start);
      at.setDate(start.getDate() + w * 7 + d);
      const key = dayKey(at.getTime());
      col.push({ key, count: days[key] ?? 0, future: at > today });
    }
    columns.push(col);
  }
  return columns;
}
