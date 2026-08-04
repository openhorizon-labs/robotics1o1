import type { Module } from "@/lib/types";
import { ref } from "./refs";

export const perception: Module = {
  key: "perception",
  title: "Perception",
  job: "Seeing the workspace",
  level: "core",
  prereqs: ["frames", "math"],
  lessons: [
    {
      slug: "camera-models",
      title: "Camera models and intrinsics",
      minutes: 16,
      summary:
        "Turning pixels into rays, and the calibration that makes the conversion true.",
      body: [
        "A [[pinhole camera]] maps a 3D point to a pixel with four numbers: two focal lengths and a principal point. Invert that and a pixel becomes a ray leaving the camera — a direction, not a position. One camera can never tell you how far away something is, only which way it lies.",
        "Real lenses bend that model. [[Radial distortion]] curves straight lines near the edges of the frame, and correcting it takes a few more coefficients recovered by calibration: a checkerboard held at many angles, solved for the parameters that make every corner consistent. Skip calibration and every downstream pose estimate inherits a bias that grows toward the image edges.",
      ],
      keyIdeas: [
        "Intrinsics fx, fy, cx, cy map 3D directions to pixels.",
        "A pixel is a ray. Depth needs a second source.",
        "Radial distortion is significant at the edges. Calibrate it out.",
        "Calibration is per lens and per focus setting. Refocusing invalidates it.",
      ],
      practice:
        "Undistort an image and watch what happens to straight lines at the corners.",
      sources: [ref.cs223a, ref.mitPose],
    },
    {
      slug: "depth-and-point-clouds",
      title: "Depth, stereo, and point clouds",
      minutes: 15,
      summary: "The ways to recover the distance a single camera cannot see.",
      body: [
        "Stereo recovers depth from disparity: the same point lands on different pixels in two cameras, and the shift is inversely proportional to distance. Accuracy therefore falls off with the square of range and improves with baseline. [[Structured light]] and [[time-of-flight]] sensors get depth actively instead, each with its own failure surface — shiny metal, dark fabric, direct sunlight.",
        "What comes out is a [[point cloud]]: an unordered pile of 3D points, usually with holes where the sensor could not see and noise that grows with distance. Most useful operations start by reducing it — voxel downsampling, plane removal, clustering — because working with the raw cloud is slow and dominated by the parts you do not care about.",
      ],
      keyIdeas: [
        "Stereo depth error grows with range squared and shrinks with baseline.",
        "Active depth fails on specular, transparent, and very dark surfaces.",
        "Point clouds are unordered and holey. Expect missing data.",
        "Downsample and segment before doing anything expensive.",
      ],
      practice:
        "Look at a depth image of a shiny object and note exactly where the data disappears.",
      sources: [ref.mitClutter, ref.mitPose],
    },
    {
      slug: "hand-eye-calibration",
      title: "Hand–eye calibration",
      minutes: 20,
      summary:
        "Finding the transform between the camera and the robot that carries it.",
      body: [
        "A camera bolted to a robot is useless until you know exactly where it sits relative to a robot [[frame]]. That unknown transform is recovered by moving the robot to many poses while observing a fixed target, giving a set of equations of the form AX = XB — the robot's motion, the camera's observed motion, and the constant unknown between them.",
        "The quality of the result depends almost entirely on how you move. Poses that differ only in translation, or that all share a rotation axis, leave the problem under-constrained and you get a confident wrong answer. Use large, varied rotations about different axes, at least a dozen poses, and check the residual — not just whether the solver returned.",
      ],
      keyIdeas: [
        "Eye-in-hand (camera on the arm) and eye-to-hand (camera fixed) are different setups.",
        "Solves AX = XB from many robot poses observing one target.",
        "Rotation diversity constrains the solution. Translation alone does not.",
        "Inspect the reprojection residual before shipping the transform.",
      ],
      practice:
        "List ten calibration poses and check they vary in rotation axis, not just position.",
      sources: [ref.mitPose, ref.penn],
    },
    {
      slug: "pose-estimation",
      title: "Object pose estimation",
      minutes: 18,
      summary:
        "Going from an image to a six-DOF pose you can hand to a planner.",
      body: [
        "Grasping needs more than a bounding box; it needs position and orientation. Classical approaches match known geometry — fit a model to a [[point cloud]] with [[ICP]], or solve [[PnP]] from detected keypoints against a CAD model. They are precise when they converge and fail quietly when initialization is poor, so they want a rough pose to start from.",
        "Learned methods regress pose directly from images and are far more robust to clutter and texture, at the cost of needing data and generalizing unevenly to objects they have not seen. The practical stack is usually both: a learned detector for a coarse pose, geometric refinement for the last few millimetres, and an explicit confidence check before the gripper commits.",
      ],
      keyIdeas: [
        "Pose is six DOF. Detection alone is not enough to grasp.",
        "ICP and PnP are precise but need a decent initial guess.",
        "Learned estimators handle clutter better. Check how they generalize.",
        "Symmetric objects have ambiguous pose by definition. Handle it explicitly.",
      ],
      practice:
        "Pick an object on your desk and say where its pose is genuinely ambiguous.",
      sources: [ref.mitPose, ref.mitManip],
    },
    {
      slug: "visual-servoing",
      title: "Visual servoing",
      minutes: 14,
      summary:
        "Closing the control loop directly on what the camera sees, instead of on an estimated pose.",
      body: [
        "The usual pipeline estimates a pose, then commands the arm there. [[Visual servoing]] skips the middle step: it defines an error directly in image space — where features are versus where you want them — and drives the arm to reduce it. Because the loop closes on the observation itself, calibration error that would bias a pose estimate largely cancels out as the robot converges.",
        "The choice is which space the error lives in. Image-based servoing tracks feature positions in pixels and is robust to calibration error but can take strange paths through space. Position-based servoing converts to a Cartesian error first, giving clean straight-line motion but inheriting every calibration mistake. Hybrid schemes split the difference, and the interaction matrix relating feature velocity to camera velocity is, once again, a [[Jacobian]].",
      ],
      keyIdeas: [
        "Servo on the image error rather than on an estimated pose.",
        "Image-based: robust to calibration error, unpredictable Cartesian path.",
        "Position-based: clean motion, sensitive to calibration.",
        "The interaction matrix is a Jacobian; singularities apply here too.",
      ],
      practice:
        "Name one task where calibration drift would break pose-then-move but not visual servoing.",
      sources: [ref.cs223a, ref.cs223aVideo],
    },
  ],
};
