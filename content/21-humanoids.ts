import type { Module } from "@/lib/types";
import { ref } from "./refs";

export const humanoids: Module = {
  key: "humanoids",
  title: "Humanoids",
  job: "One body, many tasks",
  level: "frontier",
  prereqs: ["locomotion", "vla"],
  lessons: [
    {
      slug: "why-humanoids",
      title: "The case for and against humanoids",
      minutes: 14,
      summary:
        "A design argument worth being able to make in both directions.",
      body: [
        "The argument for is environmental: the built world already fits human bodies. Door handles, stair risers, tool grips, and worktop heights were all designed around one morphology, so a robot with that morphology needs no facility redesign and can, in principle, do many jobs rather than one. The second argument is about data — human demonstration video is abundant, and a human-shaped robot is the embodiment it maps onto most directly.",
        "The argument against is engineering honesty. Legs are strictly harder than wheels for flat floors, two arms are harder to control than one, and every additional degree of freedom costs reliability, power, and money. A wheeled base with one arm beats a humanoid at almost any specific task you can name. The humanoid bet is not that it wins any given task; it is that generality eventually beats a fleet of specialists — a bet about economics and about learning, not about mechanics.",
      ],
      keyIdeas: [
        "The environment is already human-shaped; that is the strongest argument for.",
        "Human demonstration data maps most directly onto a human-shaped robot.",
        "For any single task, a simpler specialized machine almost always wins.",
        "The bet is on generality and data, not on mechanical superiority.",
      ],
      practice:
        "Pick a task you would automate and design the simplest machine that does it. Compare to a humanoid.",
      sources: [ref.groot, ref.isaac],
    },
    {
      slug: "humanoid-control-stack",
      title: "The humanoid control stack",
      minutes: 20,
      summary:
        "How thirty-odd joints get coordinated, and where learning enters.",
      body: [
        "A humanoid runs the layered structure from the locomotion part, scaled up. At the bottom, joint-level controllers close torque loops at around a kilohertz. Above them, a whole-body controller solves a [[quadratic program]] each cycle for torques that satisfy balance, contact, and task objectives simultaneously. Above that, an [[MPC]] layer plans centre-of-mass motion and contact schedule over roughly a second. Manipulation targets enter as additional tasks in the same QP, which is how carrying something while walking is expressed.",
        "Learning has largely replaced the middle of this stack for locomotion. An RL policy trained in massively parallel simulation, then transferred with [[domain randomization]], now outperforms hand-tuned controllers on rough terrain and recovers from disturbances no template model anticipated. Manipulation is moving the same way, more slowly, because contact-rich behaviour is harder to simulate faithfully than walking is.",
      ],
      keyIdeas: [
        "Layers: joint torque control, whole-body QP, MPC, then task planning.",
        "Manipulation objectives enter the same QP as balance, with lower priority.",
        "RL policies have displaced hand-tuned locomotion controllers on rough terrain.",
        "Manipulation lags because its contact dynamics simulate less faithfully.",
      ],
      practice:
        "For a humanoid carrying a box downstairs, name which layer handles which part.",
      sources: [ref.mitUnder, ref.isaac, ref.groot],
    },
    {
      slug: "generalist-foundation-models",
      title: "Generalist robot foundation models",
      minutes: 18,
      summary:
        "One model, many robots, many tasks — the current organizing ambition.",
      body: [
        "The generalist thesis is that a single large model pretrained across many robots, tasks, and data sources will outperform per-task policies once fine-tuned, exactly as happened in language and vision. NVIDIA's Isaac GR00T is a prominent open effort aimed at humanoids specifically, released with a pretrained [[foundation model]] plus the simulation and data-generation tooling to adapt it — a recognition that the model alone is not the product.",
        "What makes this plausible is that robot pretraining data can be pooled from sources that need not match your robot: teleoperation on other platforms, human video, and simulation. What makes it hard is that actions do not transfer the way perception does — the same intent maps to different joint commands on different bodies. Progress therefore depends heavily on shared action representations and adapters, which is where much of the current engineering effort sits.",
      ],
      keyIdeas: [
        "Pretrain broadly across robots and tasks, then fine-tune on your platform.",
        "GR00T pairs an open humanoid foundation model with simulation and data tooling.",
        "Perception transfers across embodiments; actions largely do not.",
        "Shared action spaces and per-robot adapters are the current bridge.",
      ],
      practice:
        "Describe what would have to be true for a policy trained on another arm to work on yours.",
      sources: [ref.grootPaper, ref.groot, ref.helix],
    },
    {
      slug: "cross-embodiment",
      title: "Cross-embodiment transfer",
      minutes: 16,
      summary:
        "Using data from bodies that are not yours, which is nearly all the data.",
      body: [
        "Almost all available demonstration data was collected on some other robot, or on no robot at all. Making it useful means abstracting away from the specific body. End-effector pose deltas transfer far better than joint commands, since two arms with different kinematics can both realize the same tool motion. Image observations transfer better still, provided the camera viewpoint is not wildly different.",
        "Human video is the largest pool and the hardest to use, because it has no action labels — you see the hand move but never the commanded torque. Approaches recover proxy actions by tracking hand pose and retargeting to the robot's gripper, which works for coarse motion and breaks down exactly where dexterity lives, at the fingertips. Treat [[cross-embodiment]] data as pretraining that buys you priors and coverage, then earn the last mile with real demonstrations on your own machine.",
      ],
      keyIdeas: [
        "End-effector deltas transfer across bodies far better than joint commands.",
        "Human video is abundant but has no action labels.",
        "Hand-pose retargeting recovers coarse actions and fails at fine dexterity.",
        "Use foreign data for priors and coverage; fine-tune on your own robot.",
      ],
      practice:
        "Take a human video of a task and write down what the action label would even be.",
      sources: [ref.egoVla, ref.openX, ref.grootPaper],
    },
  ],
};
