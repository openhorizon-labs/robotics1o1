import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LessonControls } from "@/components/lesson-controls";
import { ModuleNav } from "@/components/module-nav";
import { Figure } from "@/components/figures";
import { Prose, plain } from "@/components/prose";
import { Footer } from "@/components/footer";
import { Search } from "@/components/search";
import { LessonLd } from "@/components/structured-data";
import { Wordmark } from "@/components/wordmark";
import { allLessons, getLesson, levels, stats, totalLessons } from "@/lib/course";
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
      <header className="flex items-center justify-between border-b border-hair py-4">
        <Link
          href="/"
          className="flex items-baseline gap-3 transition-colors hover:text-signal-deep"
        >
          <span className="t-data text-xs text-muted">←</span>
          <Wordmark className="text-base" />
        </Link>
        <div className="flex items-center gap-4">
          <Search />
          <p className="t-data text-xs text-muted">
            {String(index + 1).padStart(2, "0")}
            <span className="text-hair"> / </span>
            {totalLessons}
          </p>
        </div>
      </header>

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
          <p className="t-legend text-signal-deep">
            {lesson.code} · {lesson.minutes} min
            <span className="text-hair"> · </span>
            <span className="text-muted">
              {levels.find((l) => l.id === module.level)?.title}
            </span>
          </p>
          <h1 className="t-display mt-4 text-[2.15rem] sm:text-[2.75rem]">
            {lesson.title}
          </h1>
          <p className="mt-5 max-w-xl border-l-2 border-signal pl-4 text-[1.05rem] leading-relaxed text-muted">
            <Prose text={lesson.summary} />
          </p>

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
                  {lesson.worked.goal}
                </p>
              </div>

              <ol className="px-5 py-2">
                {lesson.worked.steps.map((step, i) => (
                  <li key={i} className="border-b border-hair py-4 last:border-b-0">
                    {step.note && (
                      <p className="text-[0.925rem] leading-relaxed text-muted">
                        {step.note}
                      </p>
                    )}
                    {step.math && (
                      <pre className="t-data mt-2 overflow-x-auto text-[0.95rem] leading-[1.7] whitespace-pre text-ink">
                        {step.math}
                      </pre>
                    )}
                  </li>
                ))}
              </ol>

              {lesson.worked.result && (
                <p className="border-t border-ink bg-panel px-5 py-4 text-[0.925rem] leading-relaxed">
                  {lesson.worked.result}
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
          />
        </main>
      </div>

      <Footer stats={stats} />
    </div>
  );
}
