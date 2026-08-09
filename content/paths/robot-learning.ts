import type { Pathway } from "@/lib/types";
import { ref } from "../refs";

export const robotLearningPath: Pathway = {
  slug: "robot-learning",
  title: "Robot learning",
  job: "Train policies in simulation and land them on hardware",
  blurb:
    "Reinforcement learning gives robots skills nobody could program by hand — and wastes months when applied to problems a PID loop solves. This route is about the judgement as much as the machinery: when to learn, how to train honestly, and how to carry a policy across the reality gap. Everything here is runnable on one machine with one GPU.",
  stages: [
    {
      title: "Foundations and the big decision",
      goal: "Know what a network can learn, and when learning is the wrong tool.",
      steps: [
        {
          id: "dl-basics",
          title: "Deep learning basics",
          detail:
            "Gradients, overfitting, and the training loop. Nothing robot-specific yet, and nothing skippable.",
          kind: "learn",
          lessons: ["deep-learning-basics"],
        },
        {
          id: "when-to-learn",
          title: "When to learn and when to model",
          detail:
            "The most valuable lesson in this pathway. Teams burn quarters learning what a model already knew, and this is the checklist that prevents it.",
          kind: "learn",
          lessons: ["why-learning"],
        },
      ],
    },
    {
      title: "Reinforcement learning proper",
      goal: "Read a training curve the way a mechanic reads an engine note.",
      steps: [
        {
          id: "formulation",
          title: "The RL formulation",
          detail:
            "States, actions, rewards, discounting — the contract every algorithm signs. Most RL failures are actually formulation failures.",
          kind: "learn",
          lessons: ["rl-formulation"],
        },
        {
          id: "value",
          title: "Dynamic programming and value functions",
          detail:
            "Where Q-values come from. RL is dynamic programming with sampling standing in for the model.",
          kind: "learn",
          lessons: ["dynamic-programming"],
        },
        {
          id: "policy-grad",
          title: "Policy gradients and actor-critic",
          detail:
            "PPO and its relatives — the algorithms that actually get used on robots, and the knobs that make them converge or crater.",
          kind: "learn",
          lessons: ["policy-optimization"],
        },
        {
          id: "train-ppo",
          title: "Train PPO with your own hands",
          detail:
            "CleanRL keeps each algorithm in one file — its Atari PPO is 340 lines with every implementation detail included. Run it on a Gymnasium task, read every line, break the advantage normalisation, and watch what happens. Spinning Up fills the theory gaps as they appear.",
          kind: "build",
          sources: [ref.cleanRl, ref.gymnasium, ref.spinningUp],
        },
      ],
    },
    {
      title: "Simulation is the data factory",
      goal: "Stand your robot up in a simulator fast enough to learn in.",
      steps: [
        {
          id: "sim",
          title: "URDF and simulators",
          detail:
            "The robot description is the single file everything downstream trusts. Wrong inertia here, wrong policy later.",
          kind: "learn",
          lessons: ["urdf-and-simulators"],
        },
        {
          id: "gpu-sim",
          title: "Massively parallel simulation",
          detail:
            "Four thousand environments on one GPU turned RL for robots from a paper curiosity into a tool. This is why locomotion trains in minutes.",
          kind: "learn",
          lessons: ["gpu-simulation"],
        },
        {
          id: "stand-up-robot",
          title: "Get a robot learning in Isaac Lab or MuJoCo",
          detail:
            "Import a URDF, define a reward, train something small — even a reaching task counts. The goal is owning the whole pipeline, not the task.",
          kind: "build",
          sources: [ref.isaacLab, ref.mujoco],
        },
      ],
    },
    {
      title: "Cross the gap",
      goal: "Make a simulated policy survive contact with reality.",
      steps: [
        {
          id: "reality-gap",
          title: "Domain randomization and the reality gap",
          detail:
            "Train on a distribution of worlds so reality looks like one more sample. The standard trick, and its limits.",
          kind: "learn",
          lessons: ["sim-to-real"],
        },
        {
          id: "offline",
          title: "Offline and model-based RL",
          detail:
            "When you have logs but no simulator, or a simulator but no patience. The rest of the design space, mapped.",
          kind: "learn",
          lessons: ["offline-rl"],
        },
        {
          id: "deploy-eval",
          title: "Deployment and honest evaluation",
          detail:
            "Real success rates with confidence intervals, not cherry-picked clips. These lessons are what separates a result from a demo.",
          kind: "learn",
          lessons: ["policies-on-hardware", "evaluation"],
        },
      ],
    },
  ],
};
