import type { ModuleChecks } from "@/lib/types";

export const vla: ModuleChecks = {
  "vla-idea": [
    {
      prompt: "Why are VLAs usually built on a pretrained vision-language model rather than trained on robot data alone?",
      options: [
        "Pretrained VLMs already know contact skills such as grasping and wiping",
        "Web pretraining brings semantics robot data could never teach",
        "VLMs run faster than small task-specific policies on robot hardware",
        "Robot data cannot be fed to a transformer without a VLM in front",
      ],
      answer: 1,
      why: "Internet-scale pretraining already encodes what a mug is or what a half-open drawer looks like. Nobody will ever collect internet-scale robot data.",
    },
    {
      prompt: "A VLA talks about cloth fluently, but its robot fine-tuning data contained no deformable objects. How will it do at folding a towel?",
      options: [
        "Well, because it understands what cloth is",
        "Well, once the instruction is phrased clearly enough",
        "Poorly, because describing cloth is not the same as handling it",
      ],
      answer: 2,
      why: "Physical competence is bounded by the robot data the model was fine-tuned on. Semantic knowledge is not contact skill.",
    },
    {
      prompt: "What is the main cost of building a VLA on a large pretrained model, according to the lesson?",
      options: [
        "The model is large, so inference is slow next to a control loop",
        "It cannot follow instructions phrased in new ways",
        "It needs internet-scale robot data before it works at all",
        "It cannot handle objects that were missing from the demonstrations",
      ],
      answer: 0,
      why: "The payoff is semantic generalization. The cost is a large model whose inference is slow relative to a control loop.",
    },
  ],
  "vla-lineage": [
    {
      prompt: "What did RT-2 add over RT-1, per the lesson?",
      options: [
        "It released open weights and training recipes",
        "It moved action generation to flow matching for dexterous control",
        "It built on a web-pretrained VLM and emitted actions as tokens",
        "It showed one transformer could run many language-conditioned tasks",
      ],
      answer: 2,
      why: "RT-1 showed one transformer trained on large, diverse robot data could do many language-conditioned tasks. RT-2 built on a web-pretrained VLM and expressed actions as tokens, transferring semantic generalization into control.",
    },
    {
      prompt: "Why did OpenVLA matter to most people building robots?",
      options: [
        "Open weights and recipes made fine-tuning on your own robot routine",
        "It was the first model to express actions as language tokens",
        "It introduced flow-matching action generation for higher control rates",
      ],
      answer: 0,
      why: "OpenVLA released weights and training recipes, turning fine-tuning on your own robot into a normal engineering task rather than a research programme.",
    },
    {
      prompt: "How does the lesson say you should treat the ordering of today's VLA models?",
      options: [
        "As a fixed leaderboard that newer papers rarely change",
        "As settled by whichever model has the most parameters",
        "As a moving lineage, checked against current sources",
      ],
      answer: 2,
      why: "The field moves quickly. Verify current capabilities against sources rather than assuming today's ordering holds.",
    },
  ],
  "action-representation": [
    {
      prompt: "You discretize a ±10 cm end-effector delta into 256 bins. Roughly what resolution do you get?",
      options: ["About 0.4 mm", "About 0.8 mm", "About 4 mm", "About 8 mm"],
      answer: 1,
      why: "The full range is 20 cm, so each bin is 200 mm / 256, about 0.78 mm. Resolution is capped by the bin count.",
    },
    {
      prompt: "Compared with binned action tokens, what does a diffusion or flow-matching action head give you?",
      options: [
        "It reuses the language model's own pretrained output head, unchanged",
        "It emits a whole action chunk at once, coordinated and multimodal",
        "It removes the need for a vision-language model underneath",
        "Its resolution is capped by the number of bins you choose",
      ],
      answer: 1,
      why: "A generative head conditioned on the VLM produces a full action chunk at once, keeping multimodality and coordination across dimensions.",
    },
    {
      prompt: "One model must drive several arms with different kinematics. Which action space does the lesson point to?",
      options: ["Joint positions", "Joint torque commands", "End-effector deltas"],
      answer: 2,
      why: "End-effector deltas transfer across embodiments better than joint commands, which is why cross-embodiment work tends to use them.",
    },
  ],
  "vla-inference": [
    {
      prompt: "A VLA is far too slow to run at the robot's control rate. What is the standard fix?",
      options: [
        "Slow the whole control loop down to the VLA's rate",
        "Run the VLA at 1 kHz on the onboard computer",
        "Let the VLA emit chunks or subgoals that a fast controller tracks",
      ],
      answer: 2,
      why: "The standard resolution is hierarchical: the VLA runs slowly and a fast conventional controller tracks its output at full rate.",
    },
    {
      prompt: "A VLA's inference cannot be made any faster, and the robot pauses each time it computes the next chunk. What stops the pausing?",
      options: [
        "Asynchronous execution",
        "Quantization",
        "Caching the vision encoder",
        "Distillation to a smaller action expert",
      ],
      answer: 0,
      why: "Running inference asynchronously lets the robot keep moving through the current chunk while the next one is computed.",
    },
    {
      prompt: "When is caching the vision encoder across steps a sensible trade, per the lesson?",
      options: [
        "When the task is contact-rich and needs fast reactions",
        "When the scene changes slowly between steps",
        "When the camera itself is moving quickly",
      ],
      answer: 1,
      why: "Encoder caching buys latency at some cost in accuracy or responsiveness. It suits scenes that change slowly, not fast reactive contact work.",
    },
  ],
  "vla-limits": [
    {
      prompt: "A VLA handles new phrasings and new objects well. It is then given a much heavier version of a familiar object. What does the lesson predict?",
      options: [
        "It copes, because object generalization also covers mass",
        "Performance drops sharply, because new dynamics are its weak spot",
        "It refuses the task, because the object is out of distribution",
      ],
      answer: 1,
      why: "Generalization is uneven. VLAs do well on novel phrasings and objects and degrade sharply on objects heavier, slipperier or softer than anything they were fine-tuned on.",
    },
    {
      prompt: "On a long multi-step task, a VLA finishes one step and then does it again. What does the lesson say is missing?",
      options: [
        "A larger vocabulary of action tokens",
        "More web data during pretraining",
        "A faster low-level tracking controller",
        "An explicit way to track progress",
      ],
      answer: 3,
      why: "Without an explicit mechanism for tracking progress, a policy can repeat a step or skip one and carry on confidently.",
    },
    {
      prompt: "Why does the lesson say an independent safety layer beneath a VLA is not optional?",
      options: [
        "Its opaque internals resist the verification safety demands",
        "VLAs are always too slow to stop the robot in time on their own",
        "A safety layer raises task success rates on long-horizon tasks",
        "The VLA cannot output continuous actions without one underneath",
      ],
      answer: 0,
      why: "A model that maps to continuous actions through an opaque internal representation resists the verification you would demand of any safety-relevant controller.",
    },
  ],
  "embodied-reasoning": [
    {
      prompt: "What does hierarchical inference mean in this lesson?",
      options: [
        "The model maps image and instruction straight to motion in one pass",
        "Several policies vote, and the most common action is executed",
        "It plans in words first, then a second stage turns each step into motion",
        "A slow planner hands joint targets to a learned torque controller",
      ],
      answer: 2,
      why: "The model first reasons in natural language about what needs doing and in what order. A second stage then turns each step into motion.",
    },
    {
      prompt: "Why do long-horizon tasks benefit most from reasoning first?",
      options: [
        "The plan becomes explicit, so progress can be inspected",
        "Reasoning in words gives the robot better contact control",
        "The motion stage can then run at a much higher rate",
      ],
      answer: 0,
      why: "Early VLAs had nothing that tracked progress or thought ahead. An explicit plan fixes that and makes failures easier to diagnose.",
    },
    {
      prompt: "A robot states a perfect step-by-step plan for folding a shirt, then fumbles the fold. What does the lesson say this shows?",
      options: [
        "The plan must have been wrong, since good plans fold well",
        "The model needs more web data to understand shirts",
        "The hierarchy needs a third reasoning stage between plan and motion",
        "Reasoning in words does not create physical skill",
      ],
      answer: 3,
      why: "A model can describe folding a shirt perfectly and still lack the contact control to do it. Reasoning is not dexterity.",
    },
  ],
};
