import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LessonCheck } from "@/components/lesson-check";
import { LessonControls } from "@/components/lesson-controls";
import { LessonNotes, PrereqNotice, SaveToggle } from "@/components/lesson-tools";
import { MathText, Tex } from "@/components/math";
import { ModuleNav } from "@/components/module-nav";
import { Figure } from "@/components/figures";
import { Prose, plain } from "@/components/prose";
import { Footer } from "@/components/footer";
import { SiteHeader } from "@/components/site-header";
import { SymbolKey } from "@/components/symbol-key";
import { LessonLd } from "@/components/structured-data";
import { getCheck } from "@/lib/checks";
import {
  allLessons,
  getLesson,
  levels,
  modules,
  readingMinutes,
  stats,
  totalLessons,
} from "@/lib/course";
import { explainText, explainWorked } from "@/lib/notation";
import { pathwaysForLesson } from "@/lib/paths";

export function generateStaticParams() {
  return allLessons.map(({ lesson }) => ({ slug: lesson.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/lessons/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const entry = getLesson(slug);
  if (!entry) return { title: "Lesson not found — Robotics 1O1" };
  const description = plain(entry.lesson.summary);
  const url = `/lessons/${slug}`;

  return {
    title: entry.lesson.title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title: `${entry.lesson.title} — Robotics 1O1`,
      description,
      section: entry.module.title,
    },
    twitter: {
      card: "summary_large_image",
      title: `${entry.lesson.title} — Robotics 1O1`,
      description,
    },
  };
}

export default async function LessonPage({ params }: PageProps<"/lessons/[slug]">) {
  const { slug } = await params;
  const entry = getLesson(slug);
  if (!entry) notFound();

  const { lesson, module, index, prev, next } = entry;
  const sibling = (e: typeof prev) =>
    e ? { slug: e.lesson.slug, code: e.lesson.code, title: e.lesson.title } : null;
  const onPaths = pathwaysForLesson(lesson.slug);
  const check = getCheck(lesson.slug);
  const prereqParts = module.prereqs
    .map((key) => modules.find((m) => m.key === key))
    .filter((m) => m !== undefined)
    .map((m) => ({
      id: m.id,
      title: m.title,
      lessons: m.lessons.map((l) => l.slug),
    }))
    .sort((a, b) => a.id.localeCompare(b.id));
  // Symbols in the lesson's own text, and the full key for its derivation.
  const proseKey = explainText(
    plain([lesson.summary, ...lesson.body, ...lesson.keyIdeas, lesson.practice].join(" ")),
  ).map(({ tex, say, means }) => ({ tex, say, means }));
  const workedKey = lesson.worked
    ? explainWorked(lesson.slug, lesson.worked)
    : { own: [], notation: [] };

  return (
    <div className="mx-auto max-w-5xl px-5 sm:px-8">
      <LessonLd
        title={lesson.title}
        description={plain(lesson.summary)}
        slug={lesson.slug}
        minutes={lesson.minutes}
        position={index + 1}
        section={levels.find((l) => l.id === module.level)?.title ?? ""}
      />
      <SiteHeader>
        <p className="t-data hidden text-xs text-muted md:block">
          {String(index + 1).padStart(2, "0")}
          <span className="text-hair"> / </span>
          {totalLessons}
        </p>
      </SiteHeader>

      <div className="grid gap-12 py-12 lg:grid-cols-[15rem_1fr] lg:gap-16 lg:py-16">
        <aside className="lg:sticky lg:top-10 lg:self-start">
          <ModuleNav
            moduleId={module.id}
            moduleTitle={module.title}
            lessons={module.lessons.map((l) => ({
              slug: l.slug,
              code: l.code,
              title: l.title,
            }))}
            current={lesson.slug}
          />

          {onPaths.length > 0 && (
            <div className="mt-8 border-t border-hair pt-5">
              <p className="t-legend text-muted">On the pathways</p>
              <ul className="mt-3">
                {onPaths.map((path) => (
                  <li key={path.slug}>
                    <Link
                      href={`/paths/${path.slug}`}
                      className="group flex items-baseline gap-2 py-1.5 text-sm text-muted transition-colors hover:text-signal-deep"
                    >
                      {path.title}
                      <span
                        aria-hidden
                        className="t-data ml-auto text-xs text-hair group-hover:text-signal-deep"
                      >
                        →
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>

        <main className="min-w-0">
          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3">
            <p className="t-legend text-signal-deep">
              {lesson.code}
              <span className="text-hair"> · </span>
              <span
                className="text-muted"
                title="Reading time for this page, then the time to also do the practice task and follow up at the sources"
              >
                {readingMinutes(lesson)} min read · {lesson.minutes} min study
              </span>
              <span className="text-hair"> · </span>
              <span className="text-muted">
                {levels.find((l) => l.id === module.level)?.title}
              </span>
            </p>
            <SaveToggle slug={lesson.slug} />
          </div>
          <h1 className="t-display mt-4 text-[2.15rem] sm:text-[2.75rem]">
            {lesson.title}
          </h1>
          <p className="mt-5 max-w-xl border-l-2 border-signal pl-4 text-[1.05rem] leading-relaxed text-muted">
            <Prose text={lesson.summary} />
          </p>
          <PrereqNotice parts={prereqParts} />
          <SymbolKey
            title="Symbols in this lesson"
            notation={proseKey}
            className="mt-6 max-w-xl border border-hair"
          />

          <div className="mt-10 max-w-xl space-y-6 text-[1.0125rem] leading-[1.75]">
            {lesson.body.map((paragraph, i) => (
              <p key={i}>
                <Prose text={paragraph} />
              </p>
            ))}
          </div>

          {lesson.figure && <Figure id={lesson.figure} />}

          {lesson.worked && (
            <section className="mt-12 max-w-xl border border-ink">
              <div className="border-b border-hair bg-panel px-5 py-4">
                <h2 className="t-legend text-signal-deep">Worked through</h2>
                <p className="t-display mt-2 text-[1.35rem]">
                  {lesson.worked.title}
                </p>
                <p className="mt-2 text-[0.9rem] leading-relaxed text-muted">
                  <MathText text={lesson.worked.goal} />
                </p>
              </div>

              <SymbolKey
                title="How to read the symbols"
                own={workedKey.own}
                notation={workedKey.notation}
                className="border-b border-hair"
              />

              <ol className="px-5 py-2">
                {lesson.worked.steps.map((step, i) => (
                  <li key={i} className="border-b border-hair py-4 last:border-b-0">
                    {step.note && (
                      <p className="text-[0.925rem] leading-relaxed text-muted">
                        <MathText text={step.note} />
                      </p>
                    )}
                    {step.math && (
                      <div className="mt-2 text-ink">
                        <Tex tex={step.math} display />
                      </div>
                    )}
                  </li>
                ))}
              </ol>

              {lesson.worked.result && (
                <p className="border-t border-ink bg-panel px-5 py-4 text-[0.925rem] leading-relaxed">
                  <MathText text={lesson.worked.result} />
                </p>
              )}
            </section>
          )}

          <section className="mt-12 max-w-xl">
            <h2 className="t-legend text-muted">Key ideas</h2>
            <ul className="mt-4">
              {lesson.keyIdeas.map((idea, i) => (
                <li
                  key={i}
                  className="flex gap-4 border-b border-hair py-3 last:border-b-0"
                >
                  <span className="t-data mt-[3px] shrink-0 text-xs text-hair">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-[0.975rem] leading-relaxed"><Prose text={idea} /></span>
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-10 max-w-xl border border-hair bg-panel p-5">
            <h2 className="t-legend text-muted">Try it</h2>
            <p className="mt-3 text-[0.975rem] leading-relaxed"><Prose text={lesson.practice} /></p>
          </section>

          {check && (
            <LessonCheck key={`check-${lesson.slug}`} slug={lesson.slug} questions={check} />
          )}

          <LessonNotes key={`notes-${lesson.slug}`} slug={lesson.slug} />

          <section className="mt-12 max-w-xl">
            <h2 className="t-legend text-muted">Go deeper at the source</h2>
            <ul className="mt-4">
              {lesson.sources.map((source) => (
                <li key={source.url}>
                  <a
                    href={source.url}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-baseline gap-4 border-b border-hair py-3 transition-colors hover:bg-panel"
                  >
                    <span className="t-legend shrink-0 text-hair">
                      {source.kind}
                    </span>
                    <span className="text-[0.95rem] leading-snug group-hover:text-signal-deep">
                      {source.label}
                    </span>
                    <span
                      aria-hidden
                      className="t-data ml-auto shrink-0 text-xs text-hair group-hover:text-signal-deep"
                    >
                      ↗
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </section>

          <LessonControls
            slug={lesson.slug}
            prev={sibling(prev)}
            next={sibling(next)}
            hasCheck={Boolean(check)}
          />
        </main>
      </div>

      <Footer stats={stats} />
    </div>
  );
}
