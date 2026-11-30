"use client";

import { useCallback, useSyncExternalStore } from "react";

/**
 * The learner record: everything the site knows about one reader, held in
 * this browser's localStorage and nowhere else.
 *
 * v1 stored a flat array of completed lesson slugs and pathway build-step
 * keys under LEGACY_KEY. v2 keeps one object under KEY. A v1 reader is
 * migrated on first read; the v1 key is left untouched so nothing is lost if
 * this code is ever rolled back.
 */
const KEY = "robotics1o1:learner";
const LEGACY_KEY = "robotics1o1:completed";
const EVENT = "robotics1o1:progress";

/** Pathway build steps are stored under keys of this shape; lessons never contain "/". */
export const isStepKey = (key: string) => key.startsWith("path/");

export type CheckRecord = {
  /** Score on the first attempt — the honest measure of what was understood. */
  first: number;
  /** Best score across attempts. */
  best: number;
  /** Number of questions in the check when last taken. */
  total: number;
  attempts: number;
  /** When the check was first passed with every answer right. */
  passed?: number;
  /** When it was last attempted. */
  last: number;
};

export type LessonRecord = {
  /** When the lesson was completed. 0 means complete, date unknown (migrated from v1). */
  done?: number;
  /** When the lesson page was last opened. */
  visited?: number;
  check?: CheckRecord;
  note?: string;
  /** When it was saved for later. */
  saved?: number;
};

export type LearnerState = {
  v: 2;
  lessons: Record<string, LessonRecord>;
  /** Pathway build steps checked off by hand: key → when (0 = unknown). */
  steps: Record<string, number>;
  /** Local calendar day (YYYY-MM-DD) → number of learning actions that day. */
  days: Record<string, number>;
  /** Shown on the printed record. Optional. */
  name?: string;
};

const EMPTY_STATE: LearnerState = { v: 2, lessons: {}, steps: {}, days: {} };
const EMPTY_COMPLETED: string[] = [];

// ── Reading ────────────────────────────────────────────────────────────────

const isObject = (x: unknown): x is Record<string, unknown> =>
  typeof x === "object" && x !== null && !Array.isArray(x);

const num = (x: unknown): number | undefined =>
  typeof x === "number" && Number.isFinite(x) && x >= 0 ? x : undefined;

function cleanCheck(x: unknown): CheckRecord | undefined {
  if (!isObject(x)) return undefined;
  const first = num(x.first);
  const best = num(x.best);
  const total = num(x.total);
  const attempts = num(x.attempts);
  const last = num(x.last);
  if (
    first === undefined ||
    best === undefined ||
    !total ||
    !attempts ||
    last === undefined ||
    first > total ||
    best > total
  ) {
    return undefined;
  }
  const passed = num(x.passed);
  return { first, best, total, attempts, last, ...(passed !== undefined && { passed }) };
}

function cleanLesson(x: unknown): LessonRecord | undefined {
  if (!isObject(x)) return undefined;
  const out: LessonRecord = {};
  const done = num(x.done);
  const visited = num(x.visited);
  const saved = num(x.saved);
  const check = cleanCheck(x.check);
  if (done !== undefined) out.done = done;
  if (visited !== undefined) out.visited = visited;
  if (saved !== undefined) out.saved = saved;
  if (check) out.check = check;
  if (typeof x.note === "string" && x.note.trim()) out.note = x.note.slice(0, 20_000);
  return Object.keys(out).length ? out : undefined;
}

/**
 * Coerce anything — stored JSON, an imported file — into a valid state.
 * Unknown fields are dropped; when `known` is given, so are unknown lesson
 * slugs and step keys.
 */
export function sanitize(
  raw: unknown,
  known?: { lessons: Set<string>; steps: Set<string> },
): LearnerState | null {
  if (!isObject(raw) || raw.v !== 2) return null;

  const lessons: LearnerState["lessons"] = {};
  if (isObject(raw.lessons)) {
    for (const [slug, rec] of Object.entries(raw.lessons)) {
      if (known && !known.lessons.has(slug)) continue;
      const clean = cleanLesson(rec);
      if (clean) lessons[slug] = clean;
    }
  }

  const steps: LearnerState["steps"] = {};
  if (isObject(raw.steps)) {
    for (const [key, at] of Object.entries(raw.steps)) {
      if (!isStepKey(key) || (known && !known.steps.has(key))) continue;
      const when = num(at);
      if (when !== undefined) steps[key] = when;
    }
  }

  const days: LearnerState["days"] = {};
  if (isObject(raw.days)) {
    for (const [day, count] of Object.entries(raw.days)) {
      const n = num(count);
      if (/^\d{4}-\d{2}-\d{2}$/.test(day) && n) days[day] = Math.floor(n);
    }
  }

  const name =
    typeof raw.name === "string" && raw.name.trim()
      ? raw.name.trim().slice(0, 120)
      : undefined;

  return { v: 2, lessons, steps, days, ...(name && { name }) };
}

/** v1 → v2. Completion dates were never recorded, so they stay unknown (0). */
function fromLegacy(raw: string): LearnerState {
  const state: LearnerState = { v: 2, lessons: {}, steps: {}, days: {} };
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return state;
    for (const key of parsed) {
      if (typeof key !== "string") continue;
      if (isStepKey(key)) state.steps[key] = 0;
      else state.lessons[key] = { done: 0 };
    }
  } catch {
    // Corrupt v1 data: start clean rather than crash.
  }
  return state;
}

// Snapshots must be referentially stable between reads, so parse only when
// the stored string changes. Module-level on purpose: one source of truth.
let cachedRaw: string | null | undefined;
let cachedState: LearnerState = EMPTY_STATE;
let cachedCompleted: string[] = EMPTY_COMPLETED;

function readRaw(): string | null {
  try {
    const v2 = window.localStorage.getItem(KEY);
    if (v2 !== null) return v2;
    const v1 = window.localStorage.getItem(LEGACY_KEY);
    return v1 === null ? null : `legacy:${v1}`;
  } catch {
    return null;
  }
}

function getSnapshot(): LearnerState {
  const raw = readRaw();
  if (raw === cachedRaw) return cachedState;
  cachedRaw = raw;

  if (raw === null) {
    cachedState = EMPTY_STATE;
  } else if (raw.startsWith("legacy:")) {
    cachedState = fromLegacy(raw.slice("legacy:".length));
  } else {
    try {
      cachedState = sanitize(JSON.parse(raw)) ?? EMPTY_STATE;
    } catch {
      cachedState = EMPTY_STATE;
    }
  }

  const done = Object.entries(cachedState.lessons)
    .filter(([, rec]) => rec.done !== undefined)
    .map(([slug]) => slug);
  cachedCompleted = [...done, ...Object.keys(cachedState.steps)];
  return cachedState;
}

function getServerSnapshot(): LearnerState {
  return EMPTY_STATE;
}

function subscribe(onChange: () => void) {
  window.addEventListener(EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

// ── Writing ────────────────────────────────────────────────────────────────

function write(next: LearnerState) {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // Storage unavailable (private mode, quota). Progress simply won't persist.
  }
  window.dispatchEvent(new Event(EVENT));
}

/** Copy-on-write update of the current state. */
function update(fn: (draft: LearnerState) => void) {
  const current = getSnapshot();
  const draft: LearnerState = {
    ...current,
    lessons: { ...current.lessons },
    steps: { ...current.steps },
    days: { ...current.days },
  };
  fn(draft);
  write(draft);
}

/** Local calendar day, so a streak follows the reader's clock, not UTC. */
export function dayKey(at: number) {
  const d = new Date(at);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

function logActivity(draft: LearnerState, at: number) {
  const day = dayKey(at);
  draft.days[day] = (draft.days[day] ?? 0) + 1;
}

function setLesson(
  draft: LearnerState,
  slug: string,
  fn: (rec: LessonRecord) => LessonRecord,
) {
  const next = fn({ ...draft.lessons[slug] });
  if (Object.keys(next).length) draft.lessons[slug] = next;
  else delete draft.lessons[slug];
}

function setDone(draft: LearnerState, key: string, done: boolean, at: number) {
  if (isStepKey(key)) {
    if (done && draft.steps[key] === undefined) {
      draft.steps[key] = at;
      logActivity(draft, at);
    } else if (!done) {
      delete draft.steps[key];
    }
    return;
  }
  setLesson(draft, key, (rec) => {
    if (done && rec.done === undefined) {
      rec.done = at;
      logActivity(draft, at);
    } else if (!done) {
      delete rec.done;
    }
    return rec;
  });
}

export const learner = {
  /** Flip one lesson or build step. */
  toggle(key: string) {
    const isDone = isStepKey(key)
      ? getSnapshot().steps[key] !== undefined
      : getSnapshot().lessons[key]?.done !== undefined;
    update((d) => setDone(d, key, !isDone, Date.now()));
  },

  /** Mark several at once — a pathway step stands for all its lessons. */
  setMany(keys: string[], done: boolean) {
    const at = Date.now();
    update((d) => keys.forEach((key) => setDone(d, key, done, at)));
  },

  visit(slug: string) {
    update((d) => setLesson(d, slug, (rec) => ({ ...rec, visited: Date.now() })));
  },

  /**
   * Record one attempt at a lesson's check. A perfect score passes it, and a
   * passed check completes the lesson.
   */
  recordCheck(slug: string, correct: number, total: number) {
    const at = Date.now();
    update((d) => {
      setLesson(d, slug, (rec) => {
        const prev = rec.check;
        const perfect = correct === total;
        rec.check = {
          first: prev ? prev.first : correct,
          best: Math.max(prev?.best ?? 0, correct),
          total,
          attempts: (prev?.attempts ?? 0) + 1,
          last: at,
          ...((prev?.passed !== undefined || perfect) && {
            passed: prev?.passed ?? at,
          }),
        };
        return rec;
      });
      logActivity(d, at);
      if (correct === total) setDone(d, slug, true, at);
    });
  },

  setNote(slug: string, note: string) {
    update((d) =>
      setLesson(d, slug, (rec) => {
        if (note.trim()) rec.note = note.slice(0, 20_000);
        else delete rec.note;
        return rec;
      }),
    );
  },

  toggleSaved(slug: string) {
    update((d) =>
      setLesson(d, slug, (rec) => {
        if (rec.saved === undefined) rec.saved = Date.now();
        else delete rec.saved;
        return rec;
      }),
    );
  },

  setName(name: string) {
    update((d) => {
      const clean = name.trim().slice(0, 120);
      if (clean) d.name = clean;
      else delete d.name;
    });
  },

  /** Wipe everything: completions, scores, notes, activity, and the v1 key. */
  reset() {
    try {
      window.localStorage.removeItem(LEGACY_KEY);
    } catch {
      // Nothing to remove if storage is unavailable.
    }
    write({ v: 2, lessons: {}, steps: {}, days: {} });
  },

  /** The full record as a file body, for moving to another browser. */
  exportJson() {
    return JSON.stringify(
      { app: "robotics1o1", exported: new Date().toISOString(), ...getSnapshot() },
      null,
      2,
    );
  },

  /** Replace the record with an imported one. Already sanitised by the caller. */
  replace(next: LearnerState) {
    write(next);
  },
};

// ── Hooks ──────────────────────────────────────────────────────────────────

/** The whole learner record. Empty on the server and on the first paint. */
export function useLearner(): LearnerState {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

/**
 * Completed lesson slugs and build-step keys, the shape the course index and
 * pathway maps were written against.
 *
 * The server snapshot is empty, so the first paint always renders at zero
 * progress and the real value arrives just after hydration. Progress-driven
 * visuals get their load-in animation from that, for free.
 */
export function useProgress() {
  const completed = useSyncExternalStore(
    subscribe,
    () => {
      getSnapshot();
      return cachedCompleted;
    },
    () => EMPTY_COMPLETED,
  );

  const toggle = useCallback((key: string) => learner.toggle(key), []);
  const setMany = useCallback(
    (keys: string[], done: boolean) => learner.setMany(keys, done),
    [],
  );
  const reset = useCallback(() => learner.reset(), []);

  return { completed, toggle, setMany, reset };
}

/** True after hydration. Use to show client-only notices without a flash of wrong content. */
export function useHydrated() {
  return useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
}
