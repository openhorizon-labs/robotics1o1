import type { ModuleChecks } from "@/lib/types";

export const multiViewGeometry: ModuleChecks = {
  "features-and-matching": [
    {
      prompt: "Why are feature descriptors designed to be invariant to scale, rotation, and lighting?",
      options: [
        "So descriptors take less memory",
        "So one point looks similar from a new viewpoint",
        "So matching never produces wrong pairs and RANSAC is unnecessary",
      ],
      answer: 1,
      why: "Correspondence means recognising one world point in two images. Invariance makes the same point produce a similar descriptor even when the view changes.",
    },
    {
      prompt: "You match features between two photos of a brick wall and get many confident but wrong pairs. What explains it?",
      options: [
        "Brick walls have no corners for the detector to find",
        "The descriptors were too invariant to lighting changes",
        "There were too few features to match",
        "Repetitive texture makes many points look alike",
      ],
      answer: 3,
      why: "Repetitive texture produces confident wrong matches, because many different points have nearly the same descriptor.",
    },
    {
      prompt: "How does RANSAC protect a geometric fit from bad matches?",
      options: [
        "It fits many minimal random samples and keeps the best-supported model",
        "It fits every match at once with least squares, then averages out the errors",
        "It keeps only the single match with the smallest descriptor distance",
        "It rejects any image pair that contains repetitive texture",
      ],
      answer: 0,
      why: "A single outlier can wreck a least-squares fit. RANSAC fits minimal samples, counts how many matches agree, and keeps the best-supported hypothesis.",
    },
  ],
  "epipolar-geometry": [
    {
      prompt: "A point is detected in the first image. Where can its match lie in the second image?",
      options: [
        "Anywhere in the second image, depending on the scene",
        "At the same pixel coordinates",
        "On a line set by the two cameras' geometry",
      ],
      answer: 2,
      why: "The 3D point must lie on the ray through the first camera, and that ray projects to a line in the second view.",
    },
    {
      prompt: "You have matched points from two cameras but do not know either camera's intrinsics. Which matrix can you estimate?",
      options: ["The fundamental matrix", "The essential matrix", "Neither, without intrinsics"],
      answer: 0,
      why: "The essential matrix needs known intrinsics. The fundamental matrix captures the same constraint without them, and both come from matched points alone.",
    },
    {
      prompt: "Why can a single moving camera not tell a model house from a real one?",
      options: [
        "The epipolar constraint depends on what is in the scene",
        "Translation is recovered only up to scale",
        "Model houses have too few features to match reliably",
        "Camera motion around a house is always pure rotation",
      ],
      answer: 1,
      why: "A small nearby scene and a large distant one produce identical images, so relative translation comes out only up to scale.",
    },
  ],
  "triangulation-and-pnp": [
    {
      prompt: "Two cameras a few centimetres apart triangulate a point several metres away. What happens to the depth estimate?",
      options: [
        "It is sharp, because nearly parallel rays agree closely",
        "It is exact if both poses are known",
        "It is weak, because the rays meet at a narrow angle",
      ],
      answer: 2,
      why: "Conditioning depends on the angle between the rays. A narrow baseline leaves depth almost unconstrained.",
    },
    {
      prompt: "A robot sees a fiducial marker whose corner positions are known in 3D and detects those corners in the image. Which operation gives the camera's pose?",
      options: ["Triangulation", "PnP", "Stereo disparity"],
      answer: 1,
      why: "PnP takes known 3D points and their image projections and recovers the camera pose. It is the workhorse behind fiducial-marker tracking.",
    },
    {
      prompt: "Three correspondences are enough for PnP geometrically. Why do practical solvers use four or more?",
      options: [
        "Three points can fit more than one pose",
        "Three give pose only up to scale",
        "Each point fixes only one pose number",
      ],
      answer: 0,
      why: "Three points suffice geometrically but leave ambiguity, so solvers use four or more and then refine by minimising reprojection error.",
    },
  ],
  "bundle-adjustment": [
    {
      prompt: "Why does estimating camera poses one at a time give worse results than bundle adjustment?",
      options: [
        "It cannot use more than two images at a time",
        "Errors carry forward, so drift builds up",
        "It ignores the intrinsics",
        "It needs a depth sensor that bundle adjustment does not",
      ],
      answer: 1,
      why: "Each estimate inherits the errors of the last. Bundle adjustment avoids this by optimising all poses and points at once against total reprojection error.",
    },
    {
      prompt: "Bundle adjustment is sparse because each 3D point is seen by only a few cameras. Which variables does the Schur complement trick eliminate cheaply?",
      options: [
        "The camera poses",
        "The outlier matches",
        "The camera intrinsic parameters",
        "The 3D point positions",
      ],
      answer: 3,
      why: "The Schur complement eliminates the point variables cheaply and leaves a much smaller problem in the poses.",
    },
    {
      prompt: "You start bundle adjustment from a random guess for every pose and point. What should you expect?",
      options: [
        "It may converge to a wrong answer, since it is non-convex",
        "It reaches the same optimum, only more slowly",
        "It fails only if the poses are written as Euler angles",
      ],
      answer: 0,
      why: "Bundle adjustment is non-convex. It refines a good initialisation rather than finding one.",
    },
  ],
  "visual-inertial-odometry": [
    {
      prompt: "Which quantity can a single camera not recover on its own, but an IMU can supply?",
      options: ["Feature correspondences", "The metric scale of motion", "The camera intrinsics", "Image texture"],
      answer: 1,
      why: "A camera alone cannot recover metric scale. The IMU supplies it, along with the direction of gravity.",
    },
    {
      prompt: "An IMU's biases wander as its temperature changes. What keeps them in check in visual-inertial odometry?",
      options: [
        "Integrating the IMU at a higher sample rate",
        "Calibrating the biases once at start-up, then holding them",
        "Switching off the camera during fast motion",
        "Visual observations re-estimating them continuously",
      ],
      answer: 3,
      why: "Fusion works both ways: the IMU carries the camera through bad frames, and vision holds the drift down and keeps re-estimating the IMU biases.",
    },
    {
      prompt: "Camera and IMU timestamps are 5 ms out of step, and the robot moves at 1 m/s. Roughly how much position error does that offset cause?",
      options: ["0.5 mm", "50 cm", "5 mm", "5 cm"],
      answer: 2,
      why: "At 1 m/s the robot moves 5 mm in 5 ms. Time offset and camera–IMU extrinsics dominate real-world accuracy, which is why they are often estimated online.",
    },
  ],
  "neural-scene-representations": [
    {
      prompt: "Why does training a NeRF need no hand-labelling?",
      options: [
        "It is trained on a labelled point cloud from a depth sensor",
        "It copies labels from a pretrained object detector",
        "Its loss compares rendered pixels against the real photos",
      ],
      answer: 2,
      why: "The training signal is a photometric loss. The photos themselves are the supervision, so nothing needs labelling.",
    },
    {
      prompt: "What did Gaussian splatting fix compared with NeRF?",
      options: [
        "Rendering speed: it draws the scene in real time",
        "Physics: it adds mass and friction to the model",
        "Motion: it handles scenes that move during capture",
        "Data: it needs only a single photo of the scene",
      ],
      answer: 0,
      why: "NeRFs were too slow to render inside a control loop. Splatting uses millions of small 3D blobs that draw extremely fast, at similar quality.",
    },
    {
      prompt: "A team wants to use a splat of a kitchen to predict how a pan slides when pushed. What is the problem?",
      options: [
        "Splats are far too slow to render inside a planning loop",
        "Splats hold appearance and shape, not physics",
        "Splats cannot be built from a phone video of a kitchen",
      ],
      answer: 1,
      why: "These models describe appearance and geometry, not mass or friction. They are not a simulator.",
    },
  ],
};
