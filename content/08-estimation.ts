import type { Module } from "@/lib/types";
import { ref } from "./refs";

export const estimation: Module = {
  key: "estimation",
  title: "Estimation",
  job: "Knowing the state you cannot measure",
  level: "core",
  prereqs: ["math", "perception"],
  lessons: [
    {
      slug: "bayes-filter",
      title: "The Bayes filter",
      minutes: 16,
      summary:
        "The single recursive idea underneath every estimator you will meet.",
      body: [
        "You never observe state directly. You observe noisy measurements of it, and you know roughly how the state evolves. The [[Bayes filter]] alternates two steps forever: predict, where the motion model pushes your belief forward and makes it less certain, and update, where a measurement pulls it back and makes it sharper. Belief is a probability distribution, not a number.",
        "Every practical estimator is this loop with a different representation of the belief. Assume it is Gaussian and the dynamics linear, and you get the [[Kalman filter]]. Linearize a nonlinear system and you get the [[EKF]]. Represent the belief with samples and you get a [[particle filter]]. Learning the loop first means the variants stop being separate algorithms and become one algorithm with different compromises.",
      ],
      keyIdeas: [
        "Predict expands uncertainty; update contracts it. Alternate forever.",
        "The belief is a distribution over states, not a point estimate.",
        "Every filter is this loop plus a choice of how to represent the belief.",
        "No measurement means no correction — uncertainty grows without bound.",
      ],
      practice:
        "Walk ten steps with your eyes closed and describe how your position belief changes.",
      sources: [ref.cs287, ref.mitStateEst],
    },
    {
      slug: "kalman-filters",
      title: "Kalman and extended Kalman filters",
      minutes: 20,
      summary:
        "The Gaussian case, which is exact when the world is linear and useful when it is not.",
      body: [
        "If the dynamics and measurements are linear and the noise is Gaussian, the [[Bayes filter]] has a closed form: the [[Kalman filter]]. The belief stays Gaussian forever, so you only track a mean and a [[covariance]]. The Kalman gain is the whole story — it decides how much to trust the new measurement versus the prediction, and it falls out of the two covariances automatically rather than being tuned.",
        "Robots are not linear, so the [[ekf|extended Kalman filter]] linearizes the model about the current estimate at every step. It works well when the nonlinearity is mild and the estimate stays close to truth, and it diverges — sometimes irrecoverably — when it does not. The [[ukf|unscented]] variant propagates carefully chosen sample points through the true nonlinear model instead of linearizing, which is more robust and barely more expensive.",
      ],
      keyIdeas: [
        "Kalman: exact for linear-Gaussian systems, tracks only mean and covariance.",
        "The gain balances prediction against measurement using their covariances.",
        "EKF linearizes each step; it can diverge if the estimate drifts too far.",
        "UKF propagates sigma points and handles nonlinearity better for similar cost.",
      ],
      practice:
        "Set the measurement noise very low in a filter and watch it chase every sensor spike.",
      sources: [ref.cs287, ref.cs287Video, ref.mitStateEst],
    },
    {
      slug: "particle-filters",
      title: "Particle filters",
      minutes: 15,
      summary:
        "Representing belief with samples, for problems no Gaussian can describe.",
      body: [
        "Some beliefs are not bell-shaped. A robot that has just woken up in a symmetric corridor might genuinely be in one of four places, and a Gaussian centred between them describes a location the robot certainly is not in. A [[particle filter]] represents the belief with a cloud of weighted samples, so multiple hypotheses survive side by side until evidence eliminates them.",
        "The mechanics are simple: push each particle through the motion model with noise, weight it by how well it explains the measurement, then resample in proportion to weight. The failure mode is [[particle depletion]] — resampling repeatedly collapses diversity until every particle is a copy of one ancestor, and the filter becomes confidently wrong. Resample only when effective sample size drops, and keep enough particles for the dimension of your state.",
      ],
      keyIdeas: [
        "Samples represent arbitrary, multi-modal beliefs a Gaussian cannot.",
        "Predict, weight by likelihood, resample. That is the whole loop.",
        "Particle depletion collapses diversity; resample adaptively, not every step.",
        "Particle count needed grows badly with state dimension.",
      ],
      practice:
        "Describe a situation where your robot's position belief is genuinely multi-modal.",
      sources: [ref.cs287, ref.cs287Video],
    },
    {
      slug: "slam",
      title: "SLAM and pose graphs",
      minutes: 20,
      summary:
        "Building a map and locating yourself in it, when you have neither to start with.",
      body: [
        "Simultaneous localization and mapping is circular by nature: a good map makes localization easy, and a good pose estimate makes mapping easy, and you begin with neither. The modern formulation treats it as optimization over a graph — nodes are robot poses and landmarks, edges are relative measurements between them — and solves for the configuration that best explains every observation at once.",
        "[[Loop closure]] is what makes it work. Recognizing a place you visited before adds an edge that ties two distant parts of the trajectory together, and the optimizer redistributes accumulated drift across the whole graph. Recognizing the wrong place adds a false constraint that can corrupt the entire map, which is why place recognition is validated geometrically before it is ever trusted.",
      ],
      keyIdeas: [
        "[[Pose-graph]] [[SLAM]]: nodes are poses, edges are relative measurements. Add landmarks and it is a factor graph.",
        "Solve globally rather than filtering forward; drift redistributes.",
        "Loop closure removes accumulated drift and is the highest-value measurement.",
        "A false loop closure can destroy a map. Validate geometrically before accepting.",
      ],
      practice:
        "Trace a loop around a room and note where you would recognize your starting point.",
      sources: [ref.cs287, ref.penn],
    },
  ],
};
