import type { Module } from "@/lib/types";
import { ref } from "./refs";

export const worldModels: Module = {
  key: "world-models",
  title: "Simulation and world models",
  job: "Practising before reality",
  level: "frontier",
  prereqs: ["robot-learning"],
  lessons: [
    {
      slug: "urdf-and-simulators",
      title: "URDF and simulators",
      minutes: 14,
      summary:
        "Describing a robot once so that code, planner, and simulator agree.",
      body: [
        "A [[URDF]] describes links and joints — geometry, mass, inertia, limits, and how each connects to the next. It is the single source of truth that [[forward kinematics]], the planner, the visualizer, and the simulator all read, which is exactly why an error in it produces confusing, contradictory symptoms in every one of them at once.",
        "Simulators add contact and dynamics on top. They differ most in how they resolve contact, and none of them are right: soft contact models, friction approximations, and integration step size all shape behaviour. Choose the simulator by what your task depends on — contact-rich manipulation and free-space motion have almost nothing in common in their requirements.",
      ],
      keyIdeas: [
        "URDF: links, joints, limits, inertias. One source of truth.",
        "Wrong inertias look like a controller bug, not a model bug.",
        "Contact models differ between simulators more than anything else does.",
        "Match the simulator to whether your task is contact-dominated.",
      ],
      practice:
        "Open a URDF and check whether the inertias are measured or placeholders.",
      sources: [ref.mitManip, ref.isaac, ref.lerobot],
    },
    {
      slug: "gpu-simulation",
      title: "Massively parallel simulation",
      minutes: 16,
      summary:
        "Why thousands of simultaneous robots changed what reinforcement learning can do.",
      body: [
        "Reinforcement learning needs enormous amounts of interaction, and for years that made it impractical for robotics. GPU-accelerated simulators changed the arithmetic by running thousands of environment copies in parallel on one device, turning weeks of simulated experience into hours. Locomotion policies that were research milestones became reproducible undergraduate projects on this basis alone.",
        "The constraint that comes with it is that parallelism rewards environments which are cheap and uniform, which biases what gets trained toward rigid-body locomotion and away from expensive contact-rich or deformable manipulation. Throughput is also not the only number that matters: ten thousand environments sharing one wrong friction coefficient produce ten thousand copies of the same [[sim-to-real]] failure, very quickly.",
      ],
      keyIdeas: [
        "Thousands of parallel environments on GPU make [[on-policy]] RL practical.",
        "Locomotion benefited most; contact-rich manipulation parallelizes less well.",
        "Throughput does not fix model error — it reproduces it faster.",
        "Randomize across the parallel environments, not just across runs.",
      ],
      practice:
        "Estimate how many environment steps your task needs, and how long that is at your current rate.",
      sources: [ref.isaac, ref.groot, ref.cs285],
    },
    {
      slug: "world-foundation-models",
      title: "World foundation models",
      minutes: 18,
      summary:
        "Learning a simulator from video instead of writing one from physics.",
      body: [
        "A hand-written simulator needs geometry, mass, and friction for everything it contains, which is why simulating a kitchen you have never visited is impractical. World [[foundation-model|foundation models]] take the other route: train a large generative model on video to predict what happens next given the current scene and an action. The result is a learned, visually rich dynamics model that generalizes to scenes nobody modelled. NVIDIA's Cosmos platform is the most visible example built explicitly for physical AI, and DeepMind's Genie 3 pushes the same idea toward worlds you can actually interact with rather than only watch.",
        "Two uses follow. As a data engine, these models generate large volumes of varied, photorealistic training data far more cheaply than real collection or hand-built scenes. As a predictive model, a policy can plan by imagining the consequences of candidate actions. The open question is physical fidelity: a video model can produce a plausible-looking sequence that violates conservation laws or object permanence, and a policy that plans through such a prediction has planned through something that cannot happen.",
      ],
      keyIdeas: [
        "Learn dynamics from video rather than specifying geometry and physics by hand.",
        "Two uses: generating training data, and planning by prediction.",
        "Generalizes to scenes no one modelled — the main advantage over classical sim.",
        "Visual plausibility is not physical correctness. Verify before planning through it.",
      ],
      practice:
        "Watch a generated video closely and find one place where the physics is subtly wrong.",
      sources: [ref.cosmos, ref.genie3, ref.cosmosPaper],
    },
    {
      slug: "synthetic-data",
      title: "Synthetic data and the transfer question",
      minutes: 16,
      summary:
        "How much of your training data can be generated, and what it costs you.",
      body: [
        "Synthetic data is attractive because it is cheap, perfectly labelled, and controllable — you can generate exactly the lighting, clutter, and object poses you want, including rare cases real collection would almost never capture. For perception this works well: detection and segmentation models trained largely on rendered data transfer to real images with modest real-world [[fine-tuning]].",
        "For control it is harder, because the gap is dynamic rather than visual. Rendering photorealistic pixels does not fix wrong friction, and a policy that looks robust in a beautiful simulator can still fail on contact. The pattern that works is stratified: synthetic data for perception and coverage of rare situations, real data for contact and dynamics, and a held-out set of genuinely real trials as the only evidence that any of it transferred.",
      ],
      keyIdeas: [
        "Synthetic data is cheap, perfectly labelled, and covers rare cases on demand.",
        "Perception transfers from synthetic far better than control does.",
        "Photorealism addresses the visual gap, not the dynamics gap.",
        "Only real-hardware trials are evidence of transfer. Hold some out.",
      ],
      practice:
        "Split your data need into what could be synthetic and what must be real, and justify the line.",
      sources: [ref.cosmos, ref.isaac, ref.robotLearningTutorial],
    },
  ],
};
