import type { Metadata } from "next";
import Link from "next/link";
import { PathCards } from "@/components/path-cards";
import { Footer } from "@/components/footer";
import { Search } from "@/components/search";
import { PathListLd } from "@/components/structured-data";
import { Wordmark } from "@/components/wordmark";
import { stats } from "@/lib/course";
import { pathOutlines, pathways } from "@/lib/paths";

const description =
  "Guided routes through robotics and physical AI, each aimed at one concrete capability: build an actuator, build a robot arm, make robots walk, run a VLA on real hardware. Every pathway is drawn through the same free curriculum, with hands-on build milestones along the way.";

export const metadata: Metadata = {
  title: "Pathways — pick the thing you want to build",
  description,
  alternates: { canonical: "/paths" },
  openGraph: {
    type: "website",
    url: "/paths",
    title: "Pathways — Robotics 1O1",
    description,
  },
  twitter: {
    card: "summary_large_image",
    title: "Pathways — Robotics 1O1",
    description,
  },
};

export default function PathsPage() {
  const outlines = pathOutlines();

  return (
    <div className="mx-auto max-w-5xl px-5 sm:px-8">
      <PathListLd
        paths={pathways.map((p) => ({ slug: p.slug, title: p.title }))}
      />
      <header className="flex items-center justify-between border-b border-hair py-4">
        <Link
          href="/"
          className="flex items-baseline gap-3 transition-colors hover:text-signal-deep"
        >
          <span className="t-data text-xs text-muted">←</span>
          <Wordmark className="text-base" />
        </Link>
        <Search />
      </header>

      <section className="border-b border-hair py-14 lg:py-16">
        <p className="t-legend text-muted">
          {outlines.length} pathways · one curriculum
        </p>
        <h1 className="t-display mt-5 max-w-2xl text-[2.4rem] sm:text-5xl">
          Pick the thing you want to <span className="text-signal">build</span>.
        </h1>
        <p className="mt-6 max-w-xl text-[0.975rem] leading-relaxed text-muted">
          The course reads front to back, but nobody learns robotics front to
          back. A pathway is a route drawn through the same lessons, aimed at
          one capability, with the bench work a reading list cannot give you.
          Pathways share lessons, so finishing one starts the next partly done.
        </p>
      </section>

      <main className="py-12">
        <PathCards outlines={outlines} />
        <p className="mt-10 max-w-xl text-sm leading-relaxed text-muted">
          Squares on a pathway are build steps — work you check off yourself,
          because only you know when the hardware works. Circles are lessons,
          and marking them here marks them on the{" "}
          <Link
            href="/"
            className="text-ink underline decoration-hair underline-offset-4 transition-colors hover:text-signal-deep"
          >
            course index
          </Link>{" "}
          too.
        </p>
      </main>

      <Footer stats={stats} />
    </div>
  );
}
