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

/** One line of a derivation: a plain-English note, an expression, or both. */
export type WorkedStep = { note?: string; math?: string };

export type Worked = {
  title: string;
  /** What the reader should be able to do once they have followed it. */
  goal: string;
  steps: WorkedStep[];
  result?: string;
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

/** Display numbering is derived from position, never stored. */
export type NumberedLesson = Lesson & { code: string };
export type NumberedModule = Omit<Module, "lessons"> & {
  id: string;
  lessons: NumberedLesson[];
};
