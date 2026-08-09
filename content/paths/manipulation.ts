import type { Pathway } from "@/lib/types";
import { ref } from "../refs";

export const manipulationPath: Pathway = {
  slug: "manipulation",
  title: "Grasp and manipulate",
  job: "Robots that pick, place, insert, and hand things over",
  blurb:
    "Manipulation is where robotics is hardest and worth the most: contact is discontinuous, friction is fickle, and every object is a new problem. This route assumes you can already drive an arm — the Build a robot arm pathway gets you there — and goes deep on the part that remains unsolved: touching the world on purpose. Most of it runs in Drake, the simulator built exactly for this material.",
  stages: [
    {
      title: "Contact, the honest version",
      goal: "Predict when a grasp holds and when it slides, before trying it.",
      steps: [
        {
          id: "contact",
          title: "Contact and friction",
          detail:
            "Friction cones and the awkward mechanics of two rigid bodies touching. Grasping is applied friction, so this comes first.",
          kind: "learn",
          lessons: ["contact-and-friction"],
        },
        {
          id: "grasping",
          title: "Grasp synthesis",
          detail:
            "Force closure, grasp quality, and why antipodal grasps keep winning. The lesson that turns gripper placement from vibes into analysis.",
          kind: "learn",
          lessons: ["grasping"],
        },
      ],
    },
    {
      title: "Control that can touch",
      goal: "Command forces, not just positions, so contact stops being a crash.",
      steps: [
        {
          id: "impedance",
          title: "Torque and impedance control",
          detail:
            "The enabling controller for every contact task in this pathway. If your arm cannot yield, insertion is a coin flip.",
          kind: "learn",
          lessons: ["impedance-control"],
        },
        {
          id: "contact-rich",
          title: "Contact-rich tasks",
          detail:
            "Insertion, wiping, and why these tasks resist planning: the state you need — contact configuration — is the one you cannot see.",
          kind: "learn",
          lessons: ["contact-rich-tasks"],
        },
      ],
    },
    {
      title: "Perception for picking",
      goal: "Find graspable geometry in a cluttered bin, not just a staged tabletop.",
      steps: [
        {
          id: "pose",
          title: "Object pose estimation",
          detail:
            "From point cloud to a frame the planner can grasp against — and what to do when the object has no CAD model.",
          kind: "learn",
          lessons: ["pose-estimation"],
        },
        {
          id: "bin-picking",
          title: "Bin picking and clutter",
          detail:
            "The industrial benchmark: occlusion, entanglement, and grasps chosen from what the camera can see rather than what a model promises.",
          kind: "learn",
          lessons: ["bin-picking"],
        },
        {
          id: "drake-pick",
          title: "Pick-and-place in Drake",
          detail:
            "Work through the manipulation course's clutter project: segment a bin, score antipodal grasps, execute. The exercises are the best manipulation homework anywhere, and they run on a laptop.",
          kind: "build",
          sources: [ref.drake, ref.mitClutter],
        },
      ],
    },
    {
      title: "Beyond the parallel gripper",
      goal: "Know what tactile sensing, soft hands, and mobility add, and what they cost.",
      steps: [
        {
          id: "tactile",
          title: "Tactile sensing and soft robots",
          detail:
            "Cameras cannot see inside a grasp. Touch is the missing sense, and softness is a way to make contact forgiving by construction.",
          kind: "learn",
          lessons: ["tactile-sensing"],
        },
        {
          id: "dexterous",
          title: "Dexterous hands",
          detail:
            "In-hand reorientation is the summit of manipulation. Know why it is hard and where learning has cracked it.",
          kind: "learn",
          lessons: ["dexterous-hands"],
          sources: [ref.visualDexterity],
        },
        {
          id: "mobile-manip",
          title: "Mobile manipulation",
          detail:
            "An arm on a base is more than the sum: the base extends the workspace but couples every reach to navigation error.",
          kind: "learn",
          lessons: ["mobile-manipulation"],
        },
      ],
    },
    {
      title: "Long horizons",
      goal: "Chain twenty manipulations into one task that survives its own mistakes.",
      steps: [
        {
          id: "tamp",
          title: "Task and motion planning",
          detail:
            "Set the table, clear the counter: symbolic plans over continuous motions. This is where manipulation meets classical AI planning.",
          kind: "learn",
          lessons: ["symbolic-planning", "tamp-integration"],
        },
        {
          id: "recover",
          title: "Long-horizon failure and replanning",
          detail:
            "The worked lesson on compounding success rates should permanently change how you promise demo reliability. Monitoring and replanning are how long tasks actually finish.",
          kind: "learn",
          lessons: ["long-horizon", "replanning"],
        },
      ],
    },
  ],
};
