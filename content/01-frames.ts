import type { Module } from "@/lib/types";
import { ref } from "./refs";

export const frames: Module = {
  key: "frames",
  title: "Frames",
  job: "Where things are",
  level: "foundations",
  prereqs: [],
  lessons: [
    {
      slug: "coordinate-frames",
      title: "Coordinate frames",
      minutes: 10,
      summary:
        "Every number in robotics is measured from somewhere. Naming that somewhere is job one.",
      body: [
        "A position on its own means nothing. Say the cup is at (0.4, 0.1, 0.8) and those numbers are useless until you say what they are measured from. The robot's base? The camera? The table? Each gives different numbers for the same cup. That starting point is called a [[frame]].",
        "Many robot bugs look like maths errors but are really frame errors. Both numbers are correct. They just describe different starting points. The habit that saves you is putting the frame in the variable name. Write p_base_cup and you read it as the cup, measured from the base. Later, when you chain these together, matching frame names cancel out and whatever is left tells you what you actually computed. If they do not cancel, you have a bug, and you can see it before running anything.",
      ],
      keyIdeas: [
        "A position is three numbers plus a [[frame]]. Without the frame it means nothing.",
        "Frames attach to things: the base, each link, the tool, each sensor, the world.",
        "Name variables so mistakes become visible when you chain transforms.",
        "ROS uses right-handed, z-up axes. Cameras use z-forward. Expect to convert.",
      ],
      practice:
        "List every [[frame]] on a robot you know, and say which one your camera data arrives in.",
      figure: "frames",
      sources: [ref.cs223a, ref.modernRobotics],
    },
    {
      slug: "rotations",
      title: "Three ways to write a rotation",
      minutes: 20,
      summary:
        "[[rotation matrix|Rotation matrices]], [[Euler angles]], and [[quaternion|quaternions]]. Each breaks differently.",
      body: [
        "A [[rotation matrix]] is a 3×3 grid of numbers. It is never ambiguous, and combining two rotations is just multiplication. It spends nine numbers describing something that only needs three, and rounding error slowly makes it invalid, so you re-normalise it now and then.",
        "[[Euler angles]] are three angles you can say out loud, like roll, pitch and yaw. That is why interfaces use them, and it is also why they keep causing trouble. They depend on the order you apply them, which you must state. Worse, at some orientations two of the three axes line up and you lose a direction of control. That failure is called [[gimbal lock]].",
        "A [[quaternion]] uses four numbers and has neither problem: no ordering confusion and no [[gimbal lock]]. The cost is that nobody can look at four numbers and picture the rotation. So use each where it is strongest. Store and blend orientations as [[quaternion|quaternions]], compute with matrices, and show [[Euler angles]] only on screen where a person is reading them.",
      ],
      keyIdeas: [
        "[[rotation matrix|Rotation matrices]] are unambiguous and chain cleanly, but drift and need re-normalising.",
        "[[Euler angles]] read easily, depend on order, and hit [[gimbal lock]].",
        "[[quaternion|Quaternions]] never lock up and blend smoothly, but are unreadable by eye. q and −q are the same rotation.",
        "Never average orientations number by number. Use [[slerp]], which blends properly.",
      ],
      practice:
        "Turn a [[quaternion]] into a [[rotation matrix]] and back, and check you land on ±q.",
      sources: [ref.cs223a, ref.modernRobotics, ref.cs223aVideo],
    },
    {
      slug: "homogeneous-transforms",
      title: "Homogeneous transforms",
      minutes: 14,
      summary:
        "One 4×4 matrix that rotates and moves in a single step.",
      body: [
        "Rotating something and then moving it are two separate operations, and doing them in the wrong order gives the wrong answer. The fix is a [[homogeneous transform]]: pack both into one 4×4 matrix. The rotation sits in the top-left 3×3 block, the translation sits in the last column, and the bottom row is 0 0 0 1. Now chaining two of them is a single multiplication, and getting the order quietly wrong becomes impossible.",
        "Undoing one has a shortcut worth knowing. Do not ask a solver to invert the matrix the slow general way. Transpose the rotation block and apply it to the translation, which is exact and takes two lines. And once you can chain these, you already have [[forward kinematics]]: walk from the robot's base to its tool, multiplying one transform per joint.",
      ],
      keyIdeas: [
        "A [[homogeneous transform]] holds rotation and translation in one 4×4 matrix.",
        "Chaining is multiplication, and adjacent frame names cancel.",
        "The inverse has a closed form. Never use a general matrix inverse for it.",
        "A 4×4 not in this exact shape is not a rigid transform. Check before trusting it.",
      ],
      practice:
        "Chain two [[homogeneous transform|transforms]] by hand and check the [[frame]] names cancel.",
      sources: [ref.cs223a, ref.modernRobotics],
    },
    {
      slug: "transform-trees",
      title: "Transform trees",
      minutes: 12,
      summary:
        "A robot has dozens of [[frame|frames]] and they all move. Here is how to track them.",
      body: [
        "You could store the relationship between every pair of frames, but that is a huge number of pairs. Instead store a tree. Each frame knows its parent and how to reach it, so any frame-to-frame question becomes a walk up to the shared ancestor and back down. ROS calls this [[tf]], but the idea is older and will outlast it.",
        "The part people underestimate is time. Your camera image arrived 40 milliseconds ago and the arm has moved since. So the real question is not where the tool is, but where the tool was when that image was taken. That means every transform carries a timestamp and every query carries one too. A system that ignores time will place objects confidently in the wrong spot, and the error grows with speed.",
      ],
      keyIdeas: [
        "One parent per [[frame]] and no loops, so every path between frames is unique.",
        "Every transform carries a timestamp, and so does every query.",
        "A sensor bolted to a link never moves relative to it. Publish that once, not continuously.",
        "Two publishers for the same link is a classic bug and nearly invisible.",
      ],
      practice:
        "Draw the [[tf|transform tree]] from the world, down through the robot, to one fingertip.",
      sources: [ref.mitManip, ref.penn],
    },
  ],
};
