import type { Module } from "@/lib/types";
import { ref } from "./refs";

export const tamp: Module = {
  key: "tamp",
  title: "Task and motion planning",
  job: "Deciding what to do, not just how to move",
  level: "advanced",
  prereqs: ["planning", "manipulation"],
  lessons: [
    {
      slug: "symbolic-planning",
      title: "Symbolic planning and PDDL",
      minutes: 18,
      summary:
        "Reasoning about what to do at the level of actions and their effects.",
      body: [
        "Motion planning answers how to move between two configurations. It cannot answer that you must move the box off the shelf before you can reach the cup behind it. That is [[symbolic planning]]: a state is a set of logical facts, actions have [[precondition|preconditions]] and effects, and a planner searches for a sequence transforming the initial facts into the goal. [[PDDL]] is the standard language for writing these domains down.",
        "Classical planners search this space efficiently using automatically derived heuristics, most of which come from solving a relaxed version of the problem where actions never undo anything. The limitation is the abstraction itself: a symbolic planner believes that if the preconditions of “pick up the cup” hold then the robot can pick up the cup. Whether the arm can actually reach that pose without collision is a geometric question the symbolic layer knows nothing about, and that gap is the entire subject of this part.",
      ],
      keyIdeas: [
        "States are sets of facts; actions have preconditions and effects.",
        "[[PDDL]] is the standard domain language, with well-developed solvers.",
        "Heuristics typically come from a relaxation that ignores delete effects.",
        "The symbolic layer cannot see geometry — that is where plans fail.",
      ],
      practice:
        "Write preconditions and effects for “place object on table” and find the geometric assumption hiding in them.",
      sources: [ref.tampSurvey, ref.lavalle],
    },
    {
      slug: "tamp-integration",
      title: "Integrating task and motion",
      minutes: 20,
      summary:
        "The hard part: symbolic choices and geometric feasibility determine each other.",
      body: [
        "The two layers are entangled. Which object to grasp first is a symbolic decision, but whether that grasp is reachable is geometric, and the grasp you choose changes what is reachable afterwards — pick a mug by the handle and you may be unable to place it as required without regrasping. Planning them separately means the symbolic planner produces sequences that are geometrically impossible, and discovers this only on execution.",
        "The standard architectures interleave. Some sample continuous parameters — grasp poses, placement locations — and test symbolic feasibility against them; others plan symbolically and call a motion planner to check each step, feeding failures back as new constraints that rule out that branch. Either way the expensive operation is the geometric check, so the engineering effort goes into calling it as rarely as possible and reusing its answers. Recent work uses language models to propose plausible high-level sequences, which is a heuristic for the symbolic search and does not remove the need for geometric verification.",
      ],
      keyIdeas: [
        "Symbolic choices constrain geometric feasibility and vice versa.",
        "Planning the layers separately produces impossible plans found only at execution.",
        "Interleave: sample continuous parameters, or check steps and feed failures back.",
        "[[Collision checking]] dominates cost; cache and reuse aggressively.",
      ],
      practice:
        "Find a task where the first grasp choice makes the final placement impossible.",
      sources: [ref.tampSurvey, ref.mitManip, ref.lavalle],
    },
    {
      slug: "long-horizon",
      title: "Long-horizon tasks and hierarchy",
      minutes: 16,
      summary:
        "Why twenty-step tasks are not twenty times harder than one-step tasks.",
      body: [
        "Difficulty compounds rather than adds. A policy with 95% per-step reliability succeeds at a twenty-step task 36% of the time, and that arithmetic — not any individual capability — is why long-horizon manipulation remains hard. It also explains why per-step benchmark numbers mislead: improving 95% to 97% moves the twenty-step success rate from 36% to 54%, a far larger change than the headline suggests.",
        "Hierarchy is the standard response. A high-level policy chooses subgoals while low-level skills execute them, so the high level makes far fewer decisions and each low-level skill runs over a horizon short enough to stay reliable. The crucial addition is a termination and verification condition per skill: the system must be able to tell that a subgoal was actually achieved before proceeding. Without it, hierarchy just relocates the compounding problem into the subgoal sequence, where it is harder to see.",
      ],
      keyIdeas: [
        "Reliability compounds: 0.95²⁰ ≈ 0.36. Long horizons punish small per-step errors.",
        "Small per-step gains produce large long-horizon gains.",
        "Hierarchy shortens each decision horizon and reduces the decision count.",
        "Every skill needs a verifiable termination condition or hierarchy buys nothing.",
      ],
      practice:
        "Compute the success rate of a 30-step task at 98% per-step reliability.",
      worked: {
        title: "Why long tasks fail even with a good policy",
        goal: "See how per-step reliability compounds across a sequence.",
        steps: [
          { note: "Every step must succeed, and if failures are independent the probabilities multiply." },
          { math: String.raw`P(\text{task}) = p^n` },
          { note: "A policy right 95 times in 100 sounds strong. Run it twenty times in a row." },
          { math: String.raw`0.95^{20} = 0.358` },
          { note: "Barely better than one attempt in three. Now improve the single step by two points." },
          { math: String.raw`0.97^{20} = 0.544` },
          { note: "Two points per step became eighteen points on the task. Push the step to 99%." },
          { math: String.raw`0.99^{20} = 0.818` },
        ],
        result: String.raw`Per-step numbers hide long-horizon behaviour badly. It also explains hierarchy: split the task into four verified subgoals of five steps and each runs at $0.95^5 = 0.77$, retryable on its own instead of restarting everything.`,
        symbols: [
          { tex: String.raw`P(\text{task})`, say: "P of task", means: "The chance the whole task succeeds, from 0 (never) to 1 (always)." },
          { tex: "p", say: "p", means: "The chance one step succeeds. 0.95 means 95 times in 100." },
          { tex: "n", say: "n", means: "The number of steps in a row." },
        ],
      },
      sources: [ref.tampSurvey, ref.vlaSurvey, ref.robotLearningTutorial],
    },
    {
      slug: "replanning",
      title: "Execution monitoring and replanning",
      minutes: 16,
      summary:
        "Plans are hypotheses about a world that does not cooperate.",
      body: [
        "A plan is generated against a model of the world, and the world diverges immediately: the object was not quite where perception said, the grasp slipped, a human moved something. Open-loop execution of a long plan is therefore close to guaranteed failure, and the system needs [[execution monitoring]] — explicit checks that each action achieved its intended effect, run against fresh observations rather than assumed.",
        "When a check fails, the response should be proportionate. Retrying the same action is right for a stochastic slip and wrong for a systematic misperception, where it produces the identical failure indefinitely. Repairing the plan locally is cheaper than replanning from scratch and usually sufficient. Full replanning is correct when the world state has genuinely diverged from what the plan assumed. Knowing which situation you are in requires the monitor to report why the check failed, not merely that it did.",
      ],
      keyIdeas: [
        "Verify each action's effect against fresh observations, not assumptions.",
        "Blind retry fixes stochastic failures and loops forever on systematic ones.",
        "Prefer local plan repair; full replanning is for genuine state divergence.",
        "A monitor that reports only pass/fail cannot drive the right recovery.",
      ],
      practice:
        "For a pick-and-place, list the checks that confirm each step actually succeeded.",
      sources: [ref.tampSurvey, ref.mitManip, ref.robotLearningTutorial],
    },
  ],
};
