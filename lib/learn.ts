import { getCheck } from "@/lib/checks";
import { levels, modules } from "@/lib/course";
import { pathOutlines, type PathOutline } from "@/lib/paths";
import type { Level } from "@/lib/types";

/**
 * The serialisable outline the learner pages render against. The learner's
 * record only holds slugs and keys; everything readable comes from here, and
 * anything in the record that is not in here is ignored.
 */
export type LearnLesson = {
  slug: string;
  code: string;
  title: string;
  minutes: number;
  hasCheck: boolean;
};

export type LearnModule = {
  id: string;
  title: string;
  level: Level;
  lessons: LearnLesson[];
};

export type LearnOutline = {
  modules: LearnModule[];
  levels: { id: Level; title: string }[];
  paths: PathOutline[];
};

export function learnOutline(): LearnOutline {
  return {
    modules: modules.map((m) => ({
      id: m.id,
      title: m.title,
      level: m.level,
      lessons: m.lessons.map((l) => ({
        slug: l.slug,
        code: l.code,
        title: l.title,
        minutes: l.minutes,
        hasCheck: getCheck(l.slug) !== null,
      })),
    })),
    levels: levels.map(({ id, title }) => ({ id, title })),
    paths: pathOutlines(),
  };
}
