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
      figure: "pinhole",
      worked: {
        title: "From pixel to ray, and why depth is missing",
        goal: "Turn a pixel into a direction, and see exactly what is lost.",
        steps: [
          { note: "A 3D point in camera coordinates projects onto the sensor by dividing by depth. That division is the whole story." },
          { math: String.raw`\begin{aligned} u &= f_x \cdot \frac{X}{Z} + c_x \\ v &= f_y \cdot \frac{Y}{Z} + c_y \end{aligned}` },
          { note: String.raw`Now invert it. Rearranging gives $X$ and $Y$, but only ever as a multiple of $Z$.` },
          { math: String.raw`\begin{aligned} X &= \frac{(u - c_x) \cdot Z}{f_x} \\ Y &= \frac{(v - c_y) \cdot Z}{f_y} \end{aligned}` },
          { note: String.raw`$Z$ never cancels. Set $Z = 1$ and you get a direction, not a position.` },
          { math: String.raw`d = \left( \frac{u - c_x}{f_x},\ \frac{v - c_y}{f_y},\ 1 \right)` },
          { note: "Every real point is somewhere along that ray, at an unknown distance." },
          { math: String.raw`P = Z \cdot d, \quad \text{for any } Z > 0` },
        ],
        result: "The pixel fixes two numbers and leaves one free. That free parameter is depth, and recovering it needs a second view, a depth sensor, or an assumption about the scene.",
        symbols: [
          { tex: String.raw`u,\ v`, say: "u, v", means: "Where the pixel is in the image: column across and row down, counted in pixels." },
          { tex: String.raw`X,\ Y,\ Z`, say: "capital X, Y, Z", means: String.raw`Where the point is relative to the camera: across, up or down, and $Z$ straight ahead, which is its depth.` },
          { tex: String.raw`f_x,\ f_y`, say: "f x, f y", means: "The focal length in pixels, across and down: how strongly the lens magnifies." },
          { tex: String.raw`c_x,\ c_y`, say: "c x, c y", means: "The image centre in pixels, where the lens axis meets the sensor." },
          { tex: "d", say: "d", means: "The direction of the ray through that pixel, as three numbers: across, down, ahead." },
          { tex: "P", say: "P", means: "The real 3D point, somewhere along that ray." },
        ],
      },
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
      worked: {
        title: "Why stereo accuracy collapses with distance",
        goal: "Work out the depth error of a stereo pair, and see why it grows so fast.",
        steps: [
          { note: String.raw`Depth comes from disparity: the same point shifts between the two images by an amount set by baseline $b$, focal length $f$, and range $Z$.` },
          { math: String.raw`d = \frac{f \cdot b}{Z}` },
          { note: "Differentiate to see how a small disparity error becomes a depth error." },
          { math: String.raw`\frac{dZ}{dd} = -\frac{f \cdot b}{d^2} = -\frac{Z^2}{f \cdot b}` },
          { note: "So depth error scales with the square of range." },
          { math: String.raw`\Delta Z \approx \frac{Z^2}{f \cdot b} \cdot \Delta d` },
          { note: String.raw`Put numbers on it. Take $f = 700 \text{ px}$, $b = 6 \text{ cm} = 0.06 \text{ m}$, and disparity accurate to a quarter of a pixel.` },
          { math: String.raw`\begin{aligned} \text{at } Z = 1 \text{ m:} \quad \Delta Z &\approx \tfrac{1}{42} \cdot 0.25 \approx 6 \text{ mm} \\ \text{at } Z = 3 \text{ m:} \quad \Delta Z &\approx \tfrac{9}{42} \cdot 0.25 \approx 54 \text{ mm} \end{aligned}` },
        ],
        result: "Tripling the distance made the error nine times worse. That is why stereo is fine for a bin in front of the robot and useless across a room, and why widening the baseline buys accuracy directly.",
        symbols: [
          { tex: "d", say: "d", means: "Disparity: how many pixels the point shifts between the left and right images." },
          { tex: "f", say: "f", means: "The focal length, in pixels." },
          { tex: "b", say: "b", means: "The baseline: the distance between the two cameras." },
          { tex: "Z", say: "Z", means: "Range: how far away the point is." },
          { tex: String.raw`\text{px, mm, cm, m}`, say: "pixels, millimetres, centimetres, metres", means: "Units: image pixels, then lengths." },
        ],
      },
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
