import type { ModuleChecks } from "@/lib/types";

export const deployment: ModuleChecks = {
  "policies-on-hardware": [
    {
      prompt: "You swap the low-level controller under a learned policy without touching its weights, and task success changes. Why?",
      options: [
        "Swapping the controller silently retrains part of the policy",
        "The checkpoint was corrupted when the controller was swapped",
        "The policy only sets targets, so its behaviour depends on the controller tracking them",
      ],
      answer: 2,
      why: "A slow policy sets targets and a fast controller tracks them. Change the controller and the behaviour changes, even with identical weights.",
    },
    {
      prompt: "What should be versioned together with a policy checkpoint?",
      options: [
        "The low-level controller configuration",
        "Nothing else, because the weights fully define the behaviour",
        "Only the training loss curve",
      ],
      answer: 0,
      why: "The controller config and the checkpoint act as one artefact. Without the config you cannot reproduce how the policy behaved.",
    },
    {
      prompt: "A deployed policy quietly gets worse after the scene changes, and nothing is logged as an error. What does the lesson recommend?",
      options: [
        "Watch only the policy's outputs, since inputs cannot tell you anything",
        "Monitor inputs for drift, and fall back conservatively",
        "Wait for the policy to raise an exception before stopping",
        "Retrain online without any checks",
      ],
      answer: 1,
      why: "Policies do not throw exceptions under distribution shift; they just degrade. Monitoring inputs as well as outputs lets the system fall back instead of carrying on confidently.",
    },
  ],
  evaluation: [
    {
      prompt: "Checkpoint A succeeds on 14 of 20 trials and checkpoint B on 12 of 20. What should you conclude?",
      options: [
        "A is better by ten points",
        "B is better, because its result is more conservative",
        "Both checkpoints have the same true success rate",
        "Nothing yet; the intervals overlap heavily",
      ],
      answer: 3,
      why: "70% versus 60% across twenty trials each is not a result. Twenty trials cannot resolve a ten-point difference.",
    },
    {
      prompt: "Why randomise the order in which you test the conditions being compared?",
      options: [
        "Operator and wear effects drift within a session",
        "Randomised trials run faster on most hardware set-ups",
        "Randomising the order raises the success rate of both conditions",
      ],
      answer: 0,
      why: "Operator habits and mechanical wear drift over a session, and would otherwise be credited to whichever condition ran at that time.",
    },
    {
      prompt: "Which of these should be fixed before you run a hardware comparison?",
      options: [
        "The trial count, to be raised until a difference shows up",
        "The success criterion, chosen after seeing which checkpoint looks best",
        "Scene resets, the trial count and a written success criterion",
      ],
      answer: 2,
      why: "Fix the protocol first: identical resets, a stated trial count, and an unambiguous success criterion written down in advance.",
    },
  ],
  "onboard-compute": [
    {
      prompt: "A policy running fully onboard works for a while, then behaves erratically, then recovers. The code has not changed. Which hazard from the lesson fits best?",
      options: [
        "Seed variance in the trained weights showing up at run time",
        "Thermal throttling of the onboard computer",
        "A model too small for the task",
      ],
      answer: 1,
      why: "Compute and motors share one power and thermal budget, and thermal throttling turns a working policy into an intermittently working one.",
    },
    {
      prompt: "Model inference takes 20 ms. Why is that not the robot's reaction time?",
      options: [
        "Inference time is always about half the true figure",
        "Reaction time depends only on how fast the motors are",
        "Sensing, transfer, processing and sending the command all add to it",
      ],
      answer: 2,
      why: "Exposure, transfer, preprocessing, inference, postprocessing and command transmission all add up. Measure the whole loop end to end.",
    },
    {
      prompt: "You move inference to a server to save onboard compute. What must you decide in advance?",
      options: [
        "A defined safe behaviour for when the connection drops mid-motion",
        "Nothing new, since the server has more compute than the robot does",
        "How to shrink the model to fit the onboard GPU",
      ],
      answer: 0,
      why: "Offloading trades onboard compute for network latency and a new failure mode. The disconnect behaviour must be set beforehand.",
    },
  ],
  "safety-envelopes": [
    {
      prompt: "Where should joint and velocity limits be enforced?",
      options: [
        "Inside the learned policy, as a penalty in its training",
        "Below the controller, in a separate and simple layer",
        "In the planner, so they can be traded off against speed",
      ],
      answer: 1,
      why: "Safety is an independent layer below the controller. It must not share code or a process with what it protects against.",
    },
    {
      prompt: "What should pressing the emergency stop actually do?",
      options: [
        "Make the control program exit cleanly",
        "Send a stop command to the planner",
        "Pause the policy until someone resumes it from the console",
        "Cut drive power through a physical circuit",
      ],
      answer: 3,
      why: "The e-stop is hardware that no software fault can bypass. Its job is that the motors stop making torque, not that the program exits.",
    },
    {
      prompt: "Why does the independent safety layer matter more as control moves to learned policies?",
      options: [
        "Learned policies imitate people, so they need less protection",
        "Learned policies run in the same process as the safety layer",
        "The policy cannot be verified, so this layer is the only place you can make guarantees",
      ],
      answer: 2,
      why: "A model whose behaviour you cannot verify leaves the simple, independently verifiable layer as the one place you can make guarantees.",
    },
  ],
};
