import type { ModuleChecks } from "@/lib/types";

export const frames: ModuleChecks = {
  "coordinate-frames": [
    {
      prompt: "A teammate reports that the cup is at (0.4, 0.1, 0.8). What is missing before that number is usable?",
      options: [
        "The frame it is measured from",
        "The units the robot uses internally",
        "A fourth number for the cup's orientation",
        "The timestamp of the camera image",
      ],
      answer: 0,
      why: "A position is three numbers plus a frame. The same cup has different coordinates from the base, the camera, and the table.",
    },
    {
      prompt: "Why does the lesson recommend names like p_base_cup?",
      options: [
        "ROS rejects variables without a frame suffix",
        "When transforms are chained, matching frame names cancel, so a mismatch is visible before running anything",
        "It makes the code run faster because the frame is resolved at compile time",
      ],
      answer: 1,
      why: "Putting the frame in the name turns a frame error into something you can see on the page: names that should cancel and do not.",
    },
    {
      prompt: "Data from a camera usually arrives with which axis pointing forward?",
      options: ["x", "y", "z"],
      answer: 2,
      why: "Cameras use a z-forward convention, while ROS bodies use right-handed, z-up axes. Expect to convert between them.",
    },
  ],
  rotations: [
    {
      prompt: "What is the failure called when two of the three Euler-angle axes line up and a direction of control is lost?",
      options: ["Singularity drift", "Gimbal lock", "Frame aliasing", "Quaternion flip"],
      answer: 1,
      why: "At some orientations two Euler axes align and one direction of rotation disappears. That is gimbal lock.",
    },
    {
      prompt: "Which representation does the lesson suggest for storing and blending orientations?",
      options: ["Euler angles", "Rotation matrices", "Quaternions"],
      answer: 2,
      why: "Quaternions have no ordering confusion and no gimbal lock, and they blend smoothly. Matrices are for computing; Euler angles are for display.",
    },
    {
      prompt: "You need the orientation halfway between two poses. What should you do?",
      options: [
        "Average the four quaternion numbers one by one",
        "Average the roll, pitch and yaw angles",
        "Use slerp to blend the two orientations",
        "Average the two rotation matrices entry by entry",
      ],
      answer: 2,
      why: "Averaging orientations number by number gives invalid or wrong results. Slerp blends rotations properly.",
    },
  ],
  "homogeneous-transforms": [
    {
      prompt: "In a 4×4 homogeneous transform, where does the translation sit?",
      options: [
        "In the bottom row",
        "In the top-left 3×3 block",
        "In the last column",
        "On the diagonal",
      ],
      answer: 2,
      why: "The rotation fills the top-left 3×3 block, the translation is the last column, and the bottom row is 0 0 0 1.",
    },
    {
      prompt: "What is the recommended way to invert a homogeneous transform?",
      options: [
        "Call a general-purpose matrix inverse",
        "Transpose the rotation block and apply it to the translation",
        "Negate every entry of the matrix",
      ],
      answer: 1,
      why: "The inverse has a closed form: transpose the rotation and use it to undo the translation. It is exact and takes two lines.",
    },
    {
      prompt: "Once you can chain homogeneous transforms, which robotics computation do you already have?",
      options: ["Forward kinematics", "Inverse kinematics", "Trajectory optimisation", "Sensor calibration"],
      answer: 0,
      why: "Walking from the base to the tool and multiplying one transform per joint is forward kinematics.",
    },
  ],
  "transform-trees": [
    {
      prompt: "Why is a robot's frames stored as a tree rather than as every pair of frames?",
      options: [
        "Trees take less memory than matrices",
        "Each frame knows only its parent, so any frame-to-frame question becomes a walk through a shared ancestor",
        "ROS cannot store more than one transform per frame",
      ],
      answer: 1,
      why: "Storing every pair would be huge. With one parent per frame and no loops, every path between two frames is unique and easy to compute.",
    },
    {
      prompt: "A camera image arrived 40 ms ago and the arm has moved since. What question should the transform system answer?",
      options: [
        "Where the tool is right now",
        "Where the tool was when that image was taken",
        "Where the tool will be 40 ms from now",
      ],
      answer: 1,
      why: "Every transform and every query carries a timestamp, so you can ask where things were at the moment the data was captured.",
    },
    {
      prompt: "A sensor is bolted rigidly to a link. How should its transform be published?",
      options: [
        "Once, because it never moves relative to the link",
        "Continuously, at the camera frame rate",
        "Only when the link moves",
        "By two publishers, for redundancy",
      ],
      answer: 0,
      why: "A rigid mount never changes, so it is published once. Two publishers for the same link is a classic, nearly invisible bug.",
    },
  ],
};
