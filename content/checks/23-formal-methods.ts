import type { ModuleChecks } from "@/lib/types";

export const formalMethods: ModuleChecks = {
  "temporal-logic": [
    {
      prompt: "Which of these requirements needs the 'until' operator of linear temporal logic?",
      options: [
        "Always avoid the wall",
        "Eventually reach the goal",
        "Never enter the cell until the door is closed",
        "In the next step after grasping, lift the object clear of the table",
      ],
      answer: 2,
      why: "LTL gives always, eventually, until and next. A condition that must hold up to the moment another becomes true is an 'until'.",
    },
    {
      prompt: "What does it mean to synthesise from a temporal-logic specification?",
      options: [
        "A planner makes a plan, and a reviewer reads the formula to judge whether it fits",
        "A planner generates a strategy that is guaranteed to satisfy the formula",
        "The formula is translated back into prose so people can review it",
        "Random trajectories are sampled until one happens to satisfy the formula",
      ],
      answer: 1,
      why: "Synthesis produces a strategy that satisfies the specification by construction. That is different in kind from making a plan and hoping.",
    },
    {
      prompt: "Why can signal temporal logic serve as an optimisation objective or a learning signal?",
      options: [
        "It gives a real-valued robustness margin, not just yes or no",
        "It returns a yes or no verdict that is faster to compute than LTL",
        "It replaces continuous signals with discrete states that are easier to search",
      ],
      answer: 0,
      why: "STL says how comfortably a specification is satisfied, as a number. That robustness value is usable as a cost function.",
    },
  ],
  reachability: [
    {
      prompt: "A controller passed ten thousand simulated runs with no collisions. Why is that not a safety guarantee?",
      options: [
        "Simulators cannot model collisions accurately enough to count",
        "Simulation only covers the cases you tried; it cannot rule out the ones you did not",
        "Ten thousand is too few; a million clean runs would be a guarantee",
      ],
      answer: 1,
      why: "Sampling shows only that no failure was observed. Reachability covers every state reachable under any allowed disturbance, so it can show collision is impossible.",
    },
    {
      prompt: "Why do practical reachability methods use shapes such as zonotopes and ellipsoids?",
      options: [
        "They give the exact reachable set, even for nonlinear systems",
        "They under-approximate the set, which makes the analysis run faster",
        "Exact sets are intractable, so they over-approximate cheaply",
        "They are required before adversarial disturbances can be modelled",
      ],
      answer: 2,
      why: "Exact sets are intractable for high-dimensional nonlinear systems. Over-approximating is conservative but safe, because it never misses a reachable state.",
    },
    {
      prompt: "Why is Hamilton-Jacobi reachability usually applied to a reduced-order model rather than the full robot?",
      options: [
        "It cannot handle adversarial disturbances",
        "It gives a safe set but no controller to maintain it",
        "It only works for linear systems",
        "Its cost grows badly with dimension",
      ],
      answer: 3,
      why: "Hamilton-Jacobi handles worst-case disturbances and gives both the safe set and its controller, but the cost scales badly with dimension.",
    },
  ],
  "runtime-assurance": [
    {
      prompt: "In a simplex architecture around a learned policy, which parts must be formally verified?",
      options: [
        "The high-performance learned controller",
        "The monitor and the simple backup controller",
        "All three: the learned controller, the monitor and the backup",
        "None of them, because switching makes verification unnecessary",
      ],
      answer: 1,
      why: "The guarantee rests only on the monitor and the backup, which are small enough to verify. The learned controller stays unverified.",
    },
    {
      prompt: "Where should the condition for switching to the backup controller come from?",
      options: [
        "The learned policy's training distribution",
        "A fixed timeout after the learned policy starts",
        "The backup controller's region of attraction",
      ],
      answer: 2,
      why: "The monitor must hand over while the backup can still recover, which is exactly what its region of attraction describes.",
    },
    {
      prompt: "In a runtime-assurance system, the safe backup is in control almost all the time and the learned controller rarely runs. What is wrong?",
      options: [
        "It switches too eagerly, so the capable controller hardly ever gets to run",
        "It switches too late, so the backup can no longer recover in time",
        "The backup controller has not been formally verified yet",
      ],
      answer: 0,
      why: "Switching too eagerly means the safe controller is always active. It is a tuning problem on a sound structure.",
    },
  ],
  "verified-learning": [
    {
      prompt: "What can neural network verification tools prove today?",
      options: [
        "That a policy behaves safely on any real kitchen image",
        "That foundation-model-sized policies are safe in closed loop",
        "That training has converged to the best possible weights",
        "Bounds on a network's outputs over a bounded set of inputs",
      ],
      answer: 3,
      why: "For a bounded input set, tools can bound the output, for example proving a small image perturbation cannot change a classification. This works for small-to-moderate networks.",
    },
    {
      prompt: "Why can't verification certify a kitchen manipulation policy for the real world?",
      options: [
        "Current tools only work on networks far larger than a kitchen policy",
        "Its input set, images of a kitchen, has no formal definition",
        "Verification only applies to classifiers, never to controllers in a loop",
      ],
      answer: 1,
      why: "Verification needs a formally specified input domain. The open world has none, which leaves an unavoidable gap.",
    },
    {
      prompt: "Given that gap, what is the field's practical answer for deploying learned policies safely?",
      options: [
        "Wait until verification scales to large models before deploying any",
        "Treat proofs about the network as the whole safety case",
        "Keep the learned part inside a verified envelope, with network proofs as supporting evidence",
      ],
      answer: 2,
      why: "The answer is architectural rather than analytical. Proofs about the network count as supporting evidence, not as the safety case.",
    },
  ],
};
