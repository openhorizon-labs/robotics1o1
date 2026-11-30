import { mathBackground } from "@/content/checks/00-math";
import { frames } from "@/content/checks/01-frames";
import { kinematics } from "@/content/checks/02-kinematics";
import { dynamics } from "@/content/checks/03-dynamics";
import { mechatronics } from "@/content/checks/04-mechatronics";
import { actuation } from "@/content/checks/05-actuation";
import { perception } from "@/content/checks/06-perception";
import { multiViewGeometry } from "@/content/checks/07-multi-view-geometry";
import { estimation } from "@/content/checks/08-estimation";
import { planning } from "@/content/checks/09-planning";
import { optimalControl } from "@/content/checks/10-optimal-control";
import { nonlinearControl } from "@/content/checks/11-nonlinear-control";
import { manipulation } from "@/content/checks/12-manipulation";
import { hybridSystems } from "@/content/checks/13-hybrid-systems";
import { locomotion } from "@/content/checks/14-locomotion";
import { tamp } from "@/content/checks/15-tamp";
import { multiRobot } from "@/content/checks/16-multi-robot";
import { robotLearning } from "@/content/checks/17-robot-learning";
import { imitation } from "@/content/checks/18-imitation";
import { vla } from "@/content/checks/19-vla";
import { worldModels } from "@/content/checks/20-world-models";
import { humanoids } from "@/content/checks/21-humanoids";
import { hri } from "@/content/checks/22-hri";
import { formalMethods } from "@/content/checks/23-formal-methods";
import { domains } from "@/content/checks/24-domains";
import { deployment } from "@/content/checks/25-deployment";
import { researchPractice } from "@/content/checks/26-research-practice";
import { allLessons } from "@/lib/course";
import { assertExplained } from "@/lib/notation";
import type { CheckQuestion, ModuleChecks } from "@/lib/types";

/**
 * Knowledge checks, one file per module, merged into one lookup by lesson
 * slug. Kept apart from the lesson files so the question bank can be revised
 * without touching lesson prose.
 */
const source: ModuleChecks[] = [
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

/** Every lesson must have a check, so a gap fails the build. */
const REQUIRE_EVERY_LESSON = true;
const PER_LESSON = 3;

const lessonSlugs = new Set(allLessons.map(({ lesson }) => lesson.slug));

function validate(list: ModuleChecks[]) {
  const seen = new Set<string>();

  for (const checks of list) {
    for (const [slug, questions] of Object.entries(checks)) {
      if (!lessonSlugs.has(slug)) {
        throw new Error(`Check written for unknown lesson "${slug}"`);
      }
      if (seen.has(slug)) {
        throw new Error(`Lesson "${slug}" has two checks`);
      }
      seen.add(slug);

      if (questions.length !== PER_LESSON) {
        throw new Error(
          `Lesson "${slug}" has ${questions.length} check questions, expected ${PER_LESSON}`,
        );
      }

      questions.forEach((q, i) => {
        const where = `Check ${slug} #${i + 1}`;
        if (!q.prompt.trim() || !q.why.trim()) {
          throw new Error(`${where} is missing its prompt or explanation`);
        }
        if (q.options.length < 3 || q.options.length > 4) {
          throw new Error(`${where} has ${q.options.length} options, expected 3 or 4`);
        }
        if (!Number.isInteger(q.answer) || q.answer < 0 || q.answer >= q.options.length) {
          throw new Error(`${where} points at option ${q.answer}, which does not exist`);
        }
        if (new Set(q.options.map((o) => o.trim().toLowerCase())).size !== q.options.length) {
          throw new Error(`${where} repeats an option`);
        }
        const text = [q.prompt, q.why, ...q.options].join(" ");
        assertExplained(where, text);
        if (/\[\[|\]\]|<\/?[a-z]/i.test(text)) {
          throw new Error(`${where} contains markup; checks are plain text`);
        }
      });
    }
  }

  if (REQUIRE_EVERY_LESSON) {
    const missing = [...lessonSlugs].filter((slug) => !seen.has(slug));
    if (missing.length) {
      throw new Error(`Lessons without a check: ${missing.join(", ")}`);
    }
  }
}

validate(source);

const bySlug = new Map<string, CheckQuestion[]>(
  source.flatMap((checks) => Object.entries(checks)),
);

export function getCheck(slug: string): CheckQuestion[] | null {
  return bySlug.get(slug) ?? null;
}

export const checkedLessons = bySlug.size;
