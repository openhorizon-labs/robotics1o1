import type { Pathway } from "@/lib/types";
import { ref } from "../refs";

export const armBuilding: Pathway = {
  slug: "arm-building",
  title: "Build a robot arm",
  job: "A working manipulator, from frames on paper to a scripted pick",
  blurb:
    "An arm is the classic first robot for a reason: it exercises everything — geometry, dynamics, hardware, control — on a machine that fits on a desk. This route gets the mathematics in place first, because assembling an arm is a weekend but debugging one without kinematics is a career. It ends with the arm picking something up on purpose.",
  stages: [
    {
      title: "Describe the machine",
      goal: "Write down where every part of an arm is, in any frame, without guessing signs.",
      steps: [
        {
          id: "frames",
          title: "Frames, rotations, and transforms",
          detail:
            "The bookkeeping that everything else stands on. Most strange arm bugs — mirrored motions, flipped grippers — are one of these lessons half-learned.",
          kind: "learn",
          lessons: [
            "coordinate-frames",
            "rotations",
            "homogeneous-transforms",
            "transform-trees",
          ],
        },
      ],
    },
    {
      title: "Kinematics you will use daily",
      goal: "Go from joint angles to tool pose and back, and know where that mapping breaks.",
      steps: [
        {
          id: "dof-fk",
          title: "Degrees of freedom and forward kinematics",
          detail:
            "Counting what the arm can do, then computing where the tool is. The worked two-link example here is the template for your real arm's FK.",
          kind: "learn",
          lessons: ["degrees-of-freedom", "forward-kinematics"],
        },
        {
          id: "jacobian-ik",
          title: "The Jacobian and inverse kinematics",
          detail:
            "The two tools you will call in every control cycle: velocities through the Jacobian, poses through IK, plus the honesty about multiple answers.",
          kind: "learn",
          lessons: ["the-jacobian", "inverse-kinematics"],
        },
        {
          id: "singularities",
          title: "Singularities",
          detail:
            "Where IK explodes and the arm loses a direction. You will meet one on real hardware within the first hour, so meet it on paper first.",
          kind: "learn",
          lessons: ["singularities"],
        },
      ],
    },
    {
      title: "Make it physical",
      goal: "An assembled arm whose joints hold position and report honest angles.",
      steps: [
        {
          id: "joints",
          title: "Joints: motors, encoders, position control",
          detail:
            "Enough actuation theory to run bought servos well. If you want to build the joints themselves, that is its own pathway — Build an actuator.",
          kind: "learn",
          lessons: ["motors-and-gearing", "encoders", "pid-position-control"],
        },
        {
          id: "assemble",
          title: "Assemble an open-source arm",
          detail:
            "The SO-101 is cheap, printable, and the reference platform for the imitation-learning world you may want to join later. Build it, wire it, and home every joint.",
          kind: "build",
          sources: [ref.so101, ref.lerobot],
        },
        {
          id: "fk-on-hardware",
          title: "Verify FK against a tape measure",
          detail:
            "Command a pose, compute where the tool should be, measure where it is. Millimetres of disagreement here are geometry errors that no amount of tuning will fix later.",
          kind: "build",
        },
      ],
    },
    {
      title: "Motion worth watching",
      goal: "Smooth, bounded trajectories instead of jumps between IK solutions.",
      steps: [
        {
          id: "trajectories",
          title: "Trajectories and time parameterization",
          detail:
            "Waypoints are not motion. This is where velocity and acceleration limits become part of the plan instead of a surprise.",
          kind: "learn",
          lessons: ["trajectories"],
        },
        {
          id: "collision",
          title: "Collision checking",
          detail:
            "The arm must not hit the table, the camera mast, or itself. Cheaper to learn here than at the hardware store.",
          kind: "learn",
          lessons: ["collision-checking"],
        },
        {
          id: "teach-replay",
          title: "Teach-and-replay, then Cartesian moves",
          detail:
            "First record and replay joint-space motions by hand. Then drive the tool in straight lines through your own IK. The second one is the graduation exam for stage two.",
          kind: "build",
          sources: [ref.so101],
        },
      ],
    },
    {
      title: "Pick something up",
      goal: "A scripted pick-and-place that works more often than it fails.",
      steps: [
        {
          id: "grasping",
          title: "Grasp synthesis",
          detail:
            "Why grasps fail, in the language of wrenches and friction cones — so your gripper's failures stop looking random.",
          kind: "learn",
          lessons: ["grasping"],
        },
        {
          id: "see-the-object",
          title: "Camera, calibration, and object pose",
          detail:
            "The minimum perception for a deliberate pick: know your camera, know where it sits relative to the arm, and estimate the object's pose.",
          kind: "learn",
          lessons: ["camera-models", "hand-eye-calibration", "pose-estimation"],
        },
        {
          id: "first-pick",
          title: "The scripted pick",
          detail:
            "One object, one bin, twenty attempts, and a tally. The score matters less than the failure notes — they are the syllabus for everything you learn next.",
          kind: "build",
          sources: [ref.mitManip],
        },
      ],
    },
  ],
};
