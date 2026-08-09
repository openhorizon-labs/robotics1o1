import type { Pathway } from "@/lib/types";
import { ref } from "../refs";

export const mobileRobot: Pathway = {
  slug: "mobile-robot",
  title: "Build a mobile robot",
  job: "A robot that knows where it is and drives itself somewhere else",
  blurb:
    "Navigation is the estimation problem wearing wheels. A mobile robot lives or dies on three questions — where am I, what is around me, how do I get there — and each has a mature answer you can learn and then assemble. This route runs from the probability that underpins localisation to a robot navigating a real room with a map it built itself.",
  stages: [
    {
      title: "The probability you need",
      goal: "Read p(x|z) without flinching, because every localisation algorithm is that expression unrolled.",
      steps: [
        {
          id: "probability",
          title: "Probability and statistics",
          detail:
            "Sensors lie a little, all the time. This lesson is the vocabulary for saying how much, which is the whole trick of state estimation.",
          kind: "learn",
          lessons: ["probability-for-robotics"],
        },
        {
          id: "bayes",
          title: "The Bayes filter",
          detail:
            "The one idea every filter in this pathway specialises: predict with the motion model, correct with the measurement. Everything after this is implementation detail.",
          kind: "learn",
          lessons: ["bayes-filter"],
        },
      ],
    },
    {
      title: "Know where you are",
      goal: "Localise against a map, then build the map at the same time.",
      steps: [
        {
          id: "kalman",
          title: "Kalman and extended Kalman filters",
          detail:
            "The workhorse for fusing wheel odometry with an IMU. Also the first place you learn that a wrong noise model fails silently.",
          kind: "learn",
          lessons: ["kalman-filters"],
        },
        {
          id: "particles",
          title: "Particle filters",
          detail:
            "What robots actually use to localise against a floor plan, because a building's worth of ambiguity is not Gaussian.",
          kind: "learn",
          lessons: ["particle-filters"],
        },
        {
          id: "slam",
          title: "SLAM and pose graphs",
          detail:
            "Mapping while localising in the map you are building. The pose-graph view turns a circular problem into an optimisation you can run.",
          kind: "learn",
          lessons: ["slam"],
        },
        {
          id: "run-slam",
          title: "Run SLAM on real data",
          detail:
            "Drive a lidar around a room — or replay a recorded bag — through slam_toolbox and watch loop closure snap the map straight. That snap is the pose graph relaxing.",
          kind: "build",
          sources: [ref.slamToolbox, ref.probRobotics],
        },
      ],
    },
    {
      title: "See the world",
      goal: "Turn cameras and depth sensors into geometry the planner can trust.",
      steps: [
        {
          id: "cameras",
          title: "Cameras and depth",
          detail:
            "What a pixel does and does not tell you, and where depth actually comes from. The difference decides your sensor budget.",
          kind: "learn",
          lessons: ["camera-models", "depth-and-point-clouds"],
        },
        {
          id: "vio",
          title: "Visual-inertial odometry",
          detail:
            "How robots hold a pose estimate between lidar scans or without lidar at all. Camera plus IMU is the cheapest odometry that works.",
          kind: "learn",
          lessons: ["visual-inertial-odometry"],
        },
      ],
    },
    {
      title: "Plan and drive",
      goal: "From a map and a goal to a smooth, collision-free trajectory.",
      steps: [
        {
          id: "search",
          title: "Graph search and configuration space",
          detail:
            "A* on a grid is most of mobile-robot planning. Configuration space explains why the robot's footprint inflates the walls.",
          kind: "learn",
          lessons: ["graph-search", "configuration-space"],
        },
        {
          id: "smooth",
          title: "Trajectories and collision checking",
          detail:
            "A path is not a plan until it has time, velocity limits, and a margin from the furniture.",
          kind: "learn",
          lessons: ["trajectories", "collision-checking"],
        },
        {
          id: "nav2-sim",
          title: "Bring up Nav2 in simulation",
          detail:
            "The full stack — localisation, costmaps, planners, recoveries — on a simulated robot. Break each layer on purpose so you recognise its failure on hardware.",
          kind: "build",
          sources: [ref.nav2, ref.ros2],
        },
      ],
    },
    {
      title: "Put it on wheels",
      goal: "The same stack running on a physical base, in a room it has never seen.",
      steps: [
        {
          id: "signals",
          title: "Sensors, signals, and compute",
          detail:
            "Real wheels slip and real sensors drop frames. These lessons are the gap between the simulation that worked and the robot that mostly does.",
          kind: "learn",
          lessons: ["sensors-and-signals", "onboard-compute"],
        },
        {
          id: "build-base",
          title: "Build and navigate",
          detail:
            "A differential-drive base, a lidar, and the stack you tuned in simulation. Success is a goal pose across the flat reached three runs out of three, with the map built on the first.",
          kind: "build",
          sources: [ref.nav2, ref.ros2],
        },
      ],
    },
  ],
};
