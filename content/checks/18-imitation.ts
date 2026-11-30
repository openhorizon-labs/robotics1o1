import type { ModuleChecks } from "@/lib/types";

export const imitation: ModuleChecks = {
  "behavior-cloning": [
    {
      prompt: "Why does behaviour cloning dominate manipulation in practice, according to the lesson?",
      options: [
        "It guarantees the error stays bounded over a whole episode",
        "It needs no reward, no exploration and no simulator",
        "It learns from millions of interactions gathered on hardware",
        "It works without any demonstrations, given a good enough simulator",
      ],
      answer: 1,
      why: "Behaviour cloning is plain supervised learning on demonstrations. With no reward, exploration or simulator to build, it often works from hundreds of demos.",
    },
    {
      prompt: "A cloned policy drifts slightly off the demonstrated path, then gets steadily worse until it fails. What explains this?",
      options: [
        "Reward hacking: the policy has found a way to game its reward signal",
        "Exploration noise: the policy is still trying out random actions",
        "Compounding error: off-path states were never in its training data",
      ],
      answer: 2,
      why: "The policy only trained on states a competent demonstrator visits. Off-distribution, its predictions are worse, so the error grows along the episode.",
    },
    {
      prompt: "Which change to data collection most directly targets compounding error?",
      options: [
        "Add noise during collection so demos cover the area around the ideal path",
        "Keep only the cleanest demonstrations and discard any with mistakes",
        "Collect many more copies of the same perfect trajectory from one operator",
      ],
      answer: 0,
      why: "Every fix amounts to teaching recovery. Noise-injected collection makes demonstrations cover the neighbourhood of the ideal path.",
    },
  ],
  teleoperation: [
    {
      prompt: "Two teams demonstrate the same task. One uses a leader–follower arm, the other a game controller. What does the lesson predict?",
      options: [
        "The gamepad data will be more precise, because buttons give exact commands",
        "Both datasets will be equally good once enough demos are collected",
        "The gamepad data will be jerky, and the policy will reproduce that",
      ],
      answer: 2,
      why: "Data quality depends almost entirely on the interface. A game controller gives jerky, unnatural trajectories that a policy will faithfully copy.",
    },
    {
      prompt: "Your teleoperation link has noticeable delay, but every demo still succeeds. Why is the dataset still harmed?",
      options: [
        "Delayed commands are dropped, so parts of each demo go missing",
        "The labels carry the operator's compensation for the delay",
        "Latency only slows collection down; the labels themselves are fine",
        "The cameras lose synchronization with each other",
      ],
      answer: 1,
      why: "The operator adjusts for the delay, and that adjustment is recorded in every action. Latency is a silent corrupter, so measure it.",
    },
    {
      prompt: "Why should a teleoperation dataset include failures and recoveries?",
      options: [
        "They make a reward function easier to write later",
        "They pad out the dataset size cheaply",
        "They help calibrate the timestamps between sensors",
        "Clean successes alone teach nothing about getting back on track",
      ],
      answer: 3,
      why: "A dataset of only clean successes shows the policy nothing about recovering. Perfect demos generalize badly.",
    },
  ],
  "action-chunking": [
    {
      prompt: "Why does predicting a short chunk of actions reduce compounding error?",
      options: [
        "There are fewer decision points per episode",
        "Each chunk is checked against a reward before it runs",
        "The policy gets to see future camera frames for each chunk",
        "Chunks are trained with more demonstrations per step",
      ],
      answer: 0,
      why: "Every prediction is a fresh chance to be inconsistent. Fewer decisions per episode means less error accumulates.",
    },
    {
      prompt: "Half the demos go left round an obstacle and half go right. A single-step policy drives straight into it. What happened, and how does chunking help?",
      options: [
        "It overfitted to the left-hand demos; chunking adds more data from the right",
        "It averaged the two modes; committing to a coherent chunk keeps it on one",
        "It lacked a reward for avoiding the obstacle; chunking supplies one",
      ],
      answer: 1,
      why: "Asked for one next action, a policy trained on both demos averages them into something neither demonstrator did. A chunk commits to one mode.",
    },
    {
      prompt: "What does temporal ensembling do in a chunking policy like ACT?",
      options: [
        "Averages the outputs of several separately trained policies",
        "Picks the longest chunk that still fits the control rate",
        "Runs several denoising steps on each chunk",
        "Blends overlapping chunks to smooth the transitions",
      ],
      answer: 3,
      why: "ACT pairs chunking with temporal ensembling, which blends overlapping chunks so the hand-off between them is smooth.",
    },
  ],
  "diffusion-policy": [
    {
      prompt: "How does a diffusion policy produce an action sequence?",
      options: [
        "It starts from the demonstrators' average action and refines it with a reward",
        "It starts from noise and denoises step by step, conditioned on recent observations",
        "It looks up the closest demonstration and replays its actions",
      ],
      answer: 1,
      why: "Diffusion Policy treats action prediction as conditional generation: begin with noise and iteratively denoise into an action sequence.",
    },
    {
      prompt: "Why does a diffusion policy cope well with demonstrations that solve the task in different ways?",
      options: [
        "It represents a whole distribution, so it can output one valid way",
        "It discards demonstrations that disagree with the majority",
        "It predicts the mean of all demonstrations, which is always safe",
        "It uses a reward to choose the best mode after training",
      ],
      answer: 0,
      why: "A diffusion model represents a distribution, not a single output. It can produce one valid way of doing the task rather than the average of several.",
    },
    {
      prompt: "Your diffusion policy is too slow to meet the control-rate deadline. Which response fits the lesson?",
      options: [
        "Add more denoising steps so each sample comes out cleaner",
        "Stop conditioning on observations to save compute",
        "Switch to a flow-matching variant, which generates in fewer steps",
      ],
      answer: 2,
      why: "Multi-step sampling costs latency. The lesson lists fewer steps, distillation, a slower policy under a fast controller, or flow-matching variants that need fewer steps.",
    },
  ],
  "datasets-and-scaling": [
    {
      prompt: "Your dataset varies object positions but always uses the same table and the same lighting. What should you expect?",
      options: [
        "Good generalization to new tables and lighting, as long as the dataset is large",
        "No generalization at all, because the table never changes",
        "Generalization to new positions, but not to new tables or lighting",
      ],
      answer: 2,
      why: "Policies generalize along the axes the data varies and not at all along axes it holds fixed.",
    },
    {
      prompt: "A small lab can either record 300 consistent, careful demos or 3,000 sloppy ones. Which does the lesson favour?",
      options: [
        "The 300 consistent, carefully recorded demos",
        "The 3,000 sloppy demos, since volume wins",
        "Either, because only diversity matters",
        "Neither, since small datasets cannot train a policy",
      ],
      answer: 0,
      why: "At small scale, quality dominates quantity. A few hundred consistent demonstrations beat thousands of sloppy ones.",
    },
    {
      prompt: "Why do shared formats for robot data matter so much?",
      options: [
        "They compress demos so policies train faster",
        "They make embodiment-specific data reusable across labs and robots",
        "They remove the need for action labels",
        "They turn any robot's data into joint commands for every other robot",
      ],
      answer: 1,
      why: "Robot data is expensive, varied and tied to one body. Shared formats and open datasets exist to make demonstrations reusable.",
    },
  ],
};
