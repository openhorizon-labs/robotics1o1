import type { Module } from "@/lib/types";
import { ref } from "./refs";

export const formalMethods: Module = {
  key: "formal-methods",
  title: "Formal methods",
  job: "Guarantees you can actually check",
  level: "frontier",
  prereqs: ["nonlinear-control", "hri"],
  lessons: [
    {
      slug: "temporal-logic",
      title: "Specifying behaviour with temporal logic",
      minutes: 20,
      summary:
        "Writing down what the robot must always, never, and eventually do.",
      body: [
        "“Be safe” is not a specification. Temporal logic makes requirements precise over time: [[ltl|linear temporal logic]] gives you operators for always, eventually, until, and next, so “always avoid the wall,” “eventually reach the goal,” and “never enter the cell until the door is closed” become formal statements a tool can check rather than prose a reviewer must interpret.",
        "The payoff is twofold. A formal specification can be automatically verified against a model, and it can also be synthesized from — a planner can generate a strategy guaranteed to satisfy the formula, which is qualitatively different from generating a plan and hoping. [[stl|Signal temporal logic]] extends this to continuous signals with quantitative robustness: instead of a yes/no answer you get a real number saying how comfortably the specification is satisfied, which is differentiable enough to serve as an optimization objective or a learning signal.",
      ],
      keyIdeas: [
        "LTL provides always, eventually, until, next — precise requirements over time.",
        "Specifications can be verified automatically, and planners can synthesize from them.",
        "[[stl|Signal temporal logic]] handles continuous signals with a robustness margin.",
        "That robustness value is usable as a cost function, not just a verdict.",
      ],
      practice:
        "Write “always stay 30 cm from people and eventually deliver the package” in temporal-logic terms.",
      sources: [ref.formalSurvey, ref.lavalle],
    },
    {
      slug: "reachability",
      title: "Reachability analysis",
      minutes: 18,
      summary:
        "Computing every state the system could possibly enter, not just the likely ones.",
      body: [
        "Simulation samples trajectories and tells you what did happen in the cases you tried. Reachability computes the set of all states the system can reach under any allowed disturbance and any initial condition in a set, which supports a much stronger statement: not “we saw no collisions in ten thousand runs” but “collision is impossible from this set.” For safety-critical behaviour that difference is the whole argument.",
        "The catch is cost. Exact reachable sets are intractable for high-dimensional nonlinear systems, so practical methods over-approximate with tractable shapes — [[zonotope|zonotopes]], ellipsoids, polynomial sublevel sets — accepting conservatism to keep the computation feasible. [[Hamilton-Jacobi]] reachability handles adversarial disturbances properly and gives both the safe set and the controller that maintains it, at a cost that scales badly with dimension, which is why it is usually applied to a reduced-order model rather than the full robot.",
      ],
      keyIdeas: [
        "Reachability proves impossibility; simulation only reports absence of observed failure.",
        "Exact sets are intractable — over-approximate with tractable geometry.",
        "Conservatism is safe: an over-approximation never misses a reachable state.",
        "[[hamilton-jacobi|Hamilton-Jacobi]] handles worst-case disturbance but scales poorly with dimension.",
      ],
      practice:
        "Explain why passing ten thousand simulated trials is not a safety guarantee.",
      sources: [ref.formalSurvey, ref.mitUnder],
    },
    {
      slug: "runtime-assurance",
      title: "Runtime assurance",
      minutes: 18,
      summary:
        "Wrapping an unverifiable component in a verified one — the practical compromise.",
      body: [
        "You cannot formally verify a large learned policy. You can, however, verify a much simpler backup controller and a monitor that decides when to switch to it. This is [[runtime assurance]], sometimes called the [[simplex architecture]]: the complex, high-performance, unverified controller runs normally, while a verified decision module watches the state and hands control to a simple safe controller whenever the system approaches the boundary of the region that backup can recover from.",
        "The guarantee then rests only on the monitor and the backup, both small enough to verify — and the switching condition must be computed from the backup's [[region of attraction]], which is exactly what the nonlinear control part built. Two failure modes deserve attention: switching too late leaves the backup unable to recover, and switching too eagerly means the safe controller is always active and the capable one never runs. Both are tuning problems on a structure that is sound, which is a far better position than trusting a network directly.",
      ],
      keyIdeas: [
        "Verify a simple backup and a monitor rather than the complex policy.",
        "The switching boundary comes from the backup's region of attraction.",
        "Switch too late and recovery is impossible; too early and capability is wasted.",
        "This is how learned policies get deployed under real safety requirements.",
      ],
      practice:
        "Define the backup controller and switching condition for a learned manipulation policy.",
      sources: [ref.formalSurvey, ref.mitLyapunov, ref.osha],
    },
    {
      slug: "verified-learning",
      title: "Verification for learned components",
      minutes: 18,
      summary:
        "What can and cannot currently be proved about a neural network in a control loop.",
      body: [
        "Neural network verification has real results: for a bounded input set, tools can compute bounds on the output, proving for instance that no input within a given perturbation of an image changes the classification. Applied to control, this bounds what a policy can command over a region of state space, which combined with reachability can prove a closed-loop safety property. This works today for small-to-moderate networks.",
        "It does not scale to the models the physical AI parts describe, and the harder problem is that verification requires a formal specification of the input domain — and “images of a kitchen” has no formal characterization. So the guarantee has an unavoidable gap: you can prove properties over a mathematically defined input set while the real question is behaviour on the open world. This is why the field's practical answer remains architectural rather than analytical: keep the unverifiable component inside a verified envelope, and treat proofs about the network as useful supporting evidence rather than as the safety case.",
      ],
      keyIdeas: [
        "Network verification bounds outputs over bounded input sets, and works at moderate scale.",
        "Combined with reachability it can certify closed-loop properties.",
        "It does not scale to [[foundation-model]]-sized policies.",
        "Open-world inputs have no formal specification — the fundamental gap.",
      ],
      practice:
        "State formally the input set for a kitchen manipulation policy, and note where it breaks down.",
      sources: [ref.formalSurvey, ref.vlaSurvey],
    },
  ],
};
