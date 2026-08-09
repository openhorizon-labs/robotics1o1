import type { Pathway } from "@/lib/types";
import { ref } from "../refs";

export const leggedLocomotion: Pathway = {
  slug: "legged-locomotion",
  title: "Make robots walk",
  job: "From pendulum models to a learned gait on a quadruped",
  blurb:
    "Walking is controlled falling, and the field has two working answers to it: model-based control that reasons about contact, and reinforcement learning that practises in a thousand parallel simulations. The strongest engineers hold both. This route builds the dynamics intuition first, because a learned policy you cannot analyse is a policy you cannot debug.",
  stages: [
    {
      title: "Dynamics, honestly",
      goal: "See why legged robots cannot just be position-controlled to victory.",
      steps: [
        {
          id: "eom",
          title: "Equations of motion",
          detail:
            "Mass, inertia, and why the torso keeps moving after the feet stop. The vocabulary for everything that follows.",
          kind: "learn",
          lessons: ["equations-of-motion"],
        },
        {
          id: "underactuation",
          title: "Underactuation",
          detail:
            "The defining constraint of legged robots: no actuator acts on the body directly, only through contact. Once you see it, every walking controller makes sense as a workaround.",
          kind: "learn",
          lessons: ["underactuation"],
        },
        {
          id: "templates",
          title: "Pendulums and templates",
          detail:
            "The inverted pendulum and spring-loaded hopper are not toys — they are the models real humanoid controllers plan with, because they capture what matters and drop what doesn't.",
          kind: "learn",
          lessons: ["simple-models"],
        },
      ],
    },
    {
      title: "Contact changes everything",
      goal: "Handle dynamics that switch every time a foot touches down.",
      steps: [
        {
          id: "contact",
          title: "Contact and friction",
          detail:
            "Feet push, slip, and break contact. Friction cones and complementarity are how those facts enter the mathematics.",
          kind: "learn",
          lessons: ["contact-and-friction"],
        },
        {
          id: "hybrid",
          title: "Hybrid dynamics and limit cycles",
          detail:
            "A gait is a periodic orbit through touchdown events. Poincaré maps are how you ask whether that orbit is stable, which is the question walking keeps asking.",
          kind: "learn",
          lessons: ["hybrid-dynamics", "limit-cycles"],
        },
      ],
    },
    {
      title: "Standing and stepping",
      goal: "Keep a robot upright with the tools every locomotion lab reaches for first.",
      steps: [
        {
          id: "balance",
          title: "ZMP, support polygons, capture points",
          detail:
            "The classical balance criteria — where the robot may push on the ground, and where it must step to stop. Still the backbone of humanoid stacks.",
          kind: "learn",
          lessons: ["balance-and-footsteps"],
        },
        {
          id: "lqr-mpc",
          title: "LQR and model predictive control",
          detail:
            "Balance as optimal control: LQR for the local problem, MPC for planning footsteps against the template model in real time.",
          kind: "learn",
          lessons: ["lqr", "mpc"],
        },
        {
          id: "sim-walker",
          title: "Simulate a walker",
          detail:
            "A planar biped in MuJoCo, balanced with LQR, then stepping. Watching your controller fail at heel-strike teaches hybrid dynamics better than any rereading.",
          kind: "build",
          sources: [ref.mujoco, ref.mitUnder],
        },
      ],
    },
    {
      title: "The whole body",
      goal: "Coordinate every joint at once, subject to contact.",
      steps: [
        {
          id: "wbc",
          title: "Whole-body control and legged MPC",
          detail:
            "How the template's plan becomes torques for thirty joints: a quadratic program every millisecond, with contact forces as first-class variables.",
          kind: "learn",
          lessons: ["whole-body-control"],
        },
        {
          id: "trajopt",
          title: "Trajectory optimization",
          detail:
            "Offline gait design and jumping: pose the motion as an optimisation over states, torques, and contact timing.",
          kind: "learn",
          lessons: ["trajectory-optimization"],
        },
      ],
    },
    {
      title: "Learn the gait",
      goal: "Train a locomotion policy in parallel simulation and understand what it learned.",
      steps: [
        {
          id: "rl",
          title: "The RL formulation and policy gradients",
          detail:
            "Reward, rollout, update. Locomotion is RL's flagship success in robotics, and these two lessons are the minimum to read a training run.",
          kind: "learn",
          lessons: ["rl-formulation", "policy-optimization"],
        },
        {
          id: "sim2real",
          title: "The reality gap",
          detail:
            "Domain randomisation is why policies trained in a physics engine survive real friction. Skip this and your first hardware deployment will be brief.",
          kind: "learn",
          lessons: ["sim-to-real", "gpu-simulation"],
        },
        {
          id: "train-gait",
          title: "Train a quadruped policy",
          detail:
            "Isaac Lab's velocity-tracking task with thousands of parallel environments — the reference result trains flat-terrain walking in under four minutes on one GPU. Then perturb mass and friction and watch which policies were actually robust.",
          kind: "build",
          sources: [ref.isaacLab, ref.walkInMinutes],
        },
        {
          id: "humanoid-stack",
          title: "The humanoid control stack",
          detail:
            "The capstone read: how model-based layers and learned policies share one spine in current humanoids — the synthesis this whole route was building toward.",
          kind: "learn",
          lessons: ["humanoid-control-stack"],
        },
      ],
    },
  ],
};
