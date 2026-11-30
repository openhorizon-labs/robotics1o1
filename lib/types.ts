export type Level =
  | "prerequisites"
  | "foundations"
  | "core"
  | "advanced"
  | "frontier";

export const levels: { id: Level; title: string; blurb: string }[] = [
  {
    id: "prerequisites",
    title: "Prerequisites",
    blurb:
      "The maths the rest of the course uses. Skip what you know well. Do not skip what you only half-know, because most confusion later comes from one of these.",
  },
  {
    id: "foundations",
    title: "Foundations",
    blurb:
      "How to describe where a robot is and what it takes to move it. Start here even if you have built robots before. Most strange bugs later turn out to be mistakes from this section.",
  },
  {
    id: "core",
    title: "Core",
    blurb:
      "How to make one real robot work. Build the machine, control it, let it see, work out where things are, and plan a path.",
  },
  {
    id: "advanced",
    title: "Advanced",
    blurb:
      "Harder control, robots that touch and grip things, robots that walk, and the first real use of machine learning.",
  },
  {
    id: "frontier",
    title: "Physical AI",
    blurb:
      "Where robotics meets large AI models. Robots that learn from watching people, follow spoken instructions, and share one model across many different bodies.",
  },
];

export type Source = {
  label: string;
  url: string;
  kind: "course" | "book" | "paper" | "video" | "code" | "docs";
};

/**
 * One line of a derivation: a plain-English note, an expression, or both.
 * `math` is TeX, typeset on the server. Notes, goal and result may hold
 * inline maths between dollar signs: "at angle $\\theta_1$".
 */
export type WorkedStep = { note?: string; math?: string };

/** One row of a worked example's reading key: a letter it defines. */
export type SymbolRow = {
  /** TeX for the symbol, e.g. "L_1,\\ L_2". */
  tex: string;
  /** How to say it out loud. */
  say: string;
  /** What it stands for in this example. May hold inline $TeX$. */
  means: string;
};

export type Worked = {
  title: string;
  /** What the reader should be able to do once they have followed it. */
  goal: string;
  steps: WorkedStep[];
  result?: string;
  /**
   * Every letter the example uses, defined for someone new to the notation.
   * The build fails if the maths uses a letter this list leaves out.
   */
  symbols: SymbolRow[];
};

export type Lesson = {
  slug: string;
  title: string;
  minutes: number;
  summary: string;
  body: string[];
  keyIdeas: string[];
  practice: string;
  sources: Source[];
  /** Id from the figure registry, drawn between the body and key ideas. */
  figure?: string;
  /** A derivation worked line by line, for lessons that state a result. */
  worked?: Worked;
};

export type Module = {
  /** Stable identifier. Prereqs reference this, so parts can be reordered. */
  key: string;
  title: string;
  job: string;
  level: Level;
  /** Module keys that should be understood first. */
  prereqs: string[];
  lessons: Lesson[];
};

/**
 * One multiple-choice question in a lesson's knowledge check. Every question
 * must be answerable from that lesson's own text, so a reader who has read it
 * carefully can pass without leaving the page.
 */
export type CheckQuestion = {
  prompt: string;
  /** Three or four options, exactly one of them correct. Plain text, no markup. */
  options: string[];
  /** Index into `options` of the correct one. Display order is shuffled. */
  answer: number;
  /** Shown after answering: why the right option is right. */
  why: string;
};

/** Knowledge checks for one module, keyed by lesson slug. */
export type ModuleChecks = Record<string, CheckQuestion[]>;

/** Display numbering is derived from position, never stored. */
export type NumberedLesson = Lesson & { code: string };
export type NumberedModule = Omit<Module, "lessons"> & {
  id: string;
  lessons: NumberedLesson[];
};

/**
 * A pathway is a guided route to one concrete capability — build an actuator,
 * make a robot walk — drawn through the same lessons the curriculum holds,
 * plus the hands-on work a reading list cannot cover.
 */
export type PathStep = {
  /** Stable id, unique within its pathway. Build-step progress is stored
      against it, so renaming one resets that checkbox. */
  id: string;
  title: string;
  /** Why this step is on the route, not what it teaches — the lessons do that. */
  detail: string;
  /** Learn steps complete when their lessons do. Build steps are checked off
      by hand, because only the reader knows when the hardware works. */
  kind: "learn" | "build";
  /** Lesson slugs that carry this step. Required for learn steps. */
  lessons?: string[];
  /** External material, for work this site does not host. */
  sources?: Source[];
};

export type PathStage = {
  title: string;
  /** What the reader can do once the stage is behind them. */
  goal: string;
  steps: PathStep[];
};

export type Pathway = {
  slug: string;
  title: string;
  /** The capability, in a few words. Parallel to Module.job. */
  job: string;
  blurb: string;
  stages: PathStage[];
};

/** Pathways with display codes derived from position, like modules. */
export type NumberedPathStep = PathStep & { code: string };
export type NumberedPathStage = Omit<PathStage, "steps"> & {
  id: string;
  steps: NumberedPathStep[];
};
export type NumberedPathway = Omit<Pathway, "stages"> & {
  stages: NumberedPathStage[];
};
