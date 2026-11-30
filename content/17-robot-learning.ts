import type { Module } from "@/lib/types";
import { ref } from "./refs";

export const robotLearning: Module = {
  key: "robot-learning",
  title: "Learning",
  job: "When writing the controller stops working",
  level: "advanced",
  prereqs: ["optimal-control", "math"],
  lessons: [
    {
      slug: "why-learning",
      title: "When to learn and when to model",
      minutes: 14,
      summary:
        "Learning is not automatically better. Knowing which problems it fits is the skill.",
      body: [
        "Model-based control is precise, verifiable, sample-free, and explainable — when you can write the model. Free-space motion, trajectory tracking, and force control on known geometry are all solved problems, and replacing them with a learned policy trades away guarantees for nothing. The honest default for anything you can model is to model it.",
        "Learning earns its place where the model does not exist or is not worth writing: deformable objects, cloth, granular material, rich contact, and above all perception-driven tasks where the mapping from pixels to action has no closed form. The strongest systems are hybrid — a learned policy proposing what to do, classical control executing it accurately, and a safety layer neither can bypass.",
      ],
      keyIdeas: [
        "If you can model it, model it. Guarantees are worth more than they look.",
        "Learning wins on contact-rich, deformable, and perception-driven tasks.",
        "Hybrid stacks dominate: learned intent, classical execution, hard safety limits.",
        "Data cost is real. A month of collection can exceed a week of modelling.",
      ],
      practice:
        "List three tasks on your robot and decide, for each, whether you would model or learn it.",
      sources: [ref.mitRl, ref.robotLearningTutorial, ref.cs285],
    },
    {
      slug: "rl-formulation",
      title: "The reinforcement learning formulation",
      minutes: 18,
      summary:
        "States, actions, rewards, and why the reward function is the hard part.",
      body: [
        "Reinforcement learning casts control as a Markov decision process: states, actions, a transition model, and a reward. The agent seeks the policy maximizing expected discounted return — which is the same [[value function]] from [[dynamic programming]], now estimated from experience rather than computed from a known model. That connection is worth holding on to; RL is approximate dynamic programming with sampling.",
        "In practice the reward function is where projects fail. Sparse rewards give almost no learning signal; dense shaped rewards teach the policy to exploit the shaping rather than do the task. Every experienced practitioner has produced a robot that maximized reward while doing something absurd, and that is a specification bug, not a training bug. Write the reward last, test it against behaviours you did not intend, and prefer demonstrations when specifying the goal in numbers is this hard.",
      ],
      keyIdeas: [
        "MDP: states, actions, transitions, reward. Maximize expected discounted return.",
        "RL approximates dynamic programming when the model is unknown.",
        "Sparse rewards barely train; shaped rewards get gamed. Both are common failures.",
        "Reward specification is a design task. Adversarially test your own reward.",
      ],
      practice:
        "Write a reward for “put the cup on the shelf,” then describe how a policy could cheat it.",
      sources: [ref.cs285, ref.mitRl, ref.cs287],
    },
    {
      slug: "policy-optimization",
      title: "Policy gradients and actor-critic methods",
      minutes: 20,
      summary:
        "How a policy actually improves, and why the variance is the enemy.",
      body: [
        "[[Policy gradient]] methods adjust the policy's parameters in the direction that increases return: take actions, observe outcomes, and make good outcomes more likely. The estimator is unbiased but extremely high variance, because credit for a single reward gets spread across every action in the episode. Subtracting a learned baseline — the [[value function]] again — cuts that variance sharply, and that combination is what [[actor-critic]] means.",
        "The other practical concern is step size. A policy update that is too large can destroy a working policy irrecoverably, since the next batch of data is collected by the damaged policy. Trust-region and clipped-objective methods like [[PPO]] exist to bound how far the policy moves per update, which is why they dominate robotics applications: reliability under imperfect tuning matters more than peak sample efficiency.",
      ],
      keyIdeas: [
        "Policy gradient: increase the probability of actions that led to high return.",
        "A value-function baseline reduces variance; that pairing is actor-critic.",
        "Oversized updates can be unrecoverable because the policy collects its own data.",
        "PPO and trust-region methods bound the update. Reliability beats peak efficiency.",
      ],
      practice:
        "Train a simple policy twice with different seeds and compare the learning curves.",
      sources: [ref.cs285, ref.cs287Video],
    },
    {
      slug: "sim-to-real",
      title: "The reality gap and domain randomization",
      minutes: 18,
      summary:
        "Why a policy that works in simulation stops working on the bench.",
      body: [
        "Simulators get friction, backlash, compliance, sensor latency, and contact wrong — not catastrophically, but consistently. A policy trained against those specific errors learns to exploit them, and on hardware the exploit is not there. The gap is rarely one big thing; it is a dozen small mismatches that compound.",
        "[[Domain randomization]] attacks this by training across a distribution of physical parameters instead of one, forcing a policy that works for any plausible robot rather than the simulated one. It costs sample efficiency, and it will not rescue you from a missing phenomenon: if your simulator has no cable drag, randomizing friction will not teach the policy about cable drag. [[System identification]] — measuring the real parameters and narrowing the distribution around them — is the complement, and the pair together is what makes [[sim-to-real]] transfer work.",
      ],
      keyIdeas: [
        "The gap is many small mismatches, not one large one.",
        "Randomize what you are uncertain about; identify what you can measure.",
        "Randomization cannot cover a phenomenon the simulator lacks entirely.",
        "Latency and actuator dynamics are the most commonly omitted terms.",
      ],
      practice: "List three physical effects your simulator does not model at all.",
      sources: [ref.mitSysid, ref.isaac, ref.cs287],
    },
    {
      slug: "offline-rl",
      title: "Offline and model-based RL",
      minutes: 18,
      summary:
        "Learning from data you already have, because robot time is the scarce resource.",
      body: [
        "Online RL needs millions of interactions, which is fine in simulation and impossible on hardware that wears out and breaks. [[Offline RL]] learns a policy from a fixed dataset with no further interaction. Its central difficulty is [[distribution shift]]: the learned policy wants to take actions the dataset never contains, and the value estimates for those actions are extrapolations with no evidence behind them. Offline algorithms are largely mechanisms for staying conservative near the data.",
        "[[Model-based RL]] attacks the sample problem from the other side: learn a dynamics model from interaction, then plan or train inside it, using real experience only to correct the model where it is wrong. It is far more sample-efficient, and its failure mode is that the policy exploits the learned model's errors — planning through a hallucinated shortcut that reality does not provide.",
      ],
      keyIdeas: [
        "Offline RL learns from a fixed dataset; the hazard is out-of-distribution actions.",
        "Conservatism is the core mechanism — stay near what the data supports.",
        "Model-based RL is far more sample-efficient by planning in a learned model.",
        "Learned models get exploited exactly where they are least accurate.",
      ],
      practice:
        "Take a dataset of demonstrations and name an action the policy might want that never appears in it.",
      sources: [ref.cs285, ref.robotLearningTutorial],
    },
  ],
};
