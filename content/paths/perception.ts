import type { Pathway } from "@/lib/types";
import { ref } from "../refs";

export const perception3d: Pathway = {
  slug: "perception",
  title: "See in 3D",
  job: "From one camera to a metric model of the scene",
  blurb:
    "Perception is geometry first and learning second. One camera gives you rays, two give you depth, many give you a reconstruction — and the same handful of ideas carries you from calibrating a webcam to training a Gaussian splat. This route builds the geometric spine, then puts modern neural scene representations on top of it, where they belong.",
  stages: [
    {
      title: "One camera, understood completely",
      goal: "Know exactly what a pixel measures, and calibrate a real camera yourself.",
      steps: [
        {
          id: "camera-models",
          title: "Camera models and intrinsics",
          detail:
            "Projection, distortion, and why depth is missing. Every later stage silently assumes this lesson.",
          kind: "learn",
          lessons: ["camera-models"],
        },
        {
          id: "calibrate",
          title: "Calibrate a real camera",
          detail:
            "A chessboard, thirty images, and OpenCV. Look at the reprojection error per image and learn what a bad calibration looks like before you trust a good one.",
          kind: "build",
          sources: [ref.opencvCalib],
        },
      ],
    },
    {
      title: "Depth",
      goal: "Turn two views, or one clever sensor, into distances.",
      steps: [
        {
          id: "depth",
          title: "Stereo, depth sensors, and point clouds",
          detail:
            "Where metric depth comes from and why its accuracy collapses with distance — the worked derivation here should change how you mount cameras.",
          kind: "learn",
          lessons: ["depth-and-point-clouds"],
        },
        {
          id: "features",
          title: "Features and matching",
          detail:
            "Correspondence is the currency of multi-view geometry. Everything from stereo to SLAM spends it.",
          kind: "learn",
          lessons: ["features-and-matching"],
        },
      ],
    },
    {
      title: "Many views",
      goal: "Reconstruct a scene from a handful of photographs and understand every step that did it.",
      steps: [
        {
          id: "epipolar",
          title: "Epipolar geometry",
          detail:
            "The constraint that makes matching tractable: a point in one image lives on a line in the other. This is the load-bearing wall of the whole stage.",
          kind: "learn",
          lessons: ["epipolar-geometry"],
        },
        {
          id: "triangulate",
          title: "Triangulation, PnP, and bundle adjustment",
          detail:
            "Points from matches, poses from points, then one big optimisation that polishes both. This trio is structure-from-motion in its entirety.",
          kind: "learn",
          lessons: ["triangulation-and-pnp", "bundle-adjustment"],
        },
        {
          id: "colmap",
          title: "Reconstruct something with COLMAP",
          detail:
            "Photograph an object from thirty angles and run the full pipeline. Open the intermediate outputs — matches, tracks, the sparse cloud — and map each one to the lesson it came from.",
          kind: "build",
          sources: [ref.colmap, ref.hartleyZisserman],
        },
      ],
    },
    {
      title: "Perception in motion",
      goal: "Hold a pose estimate from a moving camera, the way robots actually do.",
      steps: [
        {
          id: "vio",
          title: "Visual-inertial odometry",
          detail:
            "The camera drifts, the IMU drifts differently, and together they almost don't. This is the perception loop inside every drone and headset.",
          kind: "learn",
          lessons: ["visual-inertial-odometry"],
        },
        {
          id: "slam",
          title: "SLAM",
          detail:
            "Odometry plus loop closure equals a map you can come back to. Run ORB-SLAM3 on a dataset sequence and watch the map correct itself.",
          kind: "learn",
          lessons: ["slam"],
          sources: [ref.orbSlam3],
        },
      ],
    },
    {
      title: "Perception for hands, and the neural turn",
      goal: "Feed a manipulator, then trade hand-built geometry for learned scene representations.",
      steps: [
        {
          id: "for-manipulation",
          title: "Object pose and hand–eye calibration",
          detail:
            "A reconstruction is decoration until the arm can act on it. These two lessons close the loop from camera frame to gripper frame.",
          kind: "learn",
          lessons: ["pose-estimation", "hand-eye-calibration"],
        },
        {
          id: "neural-scenes",
          title: "NeRF and Gaussian splatting",
          detail:
            "The modern endpoint: scenes as trained models rather than point clouds. The geometry you just learned is what these methods are secretly estimating.",
          kind: "learn",
          lessons: ["neural-scene-representations"],
        },
        {
          id: "train-splat",
          title: "Train a splat of your desk",
          detail:
            "Same photographs as the COLMAP step — Nerfstudio even starts from COLMAP poses. Compare the splat with your sparse cloud and note what each representation keeps and throws away.",
          kind: "build",
          sources: [ref.nerfstudio, ref.splatSurvey],
        },
      ],
    },
  ],
};
