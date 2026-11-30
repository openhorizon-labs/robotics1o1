"use client";

import Link from "next/link";
import { Wordmark } from "@/components/wordmark";
import type { Stats } from "@/lib/course";
import { site } from "@/lib/site";
import { useLearner } from "@/lib/progress";

function duration(minutes: number) {
  const h = Math.floor(minutes / 60);
  return `${h} h ${minutes % 60} m`;
}

export function Footer({ stats }: { stats: Stats }) {
  const { lessons } = useLearner();
  // Lessons only. Build steps live apart, and a slug from a since-renamed
  // lesson cannot push the count past the real total.
  const doneLessons = Math.min(
    Object.values(lessons).filter((rec) => rec.done !== undefined).length,
    stats.lessons,
  );

  return (
    <footer className="border-t-2 border-ink pt-8 pb-14">
      <div className="grid gap-10 sm:grid-cols-[1.3fr_1fr]">
        <div>
          <Wordmark className="text-base" />
          <p className="t-data mt-3 text-xs text-muted">
            {stats.parts} parts
            <span className="text-hair"> · </span>
            {stats.lessons} lessons
            <span className="text-hair"> · </span>
            {stats.terms} terms
            <span className="text-hair"> · </span>
            {duration(stats.minutes)}
          </p>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-muted">
            Built from the syllabi of Stanford CS223A, MIT 6.4210 and 6.832, and
            Berkeley CS287 and CS285, alongside current physical-AI research.
            Every lesson links back to where it came from —{" "}
            <span className="text-ink">
              {stats.sources} primary sources
            </span>
            , no summaries standing in for the original.
          </p>
        </div>

        <div className="sm:justify-self-end sm:text-right print:hidden">
          <h2 className="t-legend text-muted">Your progress</h2>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            {doneLessons > 0 ? (
              <>
                <span className="t-data text-ink">{doneLessons}</span> of{" "}
                <span className="t-data">{stats.lessons}</span> lessons complete.
              </>
            ) : (
              <>Nothing marked complete yet.</>
            )}
            <br />
            Kept in this browser only. Nothing is uploaded.
          </p>
          <Link
            href="/learn"
            className="t-legend mt-4 inline-block border border-hair px-3 py-2 text-muted transition-colors hover:border-ink hover:text-ink"
          >
            My learning →
          </Link>
        </div>
      </div>

      <div className="mt-12 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 border-t border-hair pt-5">
        <p className="text-sm text-muted">
          Maintained by{" "}
          <a
            href={site.authorUrl}
            target="_blank"
            rel="noreferrer"
            className="group text-ink transition-colors hover:text-signal-deep"
          >
            <span className="border-b border-hair group-hover:border-signal-deep">
              {site.author}
            </span>
            <span aria-hidden className="t-data ml-1 text-xs text-hair group-hover:text-signal-deep">
              ↗
            </span>
          </a>
        </p>
        <p className="text-sm text-muted">
          Open source —{" "}
          <a
            href={site.repo}
            target="_blank"
            rel="noreferrer"
            className="group text-ink transition-colors hover:text-signal-deep"
          >
            <span className="border-b border-hair group-hover:border-signal-deep">
              corrections and additions welcome
            </span>
            <span
              aria-hidden
              className="t-data ml-1 text-xs text-hair group-hover:text-signal-deep"
            >
              ↗
            </span>
          </a>
        </p>
      </div>
    </footer>
  );
}
