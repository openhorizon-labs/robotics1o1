"use client";

import Link from "next/link";
import { useProgress } from "@/lib/progress";

export function ModuleNav({
  moduleId,
  moduleTitle,
  lessons,
  current,
}: {
  moduleId: string;
  moduleTitle: string;
  lessons: { slug: string; code: string; title: string }[];
  current: string;
}) {
  const { completed } = useProgress();

  return (
    <nav aria-label={`Module ${moduleId} contents`}>
      <p className="t-legend text-muted">
        Module {moduleId} · {moduleTitle}
      </p>
      <ol className="mt-4">
        {lessons.map((lesson, i) => {
          const isDone = completed.includes(lesson.slug);
          const isCurrent = lesson.slug === current;
          const isLast = i === lessons.length - 1;

          return (
            <li key={lesson.slug} className="relative flex">
              <div className="relative w-6 shrink-0">
                <span
                  aria-hidden
                  className={`absolute top-0 left-[7px] w-px ${
                    isLast ? "h-1/2" : "h-full"
                  } ${
                    isDone
                      ? "bg-ink"
                      : "border-l border-dashed border-hair bg-transparent"
                  }`}
                />
                <span
                  aria-hidden
                  className="absolute top-[calc(50%-5px)] left-[3px] h-[11px] w-[11px] rounded-full border-2"
                  style={{
                    borderColor: isCurrent
                      ? "var(--color-signal)"
                      : isDone
                        ? "var(--color-ink)"
                        : "var(--color-hair)",
                    backgroundColor: isCurrent
                      ? "var(--color-signal)"
                      : isDone
                        ? "var(--color-ink)"
                        : "var(--color-ground)",
                  }}
                />
              </div>

              <Link
                href={`/lessons/${lesson.slug}`}
                aria-current={isCurrent ? "page" : undefined}
                className={`flex-1 py-2 pl-1 text-sm transition-colors hover:text-signal-deep ${
                  isCurrent ? "text-ink" : "text-muted"
                }`}
              >
                <span className="t-data mr-2 text-xs opacity-70">{lesson.code}</span>
                {lesson.title}
              </Link>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
