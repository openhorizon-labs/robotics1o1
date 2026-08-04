import { mathBackground } from "@/content/00-math";
import { frames } from "@/content/01-frames";
import { kinematics } from "@/content/02-kinematics";
import { dynamics } from "@/content/03-dynamics";
import { mechatronics } from "@/content/04-mechatronics";
import { actuation } from "@/content/05-actuation";
import { perception } from "@/content/06-perception";
import { multiViewGeometry } from "@/content/07-multi-view-geometry";
import { estimation } from "@/content/08-estimation";
import { planning } from "@/content/09-planning";
import { optimalControl } from "@/content/10-optimal-control";
import { nonlinearControl } from "@/content/11-nonlinear-control";
import { manipulation } from "@/content/12-manipulation";
import { hybridSystems } from "@/content/13-hybrid-systems";
import { locomotion } from "@/content/14-locomotion";
import { tamp } from "@/content/15-tamp";
import { multiRobot } from "@/content/16-multi-robot";
import { robotLearning } from "@/content/17-robot-learning";
import { imitation } from "@/content/18-imitation";
import { vla } from "@/content/19-vla";
import { worldModels } from "@/content/20-world-models";
import { humanoids } from "@/content/21-humanoids";
import { hri } from "@/content/22-hri";
import { formalMethods } from "@/content/23-formal-methods";
import { domains } from "@/content/24-domains";
import { deployment } from "@/content/25-deployment";
import { researchPractice } from "@/content/26-research-practice";
import { figures } from "@/components/figures";
import { define, glossary } from "@/lib/glossary";
import {
  levels,
  type Level,
  type Module,
  type NumberedModule,
} from "@/lib/types";

export { levels };
export type { Level, NumberedModule };

export const course = {
  title: "Robotics 1O1",
  tagline: "Robotics and physical AI, explained simply",
  blurb:
    "A full path through robotics and physical AI, written in plain English. It starts with the maths you need and ends with AI models running on real robots. Every lesson is short, and every lesson links to the university course or paper it came from, so you can always go deeper.",
};

/**
 * Reading order. Display numbering is derived from this array, so parts can be
 * inserted or reordered without touching a single lesson.
 */
const source: Module[] = [
  mathBackground,
  frames,
  kinematics,
  dynamics,
  mechatronics,
  actuation,
  perception,
  multiViewGeometry,
  estimation,
  planning,
  optimalControl,
  nonlinearControl,
  manipulation,
  hybridSystems,
  locomotion,
  tamp,
  multiRobot,
  robotLearning,
  imitation,
  vla,
  worldModels,
  humanoids,
  hri,
  formalMethods,
  domains,
  deployment,
  researchPractice,
];

/**
 * Curriculum integrity, checked at module load so a bad edit fails the build
 * rather than rendering as a dangling reference or a duplicate route.
 */
function validate(list: Module[]) {
  const seenKeys = new Set<string>();
  const seenSlugs = new Set<string>();

  list.forEach((module, position) => {
    if (seenKeys.has(module.key)) {
      throw new Error(`Duplicate module key: ${module.key}`);
    }

    for (const prereq of module.prereqs) {
      const at = list.findIndex((m) => m.key === prereq);
      if (at === -1) {
        throw new Error(`Module "${module.key}" requires unknown "${prereq}"`);
      }
      if (at >= position) {
        throw new Error(
          `Module "${module.key}" requires "${prereq}", which does not come before it`,
        );
      }
    }
    seenKeys.add(module.key);

    for (const lesson of module.lessons) {
      if (seenSlugs.has(lesson.slug)) {
        throw new Error(`Duplicate lesson slug: ${lesson.slug}`);
      }
      seenSlugs.add(lesson.slug);

      if (!lesson.sources.length) {
        throw new Error(`Lesson "${lesson.slug}" has no sources`);
      }

      if (lesson.figure && !figures[lesson.figure]) {
        throw new Error(
          `Lesson "${lesson.slug}" references figure "${lesson.figure}", which does not exist`,
        );
      }

      // Every [[marked term]] must have a definition, or it would silently
      // render as ordinary text and teach the reader nothing.
      const text = [
        lesson.summary,
        lesson.practice,
        ...lesson.body,
        ...lesson.keyIdeas,
      ].join(" ");

      for (const m of text.matchAll(/\[\[([^\]]+)\]\]/g)) {
        const lookup = m[1].includes("|") ? m[1].split("|", 2)[0] : m[1];
        if (!define(lookup)) {
          throw new Error(
            `Lesson "${lesson.slug}" marks "${lookup}", which has no glossary entry`,
          );
        }
      }
    }
  });
}

validate(source);

const pad = (n: number) => String(n).padStart(2, "0");

export const modules: NumberedModule[] = source.map((module, i) => ({
  ...module,
  id: pad(i + 1),
  lessons: module.lessons.map((lesson, j) => ({
    ...lesson,
    code: `${pad(i + 1)}.${j + 1}`,
  })),
}));

/** Resolve a prereq key to the number a reader actually sees. */
export function prereqIds(keys: string[]) {
  return keys
    .map((key) => modules.find((m) => m.key === key)?.id)
    .filter((id): id is string => Boolean(id));
}

export const allLessons = modules.flatMap((m) =>
  m.lessons.map((lesson) => ({ lesson, module: m })),
);

export const totalLessons = allLessons.length;

export const totalMinutes = allLessons.reduce(
  (sum, { lesson }) => sum + lesson.minutes,
  0,
);

/**
 * Headline numbers for the footer. Computed here so pages can pass plain
 * numbers to the client instead of importing the whole glossary and content.
 */
export const stats = {
  parts: modules.length,
  lessons: totalLessons,
  minutes: totalMinutes,
  terms: Object.keys(glossary).length,
  sources: new Set(
    allLessons.flatMap(({ lesson }) => lesson.sources.map((s) => s.url)),
  ).size,
};

export type Stats = typeof stats;

export function getLesson(slug: string) {
  const index = allLessons.findIndex((entry) => entry.lesson.slug === slug);
  if (index === -1) return null;
  return {
    ...allLessons[index],
    index,
    prev: index > 0 ? allLessons[index - 1] : null,
    next: index < allLessons.length - 1 ? allLessons[index + 1] : null,
  };
}
