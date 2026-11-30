import type { ModuleChecks } from "@/lib/types";

export const dynamics: ModuleChecks = {
  "equations-of-motion": [
    {
      prompt: "In M(q)q̈ + C(q,q̇)q̇ + g(q) = τ, which term still needs motor torque when the arm is held perfectly still?",
      options: [
        "The C term, for Coriolis and centrifugal effects",
        "The g term, for gravity",
        "The M term, for inertia",
      ],
      answer: 1,
      why: "Gravity pulls whether you move or not. The C term exists only while moving, and with no acceleration the M term does nothing.",
    },
    {
      prompt: "Swinging an arm held straight out is much harder than swinging it folded. What does this show?",
      options: [
        "Gravity disappears when the arm is folded",
        "Coriolis effects exist only when the arm is stretched",
        "The mass matrix M changes with pose",
        "Motors make less torque when the arm is stretched",
      ],
      answer: 2,
      why: "M is not a constant. An outstretched arm is far harder to accelerate than a folded one, like holding a weight at arm's length versus against your chest.",
    },
    {
      prompt: "Independent per-joint PID tracks well on slow moves but badly on fast, demanding ones. What reason does the lesson give?",
      options: [
        "PID assumes inertia is fixed and uncoupled, and it is neither",
        "PID has no way to hold a joint against gravity",
        "Encoders cannot measure joints that move quickly",
        "Coriolis terms shrink as speed rises, so PID starts to overshoot",
      ],
      answer: 0,
      why: "Per-joint PID quietly assumes M is fixed and diagonal. That holds well enough at low speed and breaks down as the task gets demanding.",
    },
  ],
  "lagrangian-formulation": [
    {
      prompt: "Which method actually computes the dynamics inside a controller running at a kilohertz, and why?",
      options: [
        "Lagrange, because its symbolic equations are easy to read",
        "Recursive Newton-Euler, as its cost grows linearly with joints",
        "Lagrange, because energy methods are always cheaper",
        "Newton-Euler, because it reveals the structure of M and C",
      ],
      answer: 1,
      why: "Recursive Newton-Euler offers no symbolic insight, but its cost grows linearly with the number of joints. That is why it runs in the controller.",
    },
    {
      prompt: "You derive a pendulum's equation of motion with Lagrange and again with Newton-Euler, and the two do not match. What should you conclude?",
      options: [
        "Both are right; the two routes describe different physics",
        "Newton-Euler is approximate, so trust the Lagrange result",
        "One derivation has an error, since both routes must agree",
      ],
      answer: 2,
      why: "Both routes produce identical equations. That is why checking one against the other catches errors.",
    },
    {
      prompt: "In the worked pendulum example, why is there no Coriolis term?",
      options: [
        "The pendulum never swings fast enough",
        "Gravity cancels it out exactly",
        "The rod is treated as massless in the model",
        "A single joint has nothing to couple with",
      ],
      answer: 3,
      why: "The result is mL²θ̈ + mgL sin θ = τ. With only one joint there is no other joint to couple with, so there is no Coriolis term.",
    },
  ],
  "inverse-dynamics": [
    {
      prompt: "With computed-torque control, what is left for the feedback loop to deal with?",
      options: [
        "Gravity, inertia coupling and Coriolis effects, all uncorrected",
        "Nothing, because the model cancels everything",
        "A nearly linear, nearly decoupled system that simple PID suits",
      ],
      answer: 2,
      why: "The model cancels gravity, coupling and Coriolis effects. Feedback then sees a nearly linear, nearly decoupled system, which is what simple PID gains were designed for.",
    },
    {
      prompt: "An arm under computed-torque control picks up a payload that is not in its model. What happens?",
      options: [
        "The model re-estimates the payload's mass by itself",
        "It shows up as tracking error for feedback to absorb",
        "Nothing, since feedforward already accounts for it",
      ],
      answer: 1,
      why: "Computed torque is only as good as the model. An unmodelled payload leaves residual error that feedback has to absorb.",
    },
    {
      prompt: "A team trusts only part of its dynamics model. Which term does the lesson say is almost always worth feeding forward?",
      options: [
        "Gravity compensation",
        "Full inertia",
        "Coriolis effects",
        "Friction",
      ],
      answer: 0,
      why: "Gravity compensation is the single highest-value term and almost always worth it. Full inertia feedforward pays off only once the model is genuinely good.",
    },
  ],
  "contact-and-friction": [
    {
      prompt: "A heavy box needs a big push to get it moving, then lurches once it gives way. What causes the lurch?",
      options: [
        "Coriolis forces that only appear once the box is already moving",
        "Stiction: starting a slide takes more force than keeping it going",
        "The floor briefly pulling back on the box as it starts to slide",
      ],
      answer: 1,
      why: "With stiction it takes more force to start something sliding than to keep it sliding, so the force drops at breakaway and the box lurches.",
    },
    {
      prompt: "A four-legged table stands on a rigid floor. What does the lesson say about the force in each leg?",
      options: [
        "Each leg carries exactly a quarter of the weight",
        "The force is set by friction at each foot",
        "There is no unique answer for the force in each leg",
        "The legs nearest the centre carry the most",
      ],
      answer: 2,
      why: "Rigid contact can be genuinely undetermined. For a four-legged table there is no unique answer for each leg's force.",
    },
    {
      prompt: "Two simulators disagree badly on the same grasping task. What does the lesson name as the largest source of such disagreement?",
      options: [
        "How each one models contact",
        "Their values for gravity",
        "Lagrange versus Newton-Euler",
        "Their rendering engines",
      ],
      answer: 0,
      why: "Simulators handle contact differently, as soft springs or as a rigid complementarity problem. Those choices are the largest source of disagreement.",
    },
  ],
};
