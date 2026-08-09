import { allLessons } from "@/lib/course";
import { glossary, key } from "@/lib/glossary";
import { mark, plain, split } from "@/lib/markup";
import { pathways } from "@/lib/paths";

export type LessonDoc = {
  slug: string;
  code: string;
  title: string;
  module: string;
  level: string;
  summary: string;
  /** Body, key ideas and practice, markers stripped, for full-text matching. */
  text: string;
};

export type TermDoc = {
  term: string;
  definition: string;
  /** The lesson that first teaches this term, so a term result is a real link. */
  slug?: string;
  code?: string;
  lesson?: string;
};

export type PathDoc = {
  slug: string;
  title: string;
  /** The capability line, shown under the title in results. */
  job: string;
  /** Blurb plus stage titles and goals, for full-text matching. */
  text: string;
};

export type SearchIndex = {
  lessons: LessonDoc[];
  terms: TermDoc[];
  paths: PathDoc[];
};

/** Built once at build time and served as a static JSON file. */
export function buildIndex(): SearchIndex {
  // Where each term is first introduced, so hitting a term in search takes you
  // somewhere rather than just showing a definition and stopping.
  const firstUse = new Map<string, { slug: string; code: string; lesson: string }>();

  for (const { lesson } of allLessons) {
    const raw = [
      lesson.summary,
      ...lesson.body,
      ...lesson.keyIdeas,
      lesson.practice,
    ].join(" ");

    for (const m of raw.matchAll(mark())) {
      const k = key(split(m[1])[0]);
      if (!firstUse.has(k)) {
        firstUse.set(k, {
          slug: lesson.slug,
          code: lesson.code,
          lesson: lesson.title,
        });
      }
    }
  }

  return {
    lessons: allLessons.map(({ lesson, module }) => ({
      slug: lesson.slug,
      code: lesson.code,
      title: lesson.title,
      module: module.title,
      level: module.level,
      summary: plain(lesson.summary),
      text: plain(
        [...lesson.body, ...lesson.keyIdeas, lesson.practice].join(" "),
      ),
    })),
    terms: Object.entries(glossary)
      .map(([k, definition]) => ({
        term: k.replace(/-/g, " "),
        definition,
        ...firstUse.get(k),
      }))
      .sort((a, b) => a.term.localeCompare(b.term)),
    paths: pathways.map((path) => ({
      slug: path.slug,
      title: path.title,
      job: path.job,
      text: [
        path.blurb,
        ...path.stages.flatMap((stage) => [
          stage.title,
          stage.goal,
          ...stage.steps.map((step) => `${step.title} ${step.detail}`),
        ]),
      ].join(" "),
    })),
  };
}
