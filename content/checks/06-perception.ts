import type { ModuleChecks } from "@/lib/types";

export const perception: ModuleChecks = {
  "camera-models": [
    {
      prompt: "A single calibrated camera sees a mug at one pixel. What does that pixel tell you about where the mug is?",
      options: [
        "Its full 3D position, since the intrinsics are known",
        "How far away it is, but not which way it lies",
        "Which way it lies, but not how far away",
        "Nothing, until it is undistorted",
      ],
      answer: 2,
      why: "Inverting the pinhole model turns a pixel into a ray: a direction, not a position. Depth needs a second view, a depth sensor, or an assumption about the scene.",
    },
    {
      prompt: "You skip lens calibration. Where in the image will pose estimates be most biased?",
      options: [
        "Near the principal point at the centre",
        "Toward the edges of the frame",
        "Evenly across the image",
      ],
      answer: 1,
      why: "Radial distortion curves straight lines near the edges. Without calibrating it out, the bias in pose estimates grows toward the image edges.",
    },
    {
      prompt: "After calibrating a camera, you refocus the lens for a closer workspace. What happens to the calibration?",
      options: [
        "It is no longer valid and must be redone from scratch",
        "It still holds, because the lens itself is unchanged",
        "It improves, because the objects are now sharper",
        "Only the distortion coefficients remain valid",
      ],
      answer: 0,
      why: "Calibration is per lens and per focus setting. Refocusing invalidates it.",
    },
  ],
  "depth-and-point-clouds": [
    {
      prompt: "A stereo pair gives about 6 mm of depth error at 1 m. Roughly what error should you expect at 3 m with the same cameras?",
      options: ["About 2 mm", "About 6 mm", "About 18 mm", "About 54 mm"],
      answer: 3,
      why: "Stereo depth error grows with the square of range. Tripling the distance makes it nine times worse, so about 54 mm.",
    },
    {
      prompt: "An active depth sensor returns a hole in part of the scene. Which surface is the most likely cause?",
      options: [
        "A matte cardboard box",
        "A polished metal part",
        "A painted grey wall",
      ],
      answer: 1,
      why: "Active depth sensors fail on specular, transparent, and very dark surfaces. Shiny metal is a classic place for the data to disappear.",
    },
    {
      prompt: "Why do most point-cloud pipelines begin with voxel downsampling, plane removal, or clustering?",
      options: [
        "These steps fill in the holes the sensor left behind",
        "They sort the points into a fixed order",
        "The raw cloud is slow and mostly irrelevant",
      ],
      answer: 2,
      why: "Working with the raw cloud is slow and dominated by parts you do not care about, so you reduce and segment it before doing anything expensive.",
    },
  ],
  "hand-eye-calibration": [
    {
      prompt: "In the hand–eye equations AX = XB, what does X stand for?",
      options: [
        "The robot's motion between two calibration poses",
        "The camera's observed motion of the target between poses",
        "The constant transform between the camera and the robot",
        "The pose of the fixed calibration target in the world",
      ],
      answer: 2,
      why: "A is the robot's motion and B the camera's observed motion. X is the constant unknown between them, which is what calibration recovers.",
    },
    {
      prompt: "You collect fifteen calibration poses, but the robot only slides the camera around without rotating it. What is the likely result?",
      options: [
        "A confident but wrong transform",
        "An accurate transform, since fifteen poses is plenty",
        "A solver error, so the problem is noticed straight away",
      ],
      answer: 0,
      why: "Poses that differ only in translation leave the problem under-constrained, and the solver can return a confident wrong answer. You need large, varied rotations about different axes.",
    },
    {
      prompt: "The hand–eye solver returns a transform without any error. What should you do before trusting it?",
      options: [
        "Nothing, since a returned solution is a valid one",
        "Re-run it with fewer poses to confirm the answer",
        "Inspect the reprojection residual before shipping it",
        "Add more poses that only change position",
      ],
      answer: 2,
      why: "A solver returning is not proof of a good answer. Inspect the residual before shipping the transform.",
    },
  ],
  "pose-estimation": [
    {
      prompt: "ICP fits a CAD model to a point cloud and returns a pose that is clearly wrong, without complaint. What is the most likely cause?",
      options: [
        "The object had too much surface texture for ICP",
        "A poor initial guess for the pose",
        "The CAD model was too detailed",
      ],
      answer: 1,
      why: "ICP and PnP are precise when they converge but fail quietly when initialisation is poor. They need a rough pose to start from.",
    },
    {
      prompt: "What does the lesson describe as the usual practical pose-estimation stack?",
      options: [
        "Geometric refinement first, then a learned detector to check the result",
        "A learned estimator alone, since it already copes with clutter",
        "ICP alone, started from an arbitrary pose",
        "A learned coarse pose, then geometric refinement and a confidence check",
      ],
      answer: 3,
      why: "Learned detectors are robust to clutter and give a coarse pose. Geometric refinement adds the last few millimetres, and a confidence check comes before the gripper commits.",
    },
    {
      prompt: "A robot must estimate the pose of a plain cylindrical can. What should the pipeline expect?",
      options: [
        "Its rotation about its own axis is ambiguous by definition",
        "A unique pose, as long as the camera is calibrated",
        "Ambiguity only when the can is partly hidden",
      ],
      answer: 0,
      why: "Symmetric objects have ambiguous pose by definition. The pipeline has to handle that explicitly.",
    },
  ],
  "visual-servoing": [
    {
      prompt: "The camera's calibration has drifted slightly. Why can image-based visual servoing still reach the target?",
      options: [
        "It re-calibrates the camera intrinsics on every control cycle",
        "It closes the loop on the image itself",
        "It converts the image error to a Cartesian pose error first",
        "It switches to joint encoders when close to the goal",
      ],
      answer: 1,
      why: "Visual servoing drives the image error to zero directly. Calibration error that would bias a pose estimate largely cancels as the robot converges.",
    },
    {
      prompt: "Which servoing scheme gives clean straight-line motion but inherits every calibration mistake?",
      options: [
        "Image-based servoing",
        "Hybrid image-and-position servoing",
        "Position-based servoing",
      ],
      answer: 2,
      why: "Position-based servoing converts to a Cartesian error first. That gives clean motion but carries calibration error with it.",
    },
    {
      prompt: "What is the interaction matrix in visual servoing?",
      options: [
        "A Jacobian relating feature velocity to camera velocity",
        "The camera's intrinsics matrix of focal lengths and centre",
        "The hand–eye transform between the camera and the arm",
        "A covariance describing noise in the feature positions",
      ],
      answer: 0,
      why: "It maps camera velocity to feature velocity, so it is a Jacobian, and singularities apply to it too.",
    },
  ],
};
