import type { ModuleChecks } from "@/lib/types";

export const robotLearning: ModuleChecks = {
  "why-learning": [
    {
      prompt: "A team plans to replace a working free-space trajectory tracker with a learned policy. According to the lesson, what is the trade?",
      options: [
        "They gain robustness to contact they never modelled",
        "They give up guarantees and gain nothing in return",
        "They swap an opaque controller for an explainable one",
        "They cut the data the system needs to nearly zero",
      ],
      answer: 1,
      why: "Free-space motion and trajectory tracking are solved by model-based control. Replacing them with a learned policy trades away guarantees for nothing.",
    },
    {
      prompt: "Which of these tasks is the best fit for learning rather than modelling, per the lesson?",
      options: [
        "Applying a set force against a known flat surface",
        "Tracking a planned path through free space",
        "Folding a towel using only camera images",
      ],
      answer: 2,
      why: "Learning earns its place on deformable objects and perception-driven tasks, where the mapping from pixels to action has no closed form. The other two are solved problems.",
    },
    {
      prompt: "How does the lesson describe the strongest robot systems?",
      options: [
        "A learned policy proposes, classical control executes, and a safety layer sits beneath both",
        "One end-to-end network maps pixels to torques, with no classical parts left",
        "Classical control picks the goal, and a learned policy executes it at full control rate",
        "A learned policy runs alone, checked by a learned monitor trained on the same data",
      ],
      answer: 0,
      why: "The strongest systems are hybrid: learned intent, classical execution, and hard safety limits that neither can bypass.",
    },
  ],
  "rl-formulation": [
    {
      prompt: "How does the lesson connect reinforcement learning to dynamic programming?",
      options: [
        "RL drops the value function and learns from the raw rewards alone",
        "RL needs a known transition model too, and simply computes the value function faster",
        "RL estimates the same value function from experience, not from a known model",
      ],
      answer: 2,
      why: "The policy maximizes the same value function as in dynamic programming. RL estimates it from sampled experience instead of computing it from a known model.",
    },
    {
      prompt: "A robot scores very high reward but does something absurd instead of the task. What kind of bug does the lesson call this?",
      options: [
        "A training bug, fixed by training for longer",
        "A specification bug in the reward itself",
        "A simulator bug in the contact model",
        "A data bug caused by too few episodes",
      ],
      answer: 1,
      why: "The policy did exactly what the reward asked. That is a specification bug, not a training bug.",
    },
    {
      prompt: "Writing a reward for a task in numbers is proving very hard. What does the lesson advise?",
      options: [
        "Prefer demonstrations to specify the goal",
        "Make the reward sparse so it cannot be gamed",
        "Keep adding shaping terms until the behaviour looks right",
      ],
      answer: 0,
      why: "Sparse rewards barely train and shaped rewards get gamed. When the goal is this hard to state in numbers, the lesson says to prefer demonstrations.",
    },
  ],
  "policy-optimization": [
    {
      prompt: "Policy gradient estimates are very noisy. What does the lesson say cuts that variance sharply?",
      options: [
        "Clipping how far the policy can move per update",
        "Switching to a sparse reward",
        "Reusing data collected by an older policy",
        "Subtracting a learned value-function baseline",
      ],
      answer: 3,
      why: "Credit for one reward is spread across every action, which makes the estimate noisy. Subtracting a learned value-function baseline reduces that variance.",
    },
    {
      prompt: "A policy was improving, then one oversized update wrecked it and it never recovered. Why could it not recover?",
      options: [
        "The update also changed the reward function",
        "The damaged policy collects the next batch of data itself",
        "The value baseline is reset after every update",
      ],
      answer: 1,
      why: "The policy gathers its own data. After a bad update, the next batch comes from the damaged policy, so there is no good data to learn back from.",
    },
    {
      prompt: "Why do trust-region and clipped methods like PPO dominate robotics, according to the lesson?",
      options: [
        "They are the most sample-efficient methods available",
        "They need no value function at all",
        "Reliability under imperfect tuning matters more than peak efficiency",
        "They learn from a fixed dataset with no new interaction",
      ],
      answer: 2,
      why: "PPO bounds how far the policy moves per update. In robotics, reliability under imperfect tuning matters more than peak sample efficiency.",
    },
  ],
  "sim-to-real": [
    {
      prompt: "A policy works in simulation and fails on the bench. What does the lesson say the gap usually looks like?",
      options: [
        "One large modelling error that is easy to spot",
        "A dozen small mismatches that compound",
        "Random noise that averages out",
      ],
      answer: 1,
      why: "Simulators get friction, backlash, compliance, latency and contact slightly wrong. The gap is many small mismatches, not one big one.",
    },
    {
      prompt: "Your simulator has no cable drag at all. Will randomizing friction over a wide range teach the policy to cope with cable drag?",
      options: [
        "Yes, if the friction range is wide enough",
        "Yes, as long as mass is randomized too",
        "Only if the policy trains for much longer",
        "No, randomization cannot cover an effect the simulator lacks",
      ],
      answer: 3,
      why: "Domain randomization varies parameters the simulator already has. It cannot teach a phenomenon the simulator does not model at all.",
    },
    {
      prompt: "You can measure your robot's joint friction accurately on the bench. What does the lesson suggest you do with it?",
      options: [
        "Identify it and narrow the randomization around the measured value",
        "Randomize it as widely as possible anyway, to cover every plausible robot",
        "Leave it out of the simulator so the policy cannot exploit it",
      ],
      answer: 0,
      why: "Randomize what you are uncertain about and identify what you can measure. System identification narrows the distribution around real parameters.",
    },
  ],
  "offline-rl": [
    {
      prompt: "An offline RL policy prefers an action that never appears in its dataset because its value estimate is very high. Why should you distrust it?",
      options: [
        "Offline value estimates are always too pessimistic",
        "The estimate is an extrapolation with no data behind it",
        "The dataset must have been recorded on another robot",
      ],
      answer: 1,
      why: "This is distribution shift. Value estimates for actions outside the dataset have no evidence behind them.",
    },
    {
      prompt: "What are offline RL algorithms largely made of, according to the lesson?",
      options: [
        "Exploration bonuses that push towards unseen actions",
        "Ways to collect more data online when needed",
        "Mechanisms for staying conservative near the data",
        "Larger networks that extrapolate more accurately",
      ],
      answer: 2,
      why: "With no further interaction, the safe move is to stay near what the data supports. Conservatism is the core mechanism.",
    },
    {
      prompt: "What is the typical failure mode of model-based RL?",
      options: [
        "The policy exploits the learned model's errors",
        "It needs far more real interaction than model-free methods",
        "It cannot use real experience to correct its model",
        "It only works from a fixed dataset with no interaction",
      ],
      answer: 0,
      why: "Model-based RL is far more sample-efficient, but learned models get exploited exactly where they are least accurate.",
    },
  ],
};
