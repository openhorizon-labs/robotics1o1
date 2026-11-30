import { actuatorBuilding } from "@/content/paths/actuator-building";
import { armBuilding } from "@/content/paths/arm-building";
import { mobileRobot } from "@/content/paths/mobile-robot";
import { perception3d } from "@/content/paths/perception";
import { controlEngineering } from "@/content/paths/control";
import { leggedLocomotion } from "@/content/paths/legged-locomotion";
import { manipulationPath } from "@/content/paths/manipulation";
import { robotLearningPath } from "@/content/paths/robot-learning";
import { physicalAi } from "@/content/paths/physical-ai";
import { deploySafely } from "@/content/paths/deploy-safely";
import { allLessons } from "@/lib/course";
import { assertExplained } from "@/lib/notation";
import type { NumberedPathway, Pathway } from "@/lib/types";

/**
 * Listing order: build-something routes first, since "which one do I start"
 * is answered best by the most concrete option, then capability tracks,
 * then the frontier, then shipping.
 */
const source: Pathway[] = [
  actuatorBuilding,
  armBuilding,
  mobileRobot,
  perception3d,
  controlEngineering,
  leggedLocomotion,
  manipulationPath,
  robotLearningPath,
  physicalAi,
  deploySafely,
];

const lessonBySlug = new Map(
  allLessons.map((entry) => [entry.lesson.slug, entry]),
);

/**
 * Pathway integrity, checked at module load like the curriculum's own
 * validation: a route that points at a missing lesson should fail the build,
 * not 404 for a reader halfway through.
 */
function validate(list: Pathway[]) {
  const seenSlugs = new Set<string>();

  for (const path of list) {
    if (seenSlugs.has(path.slug)) {
      throw new Error(`Duplicate pathway slug: ${path.slug}`);
    }
    seenSlugs.add(path.slug);

    if (!path.stages.length) {
      throw new Error(`Pathway "${path.slug}" has no stages`);
    }
    assertExplained(`Pathway "${path.slug}"`, JSON.stringify(path));

    const seenSteps = new Set<string>();
    for (const stage of path.stages) {
      if (!stage.steps.length) {
        throw new Error(
          `Pathway "${path.slug}" stage "${stage.title}" has no steps`,
        );
      }

      for (const step of stage.steps) {
        if (seenSteps.has(step.id)) {
          throw new Error(
            `Pathway "${path.slug}" repeats step id "${step.id}"`,
          );
        }
        seenSteps.add(step.id);

        for (const slug of step.lessons ?? []) {
          if (!lessonBySlug.has(slug)) {
            throw new Error(
              `Pathway "${path.slug}" step "${step.id}" links unknown lesson "${slug}"`,
            );
          }
        }

        if (step.kind === "learn" && !step.lessons?.length) {
          throw new Error(
            `Pathway "${path.slug}" step "${step.id}" is a learn step with no lessons`,
          );
        }
      }
    }
  }
}

validate(source);

const pad = (n: number) => String(n).padStart(2, "0");

export const pathways: NumberedPathway[] = source.map((path) => ({
  ...path,
  stages: path.stages.map((stage, i) => ({
    ...stage,
    id: pad(i + 1),
    steps: stage.steps.map((step, j) => ({
      ...step,
      code: `${pad(i + 1)}.${j + 1}`,
    })),
  })),
}));

export function getPathway(slug: string) {
  return pathways.find((p) => p.slug === slug) ?? null;
}

/**
 * Progress for a build step is stored under this key, in the same list as
 * completed lesson slugs. Lesson slugs never contain a slash, so the two
 * kinds of entry cannot collide.
 */
export function stepKey(pathSlug: string, stepId: string) {
  return `path/${pathSlug}/${stepId}`;
}

const steps = (path: Pathway) => path.stages.flatMap((s) => s.steps);

/** Unique lesson slugs a pathway routes through, in first-visit order. */
export function pathLessons(path: Pathway) {
  return [...new Set(steps(path).flatMap((s) => s.lessons ?? []))];
}

/** Reading time of the lessons on the route. Bench time is the reader's own. */
export function pathMinutes(path: Pathway) {
  return pathLessons(path).reduce(
    (sum, slug) => sum + (lessonBySlug.get(slug)?.lesson.minutes ?? 0),
    0,
  );
}

export function pathCounts(path: Pathway) {
  const all = steps(path);
  return {
    steps: all.length,
    builds: all.filter((s) => s.kind === "build").length,
    lessons: pathLessons(path).length,
    minutes: pathMinutes(path),
  };
}

/** Pathways that route through a lesson, for the lesson page's sidebar. */
export function pathwaysForLesson(slug: string) {
  return pathways
    .filter((p) => steps(p).some((s) => s.lessons?.includes(slug)))
    .map((p) => ({ slug: p.slug, title: p.title }));
}

/**
 * The serializable shape progress computation needs on the client: one entry
 * per step — its storage key and its lesson slugs. A step with lessons is
 * done when they all are; a step without is done when its key is stored.
 */
export type OutlineStep = { key: string; lessons: string[] };

export type PathOutline = {
  slug: string;
  title: string;
  job: string;
  stages: number;
  steps: OutlineStep[];
  builds: number;
  lessons: number;
  minutes: number;
};

export function pathOutlines(): PathOutline[] {
  return pathways.map((path) => {
    const { builds, lessons, minutes } = pathCounts(path);
    return {
      slug: path.slug,
      title: path.title,
      job: path.job,
      stages: path.stages.length,
      steps: steps(path).map((s) => ({
        key: stepKey(path.slug, s.id),
        lessons: s.lessons ?? [],
      })),
      builds,
      lessons,
      minutes,
    };
  });
}
