"use client";

import Link from "next/link";
import { useMemo, useRef, useState } from "react";
import type { LearnOutline } from "@/lib/learn";
import { activityGrid, REVIEW_AFTER_DAYS, summarise, type Entry } from "@/lib/learner-stats";
import {
  learner,
  sanitize,
  useHydrated,
  useLearner,
  type LearnerState,
} from "@/lib/progress";

const pct = (x: number) => `${Math.round(x * 100)}%`;

const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;

const tally = (c: { done: number; checks: number; notes: number }) =>
  `${plural(c.done, "completed lesson", "completed lessons")}, ${plural(
    c.checks,
    "check score",
    "check scores",
  )} and ${plural(c.notes, "note", "notes")}`;

function duration(minutes: number) {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return h ? `${h} h ${m} m` : `${m} m`;
}

/**
 * The learner's own page: where to pick up, how it is going, what needs
 * another look, and the record itself — to export, import, print or erase.
 * Everything here is computed in the browser from the local record.
 */
export function LearnerDashboard({ outline }: { outline: LearnOutline }) {
  const hydrated = useHydrated();
  const state = useLearner();

  // Personal and time-dependent: render after hydration only, so the server
  // never guesses at a reader's record or their clock.
  if (!hydrated) {
    return (
      <p className="t-legend py-24 text-center text-muted" aria-live="polite">
        Reading your record…
      </p>
    );
  }

  return <Dashboard outline={outline} state={state} />;
}

function Dashboard({ outline, state }: { outline: LearnOutline; state: LearnerState }) {
  // Captured once per mount. Purity rules forbid reading the clock in render.
  const [now] = useState(() => Date.now());
  const s = useMemo(() => summarise(outline, state, now), [outline, state, now]);
  const total = s.entries.length;
  const fresh = s.done.length === 0 && !s.attempted.length && !s.resume;

  return (
    <div className="space-y-16 py-12">
      <section className="grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:items-end">
        <div>
          <p className="t-legend text-muted">Learner record · this browser</p>
          <h1 className="t-display mt-4 text-[2.4rem] sm:text-5xl">
            {state.name ? (
              <>
                {state.name.split(" ")[0]}&rsquo;s <span className="text-signal">learning</span>.
              </>
            ) : (
              <>
                My <span className="text-signal">learning</span>.
              </>
            )}
          </h1>
        </div>
        <ContinueCard s={s} fresh={fresh} />
      </section>

      <section aria-label="Summary" className="grid grid-cols-2 border-t-2 border-ink lg:grid-cols-4">
        <Tile
          label="Lessons complete"
          value={`${s.done.length}`}
          of={`/ ${total}`}
          note={`${pct(s.done.length / total)} · ${duration(s.studyMinutes)} of study`}
          bar={s.done.length / total}
        />
        <Tile
          label="Checks passed"
          value={`${s.passed.length}`}
          of={`/ ${s.checkable.length}`}
          note={
            s.untested.length
              ? `${s.untested.length} complete without a check`
              : "Every answer right to pass"
          }
          bar={s.checkable.length ? s.passed.length / s.checkable.length : 0}
        />
        <Tile
          label="First-try accuracy"
          value={s.accuracy === null ? "—" : pct(s.accuracy)}
          note={
            s.accuracy === null
              ? "Take a check to start this"
              : `Across ${s.attempted.length} ${s.attempted.length === 1 ? "check" : "checks"}`
          }
        />
        <Tile
          label="Streak"
          value={`${s.streak.current}`}
          of={s.streak.current === 1 ? "day" : "days"}
          note={`Longest ${s.streak.longest} · ${s.streak.activeDays} active ${s.streak.activeDays === 1 ? "day" : "days"}`}
        />
      </section>

      <Activity days={state.days} now={now} />

      <Review s={s} now={now} />

      <Parts outline={outline} state={state} />

      <Pathways outline={outline} state={state} />

      <div className="grid gap-16 lg:grid-cols-2 lg:gap-12">
        <Saved items={s.saved} />
        <Notes items={s.notes} state={state} />
      </div>

      <YourData outline={outline} state={state} />
    </div>
  );
}

type Summary = ReturnType<typeof summarise>;

function ContinueCard({ s, fresh }: { s: Summary; fresh: boolean }) {
  const target = s.resume ?? s.nextUp;
  if (!target) {
    return (
      <div className="border border-ink bg-panel p-5">
        <p className="t-legend text-signal-deep">Course complete</p>
        <p className="mt-3 text-[0.975rem] leading-relaxed">
          Every lesson is done. Retake old checks below to keep it fresh, or
          print your record.
        </p>
      </div>
    );
  }

  return (
    <Link
      href={`/lessons/${target.slug}`}
      className="group block border border-ink bg-ink p-5 text-panel transition-colors hover:border-signal hover:bg-signal"
    >
      <p className="t-legend opacity-70">
        {fresh ? "Start here" : s.resume ? "Pick up where you left off" : "Next up"}
      </p>
      <p className="mt-3 flex items-baseline gap-3">
        <span className="t-data text-sm opacity-70">{target.code}</span>
        <span className="t-display text-2xl">{target.title}</span>
      </p>
      <p className="t-data mt-3 flex items-baseline text-xs opacity-70">
        {target.moduleId} {target.moduleTitle} · {target.minutes} min
        <span aria-hidden className="ml-auto text-base opacity-100">→</span>
      </p>
    </Link>
  );
}

function Tile({
  label,
  value,
  of,
  note,
  bar,
}: {
  label: string;
  value: string;
  of?: string;
  note: string;
  bar?: number;
}) {
  return (
    <div className="border-b border-hair py-5 pr-4 odd:border-r lg:border-r lg:last:border-r-0 lg:[&:not(:first-child)]:pl-5 [&:nth-child(even)]:pl-4 lg:[&:nth-child(even)]:pl-5">
      <p className="t-legend text-muted">{label}</p>
      <p className="mt-3 flex items-baseline gap-2">
        <span className="t-display text-[2.4rem] leading-none">{value}</span>
        {of && <span className="t-data text-sm text-muted">{of}</span>}
      </p>
      {bar !== undefined && (
        <div aria-hidden className="mt-3 h-[3px] w-full bg-hair">
          <div
            className="h-full bg-signal transition-[width] duration-500"
            style={{ width: `${Math.min(1, bar) * 100}%` }}
          />
        </div>
      )}
      <p className="mt-2.5 text-[0.8rem] leading-snug text-muted">{note}</p>
    </div>
  );
}

function SectionHead({ title, aside }: { title: string; aside?: React.ReactNode }) {
  return (
    <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1 border-b border-ink pb-3">
      <h2 className="t-display text-2xl sm:text-[1.75rem]">{title}</h2>
      {aside && <span className="t-data ml-auto text-xs text-muted">{aside}</span>}
    </div>
  );
}

function Activity({ days, now }: { days: Record<string, number>; now: number }) {
  const grid = activityGrid(days, now);
  const cells = grid.flat().filter((c) => !c.future);
  const activeCount = cells.filter((c) => c.count > 0).length;

  const shade = (n: number) =>
    n === 0
      ? "var(--color-panel)"
      : n < 2
        ? "color-mix(in srgb, var(--color-signal) 30%, var(--color-panel))"
        : n < 4
          ? "color-mix(in srgb, var(--color-signal) 60%, var(--color-panel))"
          : "var(--color-signal)";

  return (
    <section>
      <SectionHead
        title="Activity"
        aside={`${activeCount} active ${activeCount === 1 ? "day" : "days"} in ${grid.length} weeks`}
      />
      <div className="mt-5 flex items-start gap-3 overflow-x-auto pb-1">
        <div aria-hidden className="t-data grid shrink-0 grid-rows-7 gap-[3px] pt-px text-[0.6rem] leading-[13px] text-muted">
          {["M", "", "W", "", "F", "", ""].map((d, i) => (
            <span key={i}>{d}</span>
          ))}
        </div>
        <div
          role="img"
          aria-label={`Activity over the last ${grid.length} weeks: ${activeCount} active days.`}
          className="flex gap-[3px]"
        >
          {grid.map((col, w) => (
            <div key={w} className="grid grid-rows-7 gap-[3px]">
              {col.map((cell) => (
                <span
                  key={cell.key}
                  title={cell.future ? undefined : `${cell.key}: ${cell.count} ${cell.count === 1 ? "action" : "actions"}`}
                  className="h-[13px] w-[13px] border"
                  style={{
                    backgroundColor: cell.future ? "transparent" : shade(cell.count),
                    borderColor: cell.future
                      ? "transparent"
                      : cell.count
                        ? "transparent"
                        : "var(--color-hair)",
                  }}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
      <p className="mt-3 text-[0.8rem] text-muted">
        An action is a lesson completed or a check taken. A day counts toward
        the streak if it has at least one.
      </p>
    </section>
  );
}

function LessonRow({ e, meta }: { e: Entry; meta?: React.ReactNode }) {
  return (
    <li>
      <Link
        href={`/lessons/${e.slug}${meta ? "#check" : ""}`}
        className="group grid grid-cols-[2.8rem_1fr_auto] items-baseline gap-x-3 border-b border-hair py-3 pr-1 transition-colors hover:bg-panel"
      >
        <span className="t-data text-xs text-signal-deep">{e.code}</span>
        <span className="text-[0.95rem] group-hover:text-signal-deep">{e.title}</span>
        <span className="t-data text-xs whitespace-nowrap text-muted">{meta ?? `${e.minutes} min`}</span>
      </Link>
    </li>
  );
}

/** Long lists show five, then expand. */
function Capped<T>({
  items,
  render,
  empty,
}: {
  items: T[];
  render: (item: T) => React.ReactNode;
  empty: React.ReactNode;
}) {
  const [all, setAll] = useState(false);
  if (!items.length) return <p className="py-4 text-sm text-muted">{empty}</p>;
  const shown = all ? items : items.slice(0, 5);
  return (
    <>
      <ul>{shown.map(render)}</ul>
      {items.length > 5 && (
        <button
          type="button"
          onClick={() => setAll((a) => !a)}
          className="t-legend mt-3 text-muted transition-colors hover:text-ink"
        >
          {all ? "Show fewer" : `Show all ${items.length}`}
        </button>
      )}
    </>
  );
}

function Review({ s, now }: { s: Summary; now: number }) {
  const { lessons } = useLearner();
  return (
    <section>
      <SectionHead
        title="Needs another look"
        aside={`${s.retry.length + s.refresh.length} to review`}
      />
      <div className="mt-2 grid gap-10 lg:grid-cols-2 lg:gap-12">
        <div>
          <h3 className="t-legend mt-4 text-muted">Checks not passed yet</h3>
          <Capped
            items={s.retry}
            empty="None. Every check you have taken, you have passed."
            render={(e) => {
              const c = lessons[e.slug]!.check!;
              return <LessonRow key={e.slug} e={e} meta={`best ${c.best}/${c.total}`} />;
            }}
          />
        </div>
        <div>
          <h3 className="t-legend mt-4 text-muted">
            Due a refresher · passed over {REVIEW_AFTER_DAYS} days ago
          </h3>
          <Capped
            items={s.refresh}
            empty="Nothing due. Checks come back here three weeks after you pass them."
            render={(e) => {
              const c = lessons[e.slug]!.check!;
              const ago = Math.floor((now - c.last) / 86_400_000);
              return <LessonRow key={e.slug} e={e} meta={`${ago} days ago`} />;
            }}
          />
        </div>
      </div>
    </section>
  );
}

function Parts({ outline, state }: { outline: LearnOutline; state: LearnerState }) {
  const rec = (slug: string) => state.lessons[slug];
  return (
    <section>
      <SectionHead title="Progress by part" aside={`${outline.modules.length} parts`} />
      <div className="mt-4 space-y-8">
        {outline.levels.map((level) => {
          const mods = outline.modules.filter((m) => m.level === level.id);
          if (!mods.length) return null;
          return (
            <div key={level.id}>
              <h3 className="t-legend text-muted">{level.title}</h3>
              <ul className="mt-2">
                {mods.map((m) => {
                  const done = m.lessons.filter((l) => rec(l.slug)?.done !== undefined).length;
                  const passed = m.lessons.filter((l) => rec(l.slug)?.check?.passed !== undefined).length;
                  const firstOpen = m.lessons.find((l) => rec(l.slug)?.done === undefined) ?? m.lessons[0];
                  const complete = done === m.lessons.length;
                  return (
                    <li key={m.id}>
                      <Link
                        href={`/lessons/${firstOpen.slug}`}
                        className="group grid grid-cols-[2rem_1fr_5rem] items-center gap-x-3 border-b border-hair py-2.5 transition-colors hover:bg-panel sm:grid-cols-[2rem_1fr_9rem_6.5rem]"
                      >
                        <span className={`t-data text-xs ${complete ? "text-signal-deep" : "text-muted"}`}>
                          {m.id}
                        </span>
                        <span className="text-[0.95rem] group-hover:text-signal-deep">{m.title}</span>
                        <span aria-hidden className="hidden h-[3px] bg-hair sm:block">
                          <span
                            className="block h-full bg-ink"
                            style={{ width: `${(done / m.lessons.length) * 100}%` }}
                          />
                        </span>
                        <span className="t-data text-right text-xs text-muted">
                          {done}/{m.lessons.length}
                          <span className="text-hair"> · </span>
                          <span title="Checks passed">{passed}✓</span>
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function Pathways({ outline, state }: { outline: LearnOutline; state: LearnerState }) {
  const isDone = (key: string, lessons: string[]) =>
    lessons.length
      ? lessons.every((slug) => state.lessons[slug]?.done !== undefined)
      : state.steps[key] !== undefined;

  const rows = outline.paths
    .map((p) => {
      const done = p.steps.filter((st) => isDone(st.key, st.lessons)).length;
      return { ...p, done, progress: p.steps.length ? done / p.steps.length : 0 };
    })
    .filter((p) => p.done > 0)
    .sort((a, b) => b.progress - a.progress);

  return (
    <section>
      <SectionHead title="Pathways" aside={`${rows.length} under way`} />
      {rows.length ? (
        <ul className="mt-1">
          {rows.map((p) => (
            <li key={p.slug}>
              <Link
                href={`/paths/${p.slug}`}
                className="group grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-2 border-b border-hair py-3.5 transition-colors hover:bg-panel sm:grid-cols-[1fr_10rem_4rem]"
              >
                <span className="text-[0.975rem] group-hover:text-signal-deep">{p.title}</span>
                <span aria-hidden className="col-span-2 row-start-2 h-[3px] bg-hair sm:col-span-1 sm:row-start-auto">
                  <span className="block h-full bg-signal" style={{ width: `${p.progress * 100}%` }} />
                </span>
                <span className="t-data text-right text-xs text-muted sm:row-start-auto">
                  {p.done}/{p.steps.length}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <p className="py-4 text-sm text-muted">
          No pathway started.{" "}
          <Link href="/paths" className="text-ink underline decoration-hair underline-offset-4 hover:text-signal-deep">
            Pick the thing you want to build
          </Link>
          . Lessons you have already done count toward it.
        </p>
      )}
    </section>
  );
}

function Saved({ items }: { items: Entry[] }) {
  return (
    <section>
      <SectionHead title="Saved for later" aside={`${items.length}`} />
      <Capped
        items={items}
        empty="Nothing saved. Use “Save for later” at the top of any lesson."
        render={(e) => <LessonRow key={e.slug} e={e} />}
      />
    </section>
  );
}

function Notes({ items, state }: { items: Entry[]; state: LearnerState }) {
  return (
    <section>
      <SectionHead title="Your notes" aside={`${items.length}`} />
      <Capped
        items={items}
        empty="No notes yet. Every lesson has a notes box below its check."
        render={(e) => {
          const note = state.lessons[e.slug]!.note!;
          return (
            <li key={e.slug}>
              <Link
                href={`/lessons/${e.slug}`}
                className="group block border-b border-hair py-3 transition-colors hover:bg-panel"
              >
                <p className="flex items-baseline gap-3">
                  <span className="t-data text-xs text-signal-deep">{e.code}</span>
                  <span className="text-[0.95rem] group-hover:text-signal-deep">{e.title}</span>
                </p>
                <p className="mt-1 line-clamp-2 pl-[calc(2.8rem-0.75rem)] text-sm leading-relaxed whitespace-pre-line text-muted">
                  {note}
                </p>
              </Link>
            </li>
          );
        }}
      />
    </section>
  );
}

function YourData({ outline, state }: { outline: LearnOutline; state: LearnerState }) {
  const file = useRef<HTMLInputElement>(null);
  const [pending, setPending] = useState<LearnerState | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [confirmErase, setConfirmErase] = useState(false);

  const known = useMemo(
    () => ({
      lessons: new Set(outline.modules.flatMap((m) => m.lessons.map((l) => l.slug))),
      steps: new Set(outline.paths.flatMap((p) => p.steps.map((st) => st.key))),
    }),
    [outline],
  );

  const counts = (st: LearnerState) => {
    const recs = Object.values(st.lessons);
    return {
      done: recs.filter((r) => r.done !== undefined).length,
      checks: recs.filter((r) => r.check).length,
      notes: recs.filter((r) => r.note).length,
    };
  };

  const download = () => {
    const blob = new Blob([learner.exportJson()], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `robotics1o1-record-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setMessage("Record downloaded. Import it on another device to carry on there.");
  };

  const onFile = async (f: File | undefined) => {
    setPending(null);
    setConfirmErase(false);
    if (!f) return;
    if (f.size > 2_000_000) {
      setMessage("That file is too large to be a learning record.");
      return;
    }
    try {
      const parsed: unknown = JSON.parse(await f.text());
      const clean = sanitize(parsed, known);
      if (!clean) throw new Error("shape");
      setPending(clean);
      setMessage(null);
    } catch {
      setMessage("That file is not a Robotics 1O1 learning record. Nothing was changed.");
    } finally {
      if (file.current) file.current.value = "";
    }
  };

  const mine = counts(state);

  return (
    <section className="border-t-2 border-ink pt-8">
      <div className="grid gap-8 lg:grid-cols-[1fr_1.3fr]">
        <div>
          <h2 className="t-display text-2xl sm:text-[1.75rem]">Your record</h2>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">
            It lives in this browser and nowhere else. Download it to keep a
            copy or to move it to another device, where you can import it.
          </p>
          <label className="mt-5 block max-w-xs">
            <span className="t-legend text-muted">Name on the printed record</span>
            <input
              defaultValue={state.name ?? ""}
              onBlur={(e) => learner.setName(e.target.value)}
              placeholder="Optional"
              autoComplete="name"
              className="mt-2 w-full border border-hair bg-ground px-3 py-2 text-[0.95rem] outline-none focus:border-ink"
            />
          </label>
        </div>

        <div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/learn/record"
              className="border border-ink bg-ink px-4 py-2.5 text-sm font-medium text-panel transition-colors hover:border-signal hover:bg-signal"
            >
              Printable record
            </Link>
            <button
              type="button"
              onClick={download}
              className="border border-ink px-4 py-2.5 text-sm font-medium transition-colors hover:bg-panel"
            >
              Download (.json)
            </button>
            <button
              type="button"
              onClick={() => file.current?.click()}
              className="border border-ink px-4 py-2.5 text-sm font-medium transition-colors hover:bg-panel"
            >
              Import…
            </button>
            <input
              ref={file}
              type="file"
              accept="application/json,.json"
              className="sr-only"
              tabIndex={-1}
              aria-hidden
              onChange={(e) => onFile(e.target.files?.[0])}
            />
          </div>

          {pending && (
            <div className="mt-5 border border-ink bg-panel p-4" role="alertdialog" aria-label="Confirm import">
              <p className="text-sm leading-relaxed">
                This file holds {tally(counts(pending))}. Importing replaces
                what is in this browser now: {tally(mine)}.
              </p>
              <div className="mt-3 flex gap-3">
                <button
                  type="button"
                  onClick={() => {
                    learner.replace(pending);
                    setPending(null);
                    setMessage("Imported. Your record now matches the file.");
                  }}
                  className="border border-ink bg-ink px-4 py-2 text-sm font-medium text-panel hover:border-signal hover:bg-signal"
                >
                  Replace my record
                </button>
                <button
                  type="button"
                  onClick={() => setPending(null)}
                  className="border border-hair px-4 py-2 text-sm text-muted hover:border-ink hover:text-ink"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}

          {message && (
            <p className="mt-4 text-sm text-muted" aria-live="polite">
              {message}
            </p>
          )}

          <div className="mt-8 border-t border-hair pt-5">
            {!confirmErase ? (
              <button
                type="button"
                onClick={() => {
                  setConfirmErase(true);
                  setPending(null);
                }}
                className="t-legend border border-hair px-3 py-2 text-muted transition-colors hover:border-signal-deep hover:text-signal-deep"
              >
                Return to home position · erase record
              </button>
            ) : (
              <div className="border border-signal-deep p-4" role="alertdialog" aria-label="Confirm erase">
                <p className="text-sm leading-relaxed">
                  Erase {tally(mine)} and your activity history from this
                  browser? This cannot be undone. Download a copy first if
                  you might want it back.
                </p>
                <div className="mt-3 flex gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      learner.reset();
                      setConfirmErase(false);
                      setMessage("Record erased. The arm is back at home position.");
                    }}
                    className="border border-signal-deep bg-signal-deep px-4 py-2 text-sm font-medium text-panel hover:bg-ink"
                  >
                    Erase everything
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmErase(false)}
                    className="border border-hair px-4 py-2 text-sm text-muted hover:border-ink hover:text-ink"
                  >
                    Keep it
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
