import type { Pathway } from "@/lib/types";
import { ref } from "../refs";

export const physicalAi: Pathway = {
  slug: "physical-ai",
  title: "Physical AI and VLAs",
  job: "From teleoperated demos to a foundation model driving a robot",
  blurb:
    "The frontier: robots learning manipulation from human demonstrations, then from internet-scale pretraining. This is the fastest-moving pathway on the site and the most accessible one to enter — a printed arm and a hundred demonstrations get you a working learned policy in a weekend. It ends at the open questions the field is currently fighting over.",
  stages: [
    {
      title: "Learning from people",
      goal: "Collect demonstrations worth learning from, and know why naive cloning drifts.",
      steps: [
        {
          id: "bc",
          title: "Behaviour cloning and compounding error",
          detail:
            "Supervised learning on demonstrations, and the drift problem that defines the whole field. Every method after this is a response to it.",
          kind: "learn",
          lessons: ["behavior-cloning"],
        },
        {
          id: "teleop",
          title: "Teleoperation and data collection",
          detail:
            "Data quality decides policy quality more than architecture does. How demos are actually collected, and what makes a good one.",
          kind: "learn",
          lessons: ["teleoperation"],
        },
        {
          id: "collect",
          title: "Collect a dataset with LeRobot",
          detail:
            "Two SO-101 arms — one leader, one follower — and fifty episodes of one task. You will never read a dataset paper the same way after making your own.",
          kind: "build",
          sources: [ref.lerobot, ref.so101],
        },
      ],
    },
    {
      title: "Modern imitation",
      goal: "Train the two architectures that made imitation actually work.",
      steps: [
        {
          id: "chunking",
          title: "Action chunking",
          detail:
            "Predict a chunk of actions, not one step — the simple change that beat compounding error in practice. ACT is the reference design, and it reached 80–90% success on fine bimanual tasks from about ten minutes of demonstrations.",
          kind: "learn",
          lessons: ["action-chunking"],
          sources: [ref.aloha],
        },
        {
          id: "diffusion",
          title: "Diffusion policies",
          detail:
            "When a task has several valid answers, regression averages them into a wrong one. Diffusion models the whole distribution instead.",
          kind: "learn",
          lessons: ["diffusion-policy"],
        },
        {
          id: "train-policy",
          title: "Train a policy on your own demos",
          detail:
            "ACT or diffusion on the dataset you collected, evaluated over twenty rollouts with a tally, not a feeling. This closes the loop the first stage opened.",
          kind: "build",
          sources: [ref.lerobot, ref.robotLearningTutorial],
        },
        {
          id: "data-scaling",
          title: "Datasets, formats, and scaling",
          detail:
            "What happens when demos come from many labs and many robots — the data engineering that quietly decides which models can exist.",
          kind: "learn",
          lessons: ["datasets-and-scaling"],
        },
      ],
    },
    {
      title: "Language meets action",
      goal: "Understand what a VLA is, where it came from, and how actions become tokens.",
      steps: [
        {
          id: "vla",
          title: "The VLA idea and its lineage",
          detail:
            "A vision-language model fine-tuned to output robot actions: why that works at all, and the RT-1 to open-model arc that proved it.",
          kind: "learn",
          lessons: ["vla-idea", "vla-lineage"],
        },
        {
          id: "action-repr",
          title: "Representing actions for a language model",
          detail:
            "Discretised, tokenised, or diffused — the action head is where VLA designs genuinely differ, and it decides what the model can express.",
          kind: "learn",
          lessons: ["action-representation"],
        },
      ],
    },
    {
      title: "Run one, honestly",
      goal: "Get a VLA producing actions in real time, and measure where it breaks.",
      steps: [
        {
          id: "inference",
          title: "Real-time VLA inference",
          detail:
            "A billion-parameter model against a fifty-hertz control loop. Chunking, async execution, and the latency arithmetic that makes it work.",
          kind: "learn",
          lessons: ["vla-inference"],
        },
        {
          id: "finetune",
          title: "Fine-tune an open VLA",
          detail:
            "openpi or GR00T on your own data. Small dataset, narrow task, honest evaluation — the point is to feel where general models still need grounding.",
          kind: "build",
          sources: [ref.openpi, ref.groot],
        },
        {
          id: "limits",
          title: "Where VLAs fail, and reasoning before acting",
          detail:
            "Current failure modes, and the embodied-reasoning response to them. This is the live research conversation you are now equipped to follow.",
          kind: "learn",
          lessons: ["vla-limits", "embodied-reasoning"],
        },
      ],
    },
    {
      title: "Worlds and bodies",
      goal: "See the two bets the field is making next: generated worlds and shared bodies.",
      steps: [
        {
          id: "world-models",
          title: "World foundation models and synthetic data",
          detail:
            "If a model can generate physics-plausible futures, it can generate training data. The bet behind Cosmos and Genie.",
          kind: "learn",
          lessons: ["world-foundation-models", "synthetic-data"],
        },
        {
          id: "generalist",
          title: "Generalist models and cross-embodiment",
          detail:
            "One model, many robots. Whether skills transfer across bodies is the question that decides how this industry consolidates.",
          kind: "learn",
          lessons: ["generalist-foundation-models", "cross-embodiment"],
        },
      ],
    },
  ],
};
