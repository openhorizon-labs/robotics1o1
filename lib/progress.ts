"use client";

import { useCallback, useSyncExternalStore } from "react";

const KEY = "robotics1o1:completed";
const EVENT = "robotics1o1:progress";

const EMPTY: string[] = [];

// Snapshots must be referentially stable between reads, so parse only when the
// stored string actually changes. The cache is module-level on purpose: every
// consumer of the hook reads one source of truth.
let cachedRaw: string | null | undefined;
let cachedValue: string[] = EMPTY;

function getSnapshot(): string[] {
  let raw: string | null = null;
  try {
    raw = window.localStorage.getItem(KEY);
  } catch {
    return EMPTY;
  }

  if (raw === cachedRaw) return cachedValue;
  cachedRaw = raw;

  try {
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    cachedValue = Array.isArray(parsed)
      ? parsed.filter((s): s is string => typeof s === "string")
      : EMPTY;
  } catch {
    cachedValue = EMPTY;
  }
  return cachedValue;
}

function getServerSnapshot(): string[] {
  return EMPTY;
}

function subscribe(onChange: () => void) {
  window.addEventListener(EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

function write(next: string[]) {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // Storage unavailable (private mode, quota). Progress simply won't persist.
  }
  window.dispatchEvent(new Event(EVENT));
}

/**
 * Completed-lesson slugs, held in localStorage.
 *
 * The server snapshot is empty, so the first paint always renders at zero
 * progress and the real value arrives just after hydration. Progress-driven
 * visuals get their load-in animation from that, for free.
 */
export function useProgress() {
  const completed = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const toggle = useCallback((slug: string) => {
    const current = getSnapshot();
    write(
      current.includes(slug)
        ? current.filter((s) => s !== slug)
        : [...current, slug],
    );
  }, []);

  /** Mark several entries at once — a pathway step stands for all its lessons. */
  const setMany = useCallback((slugs: string[], done: boolean) => {
    const next = new Set(getSnapshot());
    for (const slug of slugs) {
      if (done) next.add(slug);
      else next.delete(slug);
    }
    write([...next]);
  }, []);

  const reset = useCallback(() => {
    write([]);
  }, []);

  return { completed, toggle, setMany, reset };
}
