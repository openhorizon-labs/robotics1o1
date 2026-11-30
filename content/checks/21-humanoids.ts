import type { ModuleChecks } from "@/lib/types";

export const humanoids: ModuleChecks = {
  "why-humanoids": [
    {
      prompt: "What does the lesson call the strongest argument for humanoid robots?",
      options: [
        "Legs are more efficient than wheels, even on flat floors",
        "A humanoid beats a specialist machine at most single tasks",
        "The built world already fits human bodies",
        "Two arms are simpler to control than one",
      ],
      answer: 2,
      why: "Door handles, stairs, tool grips and worktops were designed around one body shape. A robot with that shape needs no facility redesign.",
    },
    {
      prompt: "A warehouse needs one specific task automated on flat floors. How does a wheeled base with one arm compare with a humanoid?",
      options: [
        "The wheeled base will almost always win at that task",
        "The humanoid wins, because it is more general",
        "They come out about equal once learning is added",
      ],
      answer: 0,
      why: "A wheeled base with one arm beats a humanoid at almost any specific task. Every extra degree of freedom costs reliability, power and money.",
    },
    {
      prompt: "According to the lesson, what is the humanoid bet really about?",
      options: [
        "Mechanics: legs and hands outperforming simpler machines",
        "Economics and learning: generality beating a fleet of specialists",
        "Safety: human-shaped robots being easier to certify around people",
      ],
      answer: 1,
      why: "The bet is not that a humanoid wins any given task. It is that generality eventually beats a fleet of specialists, which is about economics and learning.",
    },
  ],
  "humanoid-control-stack": [
    {
      prompt: "Which layer of the humanoid stack finds torques that satisfy balance, contact and task objectives together each cycle?",
      options: [
        "The joint-level torque loops",
        "The whole-body controller",
        "The MPC layer planning centre-of-mass motion",
        "The task planner at the top of the stack",
      ],
      answer: 1,
      why: "The whole-body controller solves a quadratic program each cycle for torques that meet balance, contact and task objectives at once.",
    },
    {
      prompt: "A humanoid must carry a box while it walks. How does the lesson say the carrying is expressed?",
      options: [
        "As a separate arm controller that overrides balance when needed",
        "By pausing the walking gait whenever the arms need to move",
        "By retuning the joint torque loops for the extra mass",
        "As an extra task in the same whole-body QP as balance",
      ],
      answer: 3,
      why: "Manipulation targets enter as additional tasks in the same QP as balance, with lower priority. That is how carrying while walking is expressed.",
    },
    {
      prompt: "Learning has taken over the middle of the stack for locomotion faster than for manipulation. Why?",
      options: [
        "Contact-rich behaviour is harder to simulate faithfully than walking",
        "Manipulation has no use for reinforcement learning at all",
        "Locomotion policies need no domain randomization to transfer",
      ],
      answer: 0,
      why: "Locomotion policies are trained in simulation and transferred with domain randomization. Manipulation lags because its contact dynamics simulate less faithfully.",
    },
  ],
  "generalist-foundation-models": [
    {
      prompt: "What is the generalist thesis described in the lesson?",
      options: [
        "Each robot is best served by its own separate model, trained from scratch",
        "One model pretrained broadly, then fine-tuned, beats per-task policies",
        "A model trained only on your robot's data generalizes best",
      ],
      answer: 1,
      why: "The thesis is that a single large model pretrained across many robots, tasks and data sources will outperform per-task policies once fine-tuned.",
    },
    {
      prompt: "Data from other robots helps perception more than it helps actions. Why?",
      options: [
        "Other robots' cameras always see completely different scenes",
        "Action data is rarely recorded on other robots at all",
        "Pooled data has far too few examples to train any action head on reliably",
        "The same intent maps to different joint commands on different bodies",
      ],
      answer: 3,
      why: "Actions do not transfer the way perception does. The same intent becomes different joint commands on different bodies.",
    },
    {
      prompt: "Where does the lesson say much of the current engineering effort sits?",
      options: [
        "Shared action representations and per-robot adapters",
        "Larger vision encoders trained on more web images",
        "Better hand-written reward functions for each task",
      ],
      answer: 0,
      why: "Because actions do not transfer directly between bodies, progress depends on shared action representations and adapters.",
    },
  ],
  "cross-embodiment": [
    {
      prompt: "Two arms with different kinematics are to share demonstration data. Which action label transfers better between them?",
      options: [
        "Raw joint position commands",
        "End-effector pose deltas",
        "Joint torque commands",
      ],
      answer: 1,
      why: "Two arms with different kinematics can both realize the same tool motion, so end-effector deltas transfer far better than joint commands.",
    },
    {
      prompt: "Human video is the largest pool of demonstration data. What makes it the hardest to use?",
      options: [
        "Its action labels are too noisy to trust",
        "It cannot be stored alongside robot data",
        "It comes with no action labels at all",
        "Hands move too fast for cameras to track",
      ],
      answer: 2,
      why: "You see the hand move but never the commanded torque. Any action has to be recovered as a proxy.",
    },
    {
      prompt: "A team tracks human hand poses in video and retargets them to its gripper. Where does the lesson say this works and where does it fail?",
      options: [
        "It works for fine finger motion but fails for coarse arm motion",
        "It works only when the camera matches the robot's viewpoint exactly",
        "It works for coarse motion but fails at fingertip dexterity",
        "It fails everywhere, because human video has no value for robots",
      ],
      answer: 2,
      why: "Retargeting recovers coarse motion and breaks down exactly where dexterity lives, at the fingertips. Use such data for priors, then fine-tune on your own robot.",
    },
  ],
};
