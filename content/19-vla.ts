import type { Module } from "@/lib/types";
import { ref } from "./refs";

export const vla: Module = {
  key: "vla",
  title: "Vision-language-action",
  job: "Generalist policies that take instructions",
  level: "frontier",
  prereqs: ["imitation"],
  lessons: [
    {
      slug: "vla-idea",
      title: "What a VLA model is",
      minutes: 16,
      summary:
        "Putting a vision-language model in the control loop, and what that buys.",
      body: [
        "A vision-language-action model takes an image and a natural-language instruction and outputs robot actions. The architecture is usually a pretrained vision-language model with an action head attached, and the reason to build it that way is transfer: the internet-scale pretraining already encodes what a mug is, what “on the left” means, and what a drawer looks like half open. Robot data alone could never teach that, because nobody will ever collect internet-scale robot data.",
        "The payoff is semantic generalization — following instructions phrased in new ways, and handling objects never seen in demonstrations. The cost is that the model is large, so inference is slow relative to a control loop, and its physical competence is bounded by the robot data it was fine-tuned on. A [[VLA]] that has never seen a deformable object does not become good at cloth because it can describe cloth.",
      ],
      keyIdeas: [
        "Image plus instruction in, robot actions out.",
        "Built on pretrained VLMs so internet-scale semantics transfer to robotics.",
        "Generalizes over language and objects far better than task-specific policies.",
        "Semantic knowledge is not physical skill. Contact competence comes from robot data.",
      ],
      practice:
        "Phrase one task three different ways and consider which a task-specific policy would fail.",
      sources: [ref.vlaSurvey, ref.geminiRobotics, ref.robotLearningTutorial],
    },
    {
      slug: "vla-lineage",
      title: "The lineage: RT-1, RT-2, and open models",
      minutes: 18,
      summary:
        "How the field got here, and what each step actually contributed.",
      body: [
        "RT-1 established that a single [[transformer]] trained on a large, diverse robot dataset could execute many language-conditioned manipulation tasks, and that the diversity of the data mattered more than its sheer quantity. RT-2 then made the key move of building on a vision-language model pretrained on web data and expressing actions as tokens the model already knew how to emit, which transferred semantic generalization into control.",
        "Open models followed and are what most people can actually build on. OpenVLA released weights and training recipes for a competitive VLA, making [[fine-tuning]] on your own robot a normal engineering task rather than a research programme. The π0 family pushed toward [[flow-matching]] action generation for higher-frequency, more dexterous control. Treat this as a moving lineage rather than a fixed leaderboard — verify current capabilities against sources rather than assuming today's ordering holds.",
      ],
      keyIdeas: [
        "RT-1: scale and diversity of robot data enable multi-task language-conditioned control.",
        "RT-2: build on a web-pretrained VLM and emit actions as tokens.",
        "OpenVLA: open weights and recipes made fine-tuning practical outside big labs.",
        "π0 and successors target higher-frequency, more dexterous action generation.",
      ],
      practice:
        "Read the abstract of one VLA paper and identify what it claims to add over the previous one.",
      sources: [ref.vlaSurvey, ref.openpi, ref.robotLearningTutorial],
    },
    {
      slug: "action-representation",
      title: "Representing actions for a language model",
      minutes: 18,
      summary:
        "The interface problem: a [[transformer]] emits tokens, a robot needs torques.",
      body: [
        "The bridge between a language model and a robot is how actions are encoded. Discretization bins each action dimension into a fixed vocabulary so actions become ordinary tokens the model emits autoregressively — simple, and it reuses the pretrained head, but resolution is capped by the bin count and each dimension is predicted somewhat independently. Continuous heads regress actions directly, preserving precision but giving up the pretrained output machinery.",
        "Generative heads sit between: a diffusion or [[flow-matching]] head conditioned on the VLM's representation produces a whole action chunk at once, keeping multimodality and coordination across dimensions. Whatever the encoding, the action space itself is a decision — joint positions, end-effector deltas, or target poses each change what the model must learn and how well it transfers across robots. End-effector deltas transfer across embodiments better than joint commands, which is why [[cross-embodiment]] work tends to use them.",
      ],
      keyIdeas: [
        "Discrete tokens reuse the pretrained head; resolution is bounded by binning.",
        "Continuous regression keeps precision but discards the token machinery.",
        "Diffusion or flow heads emit coordinated chunks and keep multimodality.",
        "Action space choice (joint vs. end-effector) drives cross-robot transfer.",
      ],
      practice:
        "Compute the resolution you get binning a ±10 cm end-effector delta into 256 bins.",
      sources: [ref.vlaSurvey, ref.diffusionPolicy, ref.robotLearningTutorial],
    },
    {
      slug: "vla-inference",
      title: "Running a VLA in real time",
      minutes: 18,
      summary:
        "The deployment constraint that shapes every architectural choice.",
      body: [
        "A billion-parameter model cannot run at 1 kHz on a robot's onboard computer, and a manipulation policy that thinks at 3 Hz will be visibly hesitant. This is the practical wall VLA work keeps hitting, and the survey literature names [[real-time|real-time]] inference as a leading limitation. The standard resolution is hierarchical: the VLA runs slowly and emits action chunks or subgoals, while a fast conventional controller tracks them at full rate.",
        "The rest is systems engineering with real consequences: quantization, [[distillation]] to a smaller action expert, caching the vision encoder across steps when the scene is slow-moving, and asynchronous execution so the robot keeps moving through the current chunk while the next is being computed. Every one of these trades accuracy or responsiveness for latency, and the right operating point depends on whether your task is contact-rich and reactive or slow and deliberate.",
      ],
      keyIdeas: [
        "Real-time inference is the leading practical limitation on [[VLA]] deployment.",
        "Hierarchy is the standard fix: slow policy, fast tracking controller.",
        "Quantization, distillation, and encoder caching each buy latency for accuracy.",
        "Run inference asynchronously so the robot moves while the next chunk computes.",
      ],
      practice:
        "Measure your policy's end-to-end latency and compare it to the time your task allows for a correction.",
      sources: [ref.vlaSurvey, ref.groot, ref.lerobot],
    },
    {
      slug: "vla-limits",
      title: "Where VLAs currently fail",
      minutes: 16,
      summary:
        "An honest accounting, because the demos do not show these.",
      body: [
        "Generalization is uneven. VLAs handle novel phrasings and novel object instances well, and degrade sharply on novel dynamics — an object that is heavier, more slippery, or more deformable than anything in the [[fine-tuning]] data. Long-horizon tasks compound this: without an explicit mechanism for tracking progress, a policy can complete a step and then repeat it, or skip one and continue confidently.",
        "There are also open problems that are not about capability. Safety assurance is unresolved: a model that outputs continuous actions from an opaque internal representation resists the verification you would demand of any other safety-relevant controller, which is why a hard, independent safety layer beneath the policy is not optional. Dataset bias, grounding failures, and brittle behaviour under [[distribution shift]] round out the list that the current survey literature identifies as unsolved.",
      ],
      keyIdeas: [
        "Strong on language and object generalization, weak on unseen dynamics.",
        "Long-horizon tasks need explicit progress tracking; policies repeat or skip steps.",
        "Learned policies resist verification. Keep an independent safety layer beneath.",
        "Dataset bias and distribution shift remain open, actively researched problems.",
      ],
      practice:
        "Take a working policy and change one object's mass substantially. Record what happens.",
      sources: [ref.vlaSurvey, ref.robotLearningTutorial],
    },
    {
      slug: "embodied-reasoning",
      title: "Robots that think before acting",
      minutes: 18,
      summary:
        "A recent shift: reasoning in words first, then moving.",
      body: [
        "Early [[VLA]] models mapped an image and an instruction straight to motion. That works for short tasks and struggles with anything requiring several steps, because nothing in the model tracks progress or thinks ahead. A major direction as of 2025, visible in Google DeepMind's Gemini Robotics 1.5 and its embodied-reasoning sibling, is [[hierarchical inference]]: the model first reasons in natural language about what needs doing and in what order, then a second stage turns each step into motion. The robot can explain its plan, which also makes failures far easier to diagnose.",
        "This brings genuinely new abilities. A robot can be asked to sort recycling according to local rules it must look up, use a tool it was not explicitly trained on, or notice that a step failed and revise the plan. Physical Intelligence's π0.5 also predicts a subtask in words before acting, and leans hard on the data side, training on a mixture of robot demonstrations, web data and verbal instructions to reach [[open-world generalization]] in homes it has never entered. The honest caveat is that reasoning in words does not create physical skill. A model can describe folding a shirt perfectly and still lack the contact control to do it.",
      ],
      keyIdeas: [
        "[[hierarchical inference]]: reason about the plan in words, then generate motion.",
        "Long-horizon tasks improve most, because the plan is now explicit and inspectable.",
        "[[open-world generalization]] is the target: new homes, new objects, new phrasing.",
        "Reasoning is not dexterity. Describing a task and performing it remain different.",
      ],
      practice:
        "Give a robot a task needing three steps and check whether it can state the order before moving.",
      sources: [ref.geminiRobotics15, ref.pi05, ref.pi05Blog],
    },
  ],
};
