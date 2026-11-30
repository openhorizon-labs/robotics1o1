import type { ModuleChecks } from "@/lib/types";

export const worldModels: ModuleChecks = {
  "urdf-and-simulators": [
    {
      prompt: "The planner, the visualizer and the simulator all misbehave at once, in confusing and contradictory ways. Where should you look first?",
      options: [
        "The controller gains, since they affect everything downstream",
        "The URDF, since every one of those tools reads it",
        "The simulator's contact model, since it differs most between tools",
        "The camera calibration, since every tool uses the images",
      ],
      answer: 1,
      why: "The URDF is the single source of truth that kinematics, planner, visualizer and simulator all read. An error in it shows up in all of them at once.",
    },
    {
      prompt: "A controller seems badly tuned in simulation, and no amount of retuning quite fixes it. Which model error does the lesson say often looks like this?",
      options: [
        "Wrong visual meshes on the links",
        "Joint names that do not match the controller",
        "Wrong or placeholder inertias in the URDF",
      ],
      answer: 2,
      why: "Wrong inertias look like a controller bug, not a model bug. Check whether the URDF's inertias were measured or are placeholders.",
    },
    {
      prompt: "What do simulators differ in most, according to the lesson?",
      options: [
        "How they resolve contact",
        "How they render images",
        "How they parse URDF files",
      ],
      answer: 0,
      why: "Contact models differ between simulators more than anything else, and none of them are right. Pick one by whether your task is contact-dominated.",
    },
  ],
  "gpu-simulation": [
    {
      prompt: "What changed for reinforcement learning when GPU-accelerated simulators arrived?",
      options: [
        "Simulated physics became exact, closing the reality gap",
        "Thousands of copies ran in parallel, turning weeks into hours",
        "RL stopped needing large amounts of interaction to learn",
        "Contact-rich manipulation became as cheap to train as walking",
      ],
      answer: 1,
      why: "Running thousands of environment copies in parallel on one device turned weeks of simulated experience into hours, which made on-policy RL practical.",
    },
    {
      prompt: "Why has locomotion gained more from massive parallel simulation than contact-rich manipulation has?",
      options: [
        "Locomotion needs far less interaction to learn than manipulation does",
        "Manipulation cannot be simulated on a GPU at all",
        "Parallelism rewards cheap, uniform environments like rigid-body walking",
      ],
      answer: 2,
      why: "Parallel simulation favours environments that are cheap and uniform. That biases training towards rigid-body locomotion and away from expensive contact-rich or deformable work.",
    },
    {
      prompt: "Ten thousand parallel environments all share one wrong friction coefficient. What do you get?",
      options: [
        "Ten thousand copies of the same sim-to-real failure, quickly",
        "A policy whose friction errors average out across the copies",
        "A policy that learns to ignore friction entirely, which transfers well",
      ],
      answer: 0,
      why: "Throughput does not fix model error; it reproduces it faster. Randomize across the parallel environments, not just across runs.",
    },
  ],
  "world-foundation-models": [
    {
      prompt: "How does a world foundation model differ from a hand-written simulator?",
      options: [
        "It solves the same physics equations, only faster on a GPU",
        "It needs exact geometry, mass and friction for each object",
        "It only works in scenes that someone has already modelled",
        "It learns from video to predict what happens next, given an action",
      ],
      answer: 3,
      why: "Instead of specifying geometry and physics by hand, a large generative model is trained on video to predict the next moment given the scene and an action.",
    },
    {
      prompt: "Which two uses of world foundation models does the lesson describe?",
      options: [
        "Generating training data, and planning by predicting outcomes",
        "Calibrating cameras, and tuning low-level controller gains",
        "Replacing URDF files, and certifying a robot as safe",
      ],
      answer: 0,
      why: "As a data engine they generate varied, photorealistic training data cheaply. As a predictive model they let a policy plan by imagining the results of candidate actions.",
    },
    {
      prompt: "A policy plans through a world model's prediction in which a cup vanishes behind a box and never comes back. What is the concern?",
      options: [
        "The generated video was not photorealistic enough to plan from",
        "It looks plausible but breaks physics, so the plan cannot happen",
        "The world model was given too many candidate actions to compare at once",
      ],
      answer: 1,
      why: "A video model can produce a plausible-looking sequence that violates object permanence. Visual plausibility is not physical correctness, so verify before planning through it.",
    },
  ],
  "synthetic-data": [
    {
      prompt: "You have a large set of rendered training data and only a little real data. Which model is most likely to transfer to real hardware?",
      options: [
        "A peg-in-hole insertion policy",
        "An object detector for camera images",
        "A table-wiping policy with steady force",
      ],
      answer: 1,
      why: "Perception transfers from synthetic data far better than control. Detection models trained largely on rendered data transfer with modest real fine-tuning.",
    },
    {
      prompt: "A team makes its simulator photorealistic and expects its grasping policy's contact failures to vanish. Why does the lesson say they will not?",
      options: [
        "Photorealism fixes the visual gap, not the dynamics gap",
        "Photorealistic rendering is too slow to train a policy on",
        "Policies cannot learn from images that look too much like real ones",
        "Contact failures come from the camera, not from the physics",
      ],
      answer: 0,
      why: "For control the gap is dynamic rather than visual. Rendering photorealistic pixels does not fix wrong friction.",
    },
    {
      prompt: "What does the lesson treat as the only real evidence that synthetic training transferred?",
      options: [
        "High success in a photorealistic simulator",
        "Low loss on a synthetic validation set",
        "Matching results across two different simulators",
        "A held-out set of trials on real hardware",
      ],
      answer: 3,
      why: "Only real-hardware trials are evidence of transfer. Hold some genuinely real trials out for that purpose.",
    },
  ],
};
