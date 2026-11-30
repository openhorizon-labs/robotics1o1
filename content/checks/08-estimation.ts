import type { ModuleChecks } from "@/lib/types";

export const estimation: ModuleChecks = {
  "bayes-filter": [
    {
      prompt: "A new measurement arrives. What does the update step do to the belief?",
      options: [
        "Pushes it forward through the motion model",
        "Spreads it out to allow for sensor noise",
        "Sharpens it using the measurement",
        "Replaces it with the measurement",
      ],
      answer: 2,
      why: "Predict expands uncertainty and update contracts it. The update pulls the belief toward what the measurement supports.",
    },
    {
      prompt: "You walk ten steps with your eyes closed. In Bayes filter terms, how does your position belief change from step to step?",
      options: [
        "It becomes less certain, because only the predict step runs",
        "It becomes sharper, because every step counts as a measurement",
        "It stays exactly as it was until you open your eyes",
      ],
      answer: 0,
      why: "With no measurements there is no update. Each predict step pushes the belief forward and makes it less certain.",
    },
    {
      prompt: "You represent the belief with a set of samples instead of a Gaussian. Which filter do you get?",
      options: ["Kalman filter", "Extended Kalman filter", "Particle filter"],
      answer: 2,
      why: "Every practical filter is the same loop with a different belief representation. Samples give the particle filter; a Gaussian gives the Kalman family.",
    },
  ],
  "kalman-filters": [
    {
      prompt: "Why can a Kalman filter get away with tracking only a mean and a covariance?",
      options: [
        "Robots rarely need more than two numbers of state",
        "In a linear-Gaussian system the belief stays Gaussian forever",
        "The gain is tuned by hand to keep the belief narrow",
      ],
      answer: 1,
      why: "With linear dynamics and Gaussian noise the belief stays Gaussian forever, and a Gaussian is fully described by its mean and covariance.",
    },
    {
      prompt: "You set the measurement noise very low in a Kalman filter. How will it behave?",
      options: [
        "It ignores the sensor and follows the prediction instead",
        "It averages out sensor spikes more strongly",
        "It stops updating the covariance",
        "It trusts the sensor heavily and chases every spike",
      ],
      answer: 3,
      why: "The gain balances prediction against measurement using their covariances. Claim the sensor is nearly noise-free and the gain trusts every reading, spikes included.",
    },
    {
      prompt: "An EKF keeps diverging on a strongly nonlinear robot. Which alternative does the lesson suggest at similar cost?",
      options: [
        "An unscented Kalman filter",
        "A plain linear Kalman filter",
        "Linearising the model less often",
        "Lowering the measurement noise setting",
      ],
      answer: 0,
      why: "The unscented filter pushes chosen sigma points through the true nonlinear model instead of linearising. It is more robust and barely more expensive.",
    },
  ],
  "particle-filters": [
    {
      prompt: "A robot wakes up in a symmetric corridor and could be in one of four places. Why is a single Gaussian a poor belief here?",
      options: [
        "Gaussians cannot be updated with new measurements",
        "Its peak would sit where the robot is not",
        "Gaussians are too expensive",
      ],
      answer: 1,
      why: "The belief is multi-modal. A Gaussian centred between the four places describes a location the robot is certainly not in, while particles keep all four hypotheses alive.",
    },
    {
      prompt: "After many steps, every particle is a copy of one ancestor and the filter is confidently wrong. What has happened?",
      options: [
        "The motion model added far too much noise to each particle",
        "The belief became multi-modal",
        "Particle depletion from resampling too often",
        "The measurements were too accurate to use",
      ],
      answer: 2,
      why: "Repeated resampling collapses diversity. Resample only when the effective sample size drops.",
    },
    {
      prompt: "You add more dimensions to the state a particle filter estimates. What happens to the number of particles you need?",
      options: [
        "It grows sharply with the dimension",
        "It stays the same",
        "It falls, since each particle carries more information",
      ],
      answer: 0,
      why: "The particle count needed grows badly with state dimension, so you must keep enough particles for the size of your state.",
    },
  ],
  slam: [
    {
      prompt: "Why is SLAM described as circular?",
      options: [
        "The robot must drive a full loop before any map exists",
        "The pose graph always forms a single closed ring",
        "Each measurement is reused on every lap of the loop",
        "Map and pose each depend on the other",
      ],
      answer: 3,
      why: "A good map makes localisation easy and a good pose makes mapping easy, but you begin with neither. SLAM has to build both at once.",
    },
    {
      prompt: "The robot recognises a place it visited earlier and adds a correct loop-closure edge. What does the optimiser do with it?",
      options: [
        "Resets the robot's pose to the point where the loop started",
        "Spreads the accumulated drift across the whole graph",
        "Deletes the older half of the trajectory",
      ],
      answer: 1,
      why: "Loop closure ties two distant parts of the trajectory together, and the optimiser redistributes drift across everything.",
    },
    {
      prompt: "Place recognition matches two corridors that look identical but are different. What is the risk if the edge is accepted?",
      options: [
        "A false constraint that can corrupt the entire map",
        "A small local error that the optimiser simply averages away",
        "None, since the optimiser ignores bad edges",
      ],
      answer: 0,
      why: "A false loop closure can destroy a map. That is why place recognition is validated geometrically before it is trusted.",
    },
  ],
};
