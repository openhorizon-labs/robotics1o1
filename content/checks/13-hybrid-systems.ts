import type { ModuleChecks } from "@/lib/types";

export const hybridSystems: ModuleChecks = {
  "hybrid-dynamics": [
    {
      prompt: "In a hybrid system, what does a reset map describe?",
      options: [
        "The condition that triggers a switch to a new mode",
        "The continuous dynamics within a single mode",
        "The instantaneous jump in state at a transition",
        "The order in which a gait visits its modes",
      ],
      answer: 2,
      why: "Guard conditions trigger transitions, and reset maps describe the instantaneous jump in state that happens there.",
    },
    {
      prompt: "A walking robot's swing foot strikes the ground. In the hybrid model, what happens to its velocity?",
      options: [
        "It changes smoothly over a short time window",
        "It changes instantaneously, and energy is dissipated",
        "It stays the same, and only the position resets",
        "It reverses direction with no loss of energy",
      ],
      answer: 1,
      why: "Impact is a genuine discontinuity. Velocity changes instantaneously as the collision absorbs energy.",
    },
    {
      prompt: "The number of possible contact-mode sequences explodes as contact points are added. How do most practical approaches cope?",
      options: [
        "Enumerate every possible sequence and keep the best one",
        "Pick the mode at each instant by random sampling",
        "Model the whole task with one differential equation",
        "Fix the mode sequence in advance and optimize within it",
      ],
      answer: 3,
      why: "Most practical approaches choose the sequence beforehand, such as a gait or a scripted contact schedule, and optimize only within it.",
    },
  ],
  "limit-cycles": [
    {
      prompt: "A passive dynamic walker strides steadily down a shallow slope with no motors at all. What is stable in this system?",
      options: [
        "A limit cycle that nearby trajectories converge onto",
        "An equilibrium point where the walker comes to rest",
        "A feedback controller hidden in the leg joints",
      ],
      answer: 0,
      why: "Walking has no fixed point, because the robot is never stationary. The stable object is a periodic orbit, and passive walkers get it purely from mechanical design.",
    },
    {
      prompt: "You record a walker's state each time it reaches heel strike, giving a map from one crossing to the next. What does a fixed point of that map correspond to?",
      options: [
        "The robot standing still",
        "A periodic gait",
        "The moment the robot falls",
        "An impact with no change in velocity",
      ],
      answer: 1,
      why: "The Poincaré map turns the continuous cycle into a discrete map. A state that maps to itself after one cycle is exactly a periodic gait.",
    },
    {
      prompt: "You have the Poincaré map for a gait. How do you decide whether the gait is stable?",
      options: [
        "Check that total energy stays constant around the cycle",
        "Simulate one step and confirm the foot lands",
        "Check that every joint has an actuator",
        "Check the eigenvalues of the map's linearization",
      ],
      answer: 3,
      why: "Stability of the walk becomes an eigenvalue question about the map's linearization, which returns you to tools you already have.",
    },
  ],
  "hybrid-zero-dynamics": [
    {
      prompt: "Why can a biped in single support not simply cancel all its dynamics, the way computed torque does for an arm?",
      options: [
        "The degree of freedom between foot and ground has no actuator",
        "Its model has far too many parameters to identify reliably",
        "Impacts make the dynamics linear, so there is nothing to cancel",
      ],
      answer: 0,
      why: "Walking is underactuated. The unactuated degree of freedom between foot and ground is not yours to cancel.",
    },
    {
      prompt: "In hybrid zero dynamics, what are the zero dynamics?",
      options: [
        "The robot's motion when every motor torque is set to zero",
        "What remains when the gait outputs are held at zero",
        "The jump in state that happens at each impact",
        "The full dynamics linearized about standing still",
      ],
      answer: 1,
      why: "Feedback drives the gait outputs to zero. What remains is a low-dimensional system that contains precisely the underactuated part.",
    },
    {
      prompt: "What extra condition does the word hybrid add when choosing the output functions?",
      options: [
        "The gait must include a flight phase",
        "The outputs must be learned rather than designed",
        "The constraint must survive the impact map",
        "The controller must switch at a fixed rate",
      ],
      answer: 2,
      why: "The outputs must be chosen so the constraint is preserved across impact. That is an extra condition on the gait design.",
    },
  ],
  "switching-stability": [
    {
      prompt: "A robot switches between two controllers, each provably stable on its own. Can the combined system diverge?",
      options: [
        "No, stable parts always make a stable whole",
        "Only if one of the two controllers is adaptive",
        "Only if the robot is underactuated",
        "Yes, because each switch can inject energy",
      ],
      answer: 3,
      why: "Stability of the parts does not imply stability of the whole. Each switch can inject energy that neither mode's own analysis accounts for.",
    },
    {
      prompt: "Which result gives stability under arbitrary switching?",
      options: [
        "A common Lyapunov function that decreases in every mode",
        "A separate Lyapunov function for each mode on its own",
        "Switching fast enough that no mode can misbehave",
        "Using the same gains in every mode",
      ],
      answer: 0,
      why: "A common Lyapunov function, one that decreases in every mode, gives stability under arbitrary switching. It is the strongest result available.",
    },
    {
      prompt: "A contact detector flips between the free-space and contact controllers many times a second near its threshold. What is the practical fix?",
      options: [
        "Switch even faster so each mode has less time to act",
        "Add hysteresis at the mode boundary",
        "Remove the free-space controller",
      ],
      answer: 1,
      why: "Hysteresis stops the controller chattering between modes. It is a practical form of a dwell-time condition, which bounds how fast you may switch.",
    },
  ],
};
