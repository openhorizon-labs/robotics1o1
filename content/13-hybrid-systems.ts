import type { Module } from "@/lib/types";
import { ref } from "./refs";

export const hybridSystems: Module = {
  key: "hybrid-systems",
  title: "Hybrid systems",
  job: "Dynamics that switch",
  level: "advanced",
  prereqs: ["dynamics", "nonlinear-control"],
  lessons: [
    {
      slug: "hybrid-dynamics",
      title: "Hybrid dynamics and contact modes",
      minutes: 18,
      summary:
        "Systems whose equations change the instant something touches something else.",
      body: [
        "A walking robot does not obey one differential equation. It obeys one while a foot is planted, a different one during flight, and passes through an instantaneous impact between them. This is a [[hybrid system]]: continuous dynamics within discrete modes, with guard conditions triggering transitions and [[reset-map|reset maps]] describing the jump in state. Impact is a genuine discontinuity — velocity changes instantaneously as the collision absorbs energy.",
        "The mode sequence is the hard part. A manipulation task alternates between free motion, sticking contact, and sliding contact, and which mode you are in depends on forces you are simultaneously trying to compute. That circularity makes the problem combinatorial: the number of possible mode sequences explodes with the number of contact points. [[contact-implicit|Contact-implicit]] trajectory optimization attacks it by letting the solver choose contacts as continuous variables, at the price of a hard, non-smooth problem. Most practical approaches escape by fixing the sequence in advance — a chosen gait, a scripted contact schedule — and optimizing only within it.",
      ],
      keyIdeas: [
        "Hybrid: continuous dynamics per mode, discrete transitions between them.",
        "Guards trigger transitions; reset maps describe the instantaneous state jump.",
        "Impacts discontinuously change velocity and dissipate energy.",
        "Mode sequences grow combinatorially; fixing the schedule is the usual escape.",
      ],
      practice:
        "List every contact mode for a two-finger gripper holding a block: stick, slide, separate.",
      sources: [ref.mitContact, ref.mitUnder, ref.mitManip],
    },
    {
      slug: "limit-cycles",
      title: "Limit cycles and Poincaré maps",
      minutes: 20,
      summary:
        "Walking is not an equilibrium. It is a stable periodic orbit, analysed differently.",
      body: [
        "Everything in the stability part concerned convergence to a fixed point. Walking has no fixed point — the robot is never stationary, and the thing that should be stable is a repeating cycle. The right object is a [[limit cycle]]: a closed periodic orbit that nearby trajectories converge onto. Passive dynamic walkers demonstrate the idea starkly, walking down a shallow slope with no actuation at all, stable purely by mechanical design.",
        "The [[poincare-map|Poincaré map]] is what makes this analysable. Instead of tracking the full continuous trajectory, take a surface the orbit crosses once per cycle — say, the instant of heel strike — and record the state each time it crosses. This turns the continuous cycle into a discrete map from one crossing to the next, and a fixed point of that map is exactly a periodic gait. Stability of the walk becomes an eigenvalue question about the map's [[linearization]], which returns you to tools you already have.",
      ],
      keyIdeas: [
        "Gaits are limit cycles, not equilibria. Analyse orbits, not fixed points.",
        "Passive dynamic walkers are stable with no actuation — the mechanics carry it.",
        "A Poincaré section turns the continuous cycle into a discrete map.",
        "A fixed point of the Poincaré map is a periodic gait; its eigenvalues give stability.",
      ],
      practice:
        "Choose the Poincaré section for a hopping robot and say what state you would record.",
      figure: "limit-cycle",
      sources: [ref.mitLimitCycles, ref.mitUnder, ref.mitSimpleLegs],
    },
    {
      slug: "hybrid-zero-dynamics",
      title: "Hybrid zero dynamics",
      minutes: 20,
      summary:
        "The formal method behind provably stable walking on real bipeds.",
      body: [
        "[[Underactuated]] walking cannot be handled by cancelling the dynamics, because the unactuated degree of freedom between foot and ground is not yours to cancel. [[Hybrid zero dynamics]] takes a subtler route: define output functions describing the gait you want — relative joint angles as a function of progress through the step — and use feedback to drive those outputs to zero. What remains when they are exactly zero is a low-dimensional residual system, the [[zero dynamics]], containing precisely the underactuated part.",
        "The design question then reduces to making that low-dimensional system's hybrid [[limit cycle]] stable, which is tractable where the full high-dimensional problem is not. The word hybrid matters: the outputs must be chosen so the constraint survives the impact map, which is an extra condition on the gait design. This machinery produced some of the first bipeds with genuine stability proofs rather than empirical tuning, and it remains the reference point against which learned locomotion is compared on the question of guarantees.",
      ],
      keyIdeas: [
        "Choose output functions defining the gait, drive them to zero with feedback.",
        "The zero dynamics is the low-dimensional underactuated remainder.",
        "Design outputs so the constraint is preserved across impact.",
        "Yields provably stable walking, unlike empirically tuned or learned gaits.",
      ],
      practice:
        "Explain why cancelling all dynamics is impossible for a biped in single support.",
      sources: [ref.mitUnder, ref.mitHumanoids, ref.mitLimitCycles],
    },
    {
      slug: "switching-stability",
      title: "Switching and stability traps",
      minutes: 16,
      summary:
        "Individually stable modes can combine into an unstable whole.",
      body: [
        "The most counter-intuitive fact about switched systems: you can have two controllers, each provably stable, and a switching rule between them that makes the combination diverge. Stability of the parts does not imply stability of the whole, because each switch can inject energy that neither mode's individual analysis accounts for. This is not a pathological curiosity — it bites real robots that swap between a free-space controller and a contact controller.",
        "Two defences are standard. A common [[Lyapunov function]], one that decreases in every mode, gives stability under arbitrary switching and is the strongest result available. When none exists, [[dwell-time]] conditions bound how rapidly you may switch, which is enough because the trouble comes from switching faster than each mode can dissipate what the last one added. Both explain a familiar practical rule: add hysteresis at mode boundaries, and never let a controller chatter between modes at the boundary.",
      ],
      keyIdeas: [
        "Stable modes plus bad switching can equal an unstable system.",
        "A common Lyapunov function gives stability under arbitrary switching.",
        "Dwell-time conditions bound switching rate when no common function exists.",
        "Hysteresis at mode boundaries prevents chatter — a practical form of dwell time.",
      ],
      practice:
        "Add hysteresis to a contact-detection threshold and describe what chatter it prevents.",
      sources: [ref.mitUnder, ref.mitLyapunov, ref.formalSurvey],
    },
  ],
};
