import type { Module } from "@/lib/types";
import { ref } from "./refs";

export const imitation: Module = {
  key: "imitation",
  title: "Imitation",
  job: "Learning tasks from demonstration",
  level: "frontier",
  prereqs: ["robot-learning"],
  lessons: [
    {
      slug: "behavior-cloning",
      title: "Behaviour cloning and compounding error",
      minutes: 16,
      summary:
        "The simplest way to learn a task, and the failure mode built into it.",
      body: [
        "Behaviour cloning is supervised learning on demonstrations: given the observation, predict the action the human took. It needs no reward function, no exploration, and no simulator, which is why it is the backbone of modern manipulation policies. For a great many tasks it simply works, and it works with hundreds of demonstrations rather than millions of interactions.",
        "Its structural weakness is [[compounding error]]. The policy is trained only on states a competent demonstrator visits, so the first small deviation puts it slightly off-distribution, where its predictions are worse, which pushes it further off — and the error grows along the episode rather than staying bounded. The fixes all amount to teaching recovery: include corrections in the data, have the expert relabel states the policy actually reaches, or add noise during collection so demonstrations cover the neighbourhood of the ideal path.",
      ],
      keyIdeas: [
        "Behaviour cloning is supervised learning from observation-action pairs.",
        "No reward, no exploration, no simulator. That is why it dominates in practice.",
        "Compounding error: small deviations take the policy off-distribution and grow.",
        "Fix it with recovery data, expert relabelling, or noise-injected collection.",
      ],
      practice:
        "Review a set of demonstrations and check whether any show recovery from a mistake.",
      sources: [ref.mitImitation, ref.robotLearningTutorial, ref.cs285],
    },
    {
      slug: "teleoperation",
      title: "Teleoperation and data collection",
      minutes: 18,
      summary:
        "Getting a human's skill onto the robot, in a form you can learn from.",
      body: [
        "Teleoperation is the fastest way to demonstrate a task and the main source of manipulation training data. The quality of that data depends almost entirely on the interface. A leader–follower setup, where the operator moves a kinematically similar arm, gives natural in-distribution motion. A game controller gives jerky, unnatural trajectories that a policy will faithfully reproduce.",
        "What you record matters as much as how. Log synchronized observations and actions at a fixed rate with [[real-time|real-time]] timestamps you trust, and include failures and recoveries — a dataset of only clean successes teaches a policy nothing about getting back on track. Latency in the loop is a silent corrupter: the operator compensates for it, and that compensation is baked into every action label.",
      ],
      keyIdeas: [
        "Leader–follower interfaces produce far better demonstrations than gamepads.",
        "Log observations and actions synchronized, at fixed rate, with real timestamps.",
        "Include recoveries and near-failures. Perfect demos generalize badly.",
        "Teleop latency contaminates the action labels. Measure it.",
      ],
      practice:
        "Record one demonstration and check the observation and action timestamps line up.",
      sources: [ref.openX, ref.openXSite, ref.lerobot],
    },
    {
      slug: "action-chunking",
      title: "Action chunking",
      minutes: 16,
      summary:
        "Predicting a short sequence of actions instead of one, and why it helps so much.",
      body: [
        "A policy that predicts one action per observation has to be re-queried constantly, and every prediction is an independent chance to be inconsistent with the last. [[Action chunking]] predicts a short horizon — typically tens of steps — and commits to it, either executing the chunk before asking again or asking every step and blending the overlapping chunks. This alone cuts the effective number of decisions per episode, which directly reduces how much [[compounding error]] accumulates.",
        "It also resolves multimodality. Demonstrations of the same task differ; asked for a single next action, a policy trained on both averages them into something neither demonstrator did and that may not work at all. Committing to a coherent chunk keeps the policy on one mode. ACT, which pairs chunking with a [[transformer]] and [[temporal ensembling]] across overlapping chunks, made this standard practice for low-cost manipulation, and chunk length is now a first-class hyperparameter.",
      ],
      keyIdeas: [
        "Predict a sequence of actions, execute it, then re-plan.",
        "Fewer decision points means less compounding error.",
        "Chunking avoids averaging across incompatible demonstration modes.",
        "Temporal ensembling blends overlapping chunks to smooth the transitions.",
      ],
      practice:
        "Take a demonstration set and check whether two demos solve the task differently.",
      sources: [ref.robotLearningTutorial, ref.lerobot, ref.mitImitation],
    },
    {
      slug: "diffusion-policy",
      title: "Diffusion policies",
      minutes: 20,
      summary:
        "Generating actions the way image models generate pictures, and why that fits robotics.",
      body: [
        "[[Diffusion Policy]] reframes action prediction as conditional generation: start from noise and iteratively denoise into an action sequence, conditioned on recent observations. Because a diffusion model represents a full distribution rather than a single output, it handles multimodal demonstrations natively — it can produce one valid way of doing the task rather than the average of several.",
        "That property, combined with [[action chunking]], is why it became a default for visuomotor manipulation. The costs are real: sampling requires multiple denoising steps, so inference is slower than a single forward pass, and meeting control-rate deadlines means reducing steps, distilling, or accepting a lower policy rate under a faster low-level controller. [[Flow-matching]] variants target exactly this, generating in fewer steps.",
      ],
      keyIdeas: [
        "Denoise from noise into an action sequence, conditioned on observations.",
        "Represents a distribution, so multimodal demonstrations stay distinct.",
        "Pairs naturally with action chunking over a short horizon.",
        "Multi-step sampling costs latency; step count is a deployment decision.",
      ],
      practice:
        "Measure how policy inference time scales with denoising steps, then set it against your control rate.",
      sources: [ref.diffusionPolicy, ref.robotLearningTutorial, ref.lerobot],
    },
    {
      slug: "datasets-and-scaling",
      title: "Datasets, formats, and scaling laws",
      minutes: 16,
      summary:
        "The unglamorous infrastructure that decides whether any of this works.",
      body: [
        "Robot learning is bottlenecked on data, and robot data is expensive, heterogeneous, and embodiment-specific in a way text and images are not. Shared formats and open datasets exist precisely to make demonstrations reusable across labs and robots. Open X-Embodiment pooled data from 22 robot types across 21 institutions and showed that a policy trained on the pooled set usually beat ones trained on a single robot's data, with a larger model needed to gain on robots that already had big datasets, which is the clearest evidence so far that robot data is worth sharing. LeRobot's dataset format plus the Hugging Face hub have become a common substrate for the same reason.",
        "Two facts shape practice. First, quality dominates quantity at small scale: a few hundred consistent, well-recorded demonstrations beat thousands of sloppy ones. Second, diversity dominates at large scale: policies generalize along the axes your data varies — lighting, object instances, positions, distractors — and not at all along axes it holds fixed. Decide which axes matter before collecting, because you cannot add variation to a finished dataset.",
      ],
      keyIdeas: [
        "Robot data is embodiment-specific; shared formats are what make it reusable.",
        "At small scale, consistency and quality beat volume.",
        "Generalization follows the axes your dataset actually varies.",
        "Plan variation before collection. It cannot be retrofitted.",
      ],
      practice:
        "List the axes your dataset varies and the axes it holds fixed. The second list is your generalization gap.",
      sources: [ref.lerobot, ref.hfRobotics, ref.robotLearningTutorial],
    },
  ],
};
