import type { ModuleChecks } from "@/lib/types";

export const hri: ModuleChecks = {
  "humans-in-the-loop": [
    {
      prompt: "A robot in a busy hallway treats each person as a moving obstacle with an uncertain future position. What tends to happen?",
      options: [
        "It comes to see every path as unsafe and stops",
        "Its predictions sharpen the further ahead it looks, so it speeds up",
        "People stop walking, so the robot always has a clear path",
        "It ignores the uncertainty and drives straight through the crowd",
      ],
      answer: 0,
      why: "This is the freezing robot problem. Uncertainty grows along the prediction horizon until every path looks unsafe.",
    },
    {
      prompt: "A person walking toward a robot in a corridor will yield if the robot signals its intent clearly. What does this mean for the robot's planner?",
      options: [
        "It should wait until the person has fully committed to a side before it moves at all",
        "The person's future position can be extrapolated from current velocity alone",
        "Its own motion is an input to what the person does next, not only a reaction to a prediction",
        "The person should be modelled as adversarial, to stay on the safe side",
      ],
      answer: 2,
      why: "People adapt to the robot, so the interaction is joint. The robot's motion is an input to the person's behaviour, not just a response to a prediction of it.",
    },
    {
      prompt: "What new risk comes with modelling people as goal-directed agents who adapt to the robot?",
      options: [
        "The robot can no longer infer a person's intent from their partial motion",
        "The human model becomes safety-critical, and its errors are hard to spot",
        "The robot must always yield first, so it ends up slower than a freezing robot",
      ],
      answer: 1,
      why: "Once the robot relies on its human model to act, that model is a safety-relevant component, and a wrong one fails in ways that are hard to detect.",
    },
  ],
  legibility: [
    {
      prompt: "Which description fits legible motion?",
      options: [
        "It matches what an observer expects once they already know the goal",
        "It takes the shortest, most efficient path to the goal",
        "It is replanned online as the scene changes",
        "It lets an observer infer the robot's goal quickly",
      ],
      answer: 3,
      why: "Legible motion reveals the goal early. Matching expectations for a known goal is predictability, which pulls in a different direction.",
    },
    {
      prompt: "A robot reaches for one of two cups sitting side by side. Its shortest path leaves a watching person unsure which cup it wants. What does the lesson suggest?",
      options: [
        "Keep the shortest path, because efficient motion is always the easiest to read",
        "Exaggerate the path away from the other cup, even though it is no longer the shortest",
        "Move faster so that the unclear part of the motion is over sooner",
      ],
      answer: 1,
      why: "Legibility often needs deliberately suboptimal, exaggerated motion so the intent is unambiguous early.",
    },
    {
      prompt: "Legible motion costs time and efficiency. When is that cost worth paying?",
      options: [
        "Only when the robot works alone inside a fenced cell with no people nearby",
        "Only when the shortest path is blocked and a longer one is needed anyway",
        "Wherever a person must act on what the robot is about to do",
        "Wherever cycle time is the main thing being measured",
      ],
      answer: 2,
      why: "The benefit is a person who can act confidently. In shared space the robot's motion communicates whether it was designed to or not.",
    },
  ],
  "shared-autonomy": [
    {
      prompt: "In shared autonomy, how should the amount of assistance be set?",
      options: [
        "In proportion to its confidence in the operator's goal",
        "At the maximum, since the robot's guess about the goal is usually right",
        "At a fixed level chosen once, during set-up",
        "Higher whenever the operator gives more input",
      ],
      answer: 0,
      why: "The robot predicts the goal from partial input and assists toward it, with assistance growing as its confidence grows.",
    },
    {
      prompt: "A feeding robot's goal prediction is split evenly between two pieces of food. How should it behave?",
      options: [
        "Pick one of the two at random and assist strongly toward it",
        "Take full control until the operator stops moving the joystick",
        "Assist only lightly, since its confidence is low, and leave the operator in charge",
      ],
      answer: 2,
      why: "Assistance should scale with confidence in the goal prediction. An even split means low confidence, so the robot should hold back.",
    },
    {
      prompt: "Users of an assistive arm start fighting it and trusting it less, and task performance drops. What is the most likely cause?",
      options: [
        "The robot's goal prediction is too accurate for the task",
        "The robot is assisting too aggressively",
        "The operator's input bandwidth is too high for the robot to follow",
        "The override is too easy to reach in the middle of a task",
      ],
      answer: 1,
      why: "Over-assistance makes operators lose the sense of being in control, so they fight the robot and trust it less. Keeping override immediate and obvious helps.",
    },
  ],
  "safety-standards": [
    {
      prompt: "Which collaborative mode makes incidental contact with a person tolerable by capping contact forces?",
      options: [
        "Safety-rated monitored stop",
        "Hand-guiding",
        "Speed and separation monitoring",
        "Power and force limiting",
      ],
      answer: 3,
      why: "Power and force limiting caps contact forces. Monitored stop halts the robot, and speed and separation monitoring slows it as people get closer.",
    },
    {
      prompt: "Why is the permissible contact force for a forearm different from the one for a face?",
      options: [
        "Limits are set per body region, from pain-onset thresholds",
        "Faces are usually outside the robot's workspace",
        "Forearms are assumed to be covered by gloves and protective sleeves",
      ],
      answer: 0,
      why: "ISO/TS 15066 gives biomechanical limits per body region, derived from the force at which pain starts.",
    },
    {
      prompt: "A collaborative arm is certified for power and force limiting, and is then given a knife as its tool. What does the lesson say about the result?",
      options: [
        "It is safe, because the robot's certification covers whatever tool it holds",
        "It is safe as long as power and force limiting stays switched on",
        "Not necessarily safe: safety belongs to the whole cell, tool included",
      ],
      answer: 2,
      why: "Safety is a property of the robot, tool, workpiece and layout together. A safe robot holding a knife is not a safe system.",
    },
  ],
  "trust-and-failure": [
    {
      prompt: "Robot A is right 99% of the time and robot B is right 90% of the time. Why might A's failures be more dangerous?",
      options: [
        "A's failures tend to involve more force, because it moves more confidently",
        "People stop checking it, so its rare errors go uncaught",
        "B's operators are more likely to over-trust it",
        "A is more likely to signal low confidence before acting",
      ],
      answer: 1,
      why: "Vigilance decays when errors are rarely seen. High reliability invites less scrutiny, which makes the remaining failures more dangerous.",
    },
    {
      prompt: "Which design helps people build an accurate sense of when to rely on a robot?",
      options: [
        "Hiding low-confidence states, so the robot always looks consistent and sure of itself",
        "Raising average reliability while letting failures stay silent",
        "Signalling low confidence before acting, and failing visibly",
      ],
      answer: 2,
      why: "Communicated uncertainty and visible, recoverable failure calibrate trust. Silent degradation plus high average reliability is the pattern that produces accidents.",
    },
    {
      prompt: "What does the lesson mean by automation bias?",
      options: [
        "Accepting a machine's output without the checking you would apply to a person's work",
        "Refusing to use a system even when it is capable of doing the job",
        "A robot favouring its own predictions over what its sensors report",
        "A bias built into the data the robot was trained on, from its demonstrators",
      ],
      answer: 0,
      why: "Automation bias is over-trust: people take the machine's answer without checking it. Under-trust is the opposite failure.",
    },
  ],
};
