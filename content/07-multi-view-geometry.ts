import type { Module } from "@/lib/types";
import { ref } from "./refs";

export const multiViewGeometry: Module = {
  key: "multi-view-geometry",
  title: "Multi-view geometry",
  job: "Recovering 3D structure from images",
  level: "core",
  prereqs: ["math", "perception"],
  lessons: [
    {
      slug: "features-and-matching",
      title: "Features, descriptors, and matching",
      minutes: 18,
      summary:
        "Finding the same physical point in two images, which everything geometric depends on.",
      body: [
        "Structure from images begins with correspondence: deciding that this pixel here and that pixel there are the same world point. Classical detectors find repeatable locations — corners, blobs — and attach descriptors invariant to scale, rotation, and moderate lighting change, so the same point produces a similar vector from a different viewpoint. Learned detectors and descriptors now outperform hand-designed ones on hard imagery, but the interface is unchanged.",
        "Matching is where it gets adversarial. Descriptor matching produces many wrong pairs, especially on repetitive texture, and a single outlier can wreck a [[least-squares]] geometric fit completely. [[RANSAC]] is the standard defence: repeatedly fit a model to a minimal random sample, count how many matches agree, and keep the best-supported hypothesis. Nearly every geometric vision pipeline is a robust estimator wrapped around an easily-broken one.",
      ],
      keyIdeas: [
        "Correspondence comes first; all multi-view geometry assumes it.",
        "Descriptors aim for invariance to scale, rotation, and lighting.",
        "Repetitive texture produces confident wrong matches.",
        "RANSAC makes least squares survive outliers — expect it everywhere.",
      ],
      practice:
        "Match features between two photos of a brick wall and count the wrong matches.",
      sources: [ref.cs231a, ref.szeliski, ref.hartleyZisserman],
    },
    {
      slug: "epipolar-geometry",
      title: "Epipolar geometry",
      minutes: 20,
      summary:
        "The constraint that two views of a rigid scene must satisfy, regardless of what is in it.",
      body: [
        "Given a point in one image, its match in the second cannot be anywhere — it must lie on a line, because the point's 3D position is constrained to the ray through the first camera and that ray projects to a line in the second view. This is the epipolar constraint, and its remarkable feature is that it depends only on the relative pose of the two cameras, not on the scene at all.",
        "It is captured algebraically by the [[essential matrix]] when intrinsics are known, and the [[fundamental matrix]] when they are not. Both can be estimated from matched points alone, and from the essential matrix you can decompose out relative rotation and translation. Two catches matter in practice: translation is recovered only up to scale, since a small nearby scene and a large distant one produce identical images, and the estimate degrades badly when the camera motion is close to pure rotation.",
      ],
      keyIdeas: [
        "A match in the second view must lie on a line determined by camera geometry.",
        "Essential matrix with known intrinsics; fundamental matrix without.",
        "Relative pose comes out of it — but translation only up to scale.",
        "Nearly-pure rotation makes the estimate ill-conditioned.",
      ],
      practice:
        "Explain why a monocular camera cannot distinguish a model house from a real one.",
      figure: "epipolar",
      sources: [ref.hartleyZisserman, ref.cs231a, ref.szeliski],
    },
    {
      slug: "triangulation-and-pnp",
      title: "Triangulation and PnP",
      minutes: 16,
      summary:
        "The two everyday operations: point from views, and pose from points.",
      body: [
        "Triangulation goes from two known camera poses and a matched pair to a 3D point. Geometrically the two rays should intersect; with noise they never do, so you solve for the point minimizing [[reprojection error]] in both images. The conditioning depends entirely on the angle between the rays — a wide baseline gives a sharp intersection, while a narrow one leaves depth almost unconstrained, which is the same effect as stereo error growing with range squared.",
        "[[PnP]] runs the other direction: given known 3D points and their image projections, recover the camera pose. Three correspondences suffice geometrically but leave ambiguity, so practical solvers use four or more and then refine by minimizing reprojection error. This is the workhorse behind fiducial-marker tracking and model-based pose estimation, and it is why the pose lesson earlier could assume a pose estimate existed at all.",
      ],
      keyIdeas: [
        "Triangulation: 2D matches plus known poses give a 3D point.",
        "Ray intersection angle determines conditioning — narrow baselines are weak.",
        "PnP: known 3D points plus their projections give camera pose.",
        "Both are refined by minimizing reprojection error in the image, not an algebraic error.",
      ],
      practice:
        "Estimate triangulation error for two cameras 5 cm apart viewing a point 3 m away.",
      sources: [ref.hartleyZisserman, ref.cs231a, ref.mitPose],
    },
    {
      slug: "bundle-adjustment",
      title: "Bundle adjustment",
      minutes: 20,
      summary:
        "Solving for every camera pose and every 3D point at once, which is the right answer.",
      body: [
        "Estimating poses one at a time accumulates drift, because each estimate inherits the errors of the last. [[Bundle adjustment]] instead optimizes all camera poses and all 3D point positions simultaneously to minimize total [[reprojection error]] across every observation. It is the statistically correct thing to do and it is the quality standard that everything else is measured against.",
        "It is feasible because the problem is sparse: each 3D point is seen by only a few cameras, so the normal equations have a block structure that specialized solvers exploit — the [[Schur complement]] trick eliminates point variables cheaply and leaves a much smaller pose problem. Two practicalities: it needs a good initialization because the problem is non-convex, and it must be parameterized on the SE(3) manifold rather than in naive [[Euler angles]], which is exactly what the [[lie-group|Lie groups]] lesson was for.",
      ],
      keyIdeas: [
        "Optimize all poses and points jointly against total reprojection error.",
        "Sparsity makes it tractable; the Schur complement exploits the structure.",
        "Non-convex — it refines a good initialization rather than finding one.",
        "Parameterize poses on the SE(3) manifold, not with Euler angles.",
      ],
      practice:
        "Count observations and unknowns for 10 cameras seeing 500 points, and check it is overdetermined.",
      sources: [ref.hartleyZisserman, ref.szeliski, ref.cs231a],
    },
    {
      slug: "visual-inertial-odometry",
      title: "Visual-inertial odometry",
      minutes: 18,
      summary:
        "Fusing cameras with an [[IMU]], because each fixes the other's failure mode.",
      body: [
        "Cameras and inertial sensors fail in complementary ways, which is why they are almost always paired. An IMU gives high-rate motion with no dependence on scene appearance, but integrating its measurements drifts quickly and its biases wander with temperature. A camera ties motion to fixed features in the world, so it drifts far more slowly, but it fails under motion blur, low texture, and rapid rotation, and it cannot recover metric scale on its own.",
        "Fusing them fixes both: the IMU carries you through the frames the camera cannot use and supplies gravity direction and metric scale, while visual observations hold the drift down and continuously re-estimate the IMU biases. Position and heading still drift slowly; only loop closure or a map removes that. The engineering difficulty is almost entirely synchronization and calibration — the time offset between the two streams and the rigid transform between them must be estimated, often online, because an error of a few milliseconds at speed is a large position error.",
      ],
      keyIdeas: [
        "IMU: high rate, appearance-independent, drifts fast. Camera: drifts slowly, fragile.",
        "The IMU supplies metric scale and gravity that vision alone cannot.",
        "Vision bounds IMU drift and re-estimates its biases continuously.",
        "Time offset and camera-IMU extrinsics dominate real-world accuracy.",
      ],
      practice:
        "Compute the position error from a 5 ms timing offset at 1 m/s.",
      sources: [ref.cs231a, ref.szeliski, ref.penn],
    },
    {
      slug: "neural-scene-representations",
      title: "NeRF and Gaussian splatting",
      minutes: 18,
      summary:
        "Learning a scene from photos instead of reconstructing it point by point.",
      body: [
        "Classical reconstruction gives you a [[point cloud]]: a pile of measured 3D points with gaps wherever the sensor could not see. A [[NeRF]] takes a different route. Train a small neural network on many photos of one scene until it can predict what you would see from any new viewpoint. The training signal is a [[photometric loss]], comparing rendered pixels against the real photos, so no hand-labelling is needed at all. What you get is a [[radiance field]]: a continuous description with no holes, capturing reflections and thin structures that point clouds miss entirely.",
        "The problem was speed. NeRFs were far too slow to render inside a robot control loop. [[gaussian splatting|Gaussian splatting]] fixed that by representing the scene as millions of small 3D blobs that can be drawn extremely fast, reaching similar quality in real time. That combination is why robotics adopted it so quickly: you can build a scene model from a phone video, then use it for grasp planning, [[collision checking|collision checks]], or generating training images from viewpoints you never actually photographed. The caveats are real. These models describe appearance and geometry, not physics, and they assume the scene held still while you captured it.",
      ],
      keyIdeas: [
        "Train on photos, render new viewpoints. A [[photometric loss]] means no labelling.",
        "[[NeRF]] gives quality but was too slow; [[gaussian splatting]] made it real-time.",
        "Continuous and hole-free, unlike a [[point cloud]] built from depth measurements.",
        "It captures appearance and shape, never mass or friction. It is not a simulator.",
      ],
      practice:
        "Take a phone video of your desk, build a splat, and look for where thin objects break down.",
      sources: [ref.splatSurvey, ref.szeliski, ref.cs231a],
    },
  ],
};
