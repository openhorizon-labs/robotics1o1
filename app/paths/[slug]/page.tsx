import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer } from "@/components/footer";
import { PathMap, type MapStage } from "@/components/path-map";
import { Search } from "@/components/search";
import { PathLd } from "@/components/structured-data";
import { Wordmark } from "@/components/wordmark";
import { allLessons, stats } from "@/lib/course";
import { getPathway, pathCounts, pathways, stepKey } from "@/lib/paths";

export function generateStaticParams() {
  return pathways.map((path) => ({ slug: path.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/paths/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const path = getPathway(slug);
  if (!path) return { title: "Pathway not found — Robotics 1O1" };
  const url = `/paths/${slug}`;

  return {
    title: `${path.title} — a robotics pathway`,
    description: path.blurb,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title: `${path.title} — Robotics 1O1`,
      description: path.job,
      section: "Pathways",
    },
    twitter: {
      card: "summary_large_image",
      title: `${path.title} — Robotics 1O1`,
      description: path.job,
    },
  };
}

const lessonBySlug = new Map(
  allLessons.map(({ lesson }) => [
    lesson.slug,
    {
      slug: lesson.slug,
      code: lesson.code,
      title: lesson.title,
      minutes: lesson.minutes,
    },
  ]),
);

export default async function PathPage({ params }: PageProps<"/paths/[slug]">) {
  const { slug } = await params;
  const path = getPathway(slug);
  if (!path) notFound();

  const counts = pathCounts(path);

  // Resolve lesson slugs to display data on the server, so the client gets
  // exactly what it renders and nothing else — same rule as the course index.
  const stages: MapStage[] = path.stages.map((stage) => ({
    id: stage.id,
    title: stage.title,
    goal: stage.goal,
    steps: stage.steps.map((step) => ({
      key: stepKey(path.slug, step.id),
      code: step.code,
      title: step.title,
      detail: step.detail,
      kind: step.kind,
      lessons: (step.lessons ?? []).map((s) => lessonBySlug.get(s)!),
      sources: step.sources ?? [],
    })),
  }));

  const at = pathways.findIndex((p) => p.slug === path.slug);
  const next = pathways[(at + 1) % pathways.length];

  return (
    <div className="mx-auto max-w-5xl px-5 sm:px-8">
      <PathLd
        title={path.title}
        description={path.blurb}
        slug={path.slug}
        minutes={counts.minutes}
      />
      <header className="flex items-center justify-between border-b border-hair py-4">
        <Link
          href="/paths"
          className="flex items-baseline gap-3 transition-colors hover:text-signal-deep"
        >
          <span className="t-data text-xs text-muted">←</span>
          <Wordmark className="text-base" />
          <span className="t-legend hidden text-muted sm:inline">Pathways</span>
        </Link>
        <Search />
      </header>

      <section className="border-b border-hair py-12 lg:py-16">
        <p className="t-legend text-signal-deep">
          Pathway
          <span className="text-hair"> · </span>
          <span className="text-muted">
            {path.stages.length} stages · {counts.steps} steps ·{" "}
            {counts.builds} builds
          </span>
        </p>
        <h1 className="t-display mt-4 text-[2.15rem] sm:text-[2.75rem]">
          {path.title}
        </h1>
        <p className="mt-3 text-[1.05rem] text-muted">{path.job}.</p>
        <p className="mt-6 max-w-xl border-l-2 border-signal pl-4 text-[0.975rem] leading-relaxed text-muted">
          {path.blurb}
        </p>
      </section>

      <main className="py-12">
        <PathMap stages={stages} minutes={counts.minutes} />

        <div className="mt-16 flex flex-wrap items-baseline justify-between gap-4 border-t-2 border-ink pt-6">
          <Link
            href="/paths"
            className="t-legend border border-hair px-3 py-2 text-muted transition-colors hover:border-ink hover:text-ink"
          >
            ← All pathways
          </Link>
          <Link
            href={`/paths/${next.slug}`}
            className="group flex items-baseline gap-3 transition-colors hover:text-signal-deep"
          >
            <span className="t-legend text-muted group-hover:text-signal-deep">
              Next route
            </span>
            <span className="text-[0.95rem] font-medium">{next.title}</span>
            <span aria-hidden className="t-data text-xs text-hair group-hover:text-signal-deep">
              →
            </span>
          </Link>
        </div>
      </main>

      <Footer stats={stats} />
    </div>
  );
}
