import type { ModuleChecks } from "@/lib/types";

export const kinematics: ModuleChecks = {
  "degrees-of-freedom": [
    {
      prompt: "A seven-joint arm can put its hand in the same place with many different joint settings. What is that spare freedom good for?",
      options: [
        "Dodging an obstacle or staying away from a joint limit",
        "Making forward kinematics give several hand poses for one setting",
        "Removing the need to solve inverse kinematics",
      ],
      answer: 0,
      why: "With a seventh joint there are many ways to reach the same hand pose, and you can spend that spare freedom on avoiding obstacles or joint limits.",
    },
    {
      prompt: "A factory needs fast pick-and-place on a flat table. Why might a four-joint SCARA arm beat a six-joint arm?",
      options: [
        "It has spare freedom to dodge obstacles on the table",
        "It can reach any position at any angle in its reach",
        "It is simpler and stiffer, and the task does not need six",
        "It has more degrees of freedom than a six-joint arm",
      ],
      answer: 2,
      why: "Fewer than six is a design choice. For fast flat pick-and-place a SCARA is simpler and stiffer, and the task does not need all six freedoms.",
    },
    {
      prompt: "A six-joint arm still cannot reach a point that is well inside its outer radius. What does the lesson say can explain this?",
      options: [
        "Six joints are never enough; you need seven to reach everywhere",
        "Joint limits and the arm's shape can also block reach",
        "Forward kinematics has no answer at that point",
      ],
      answer: 1,
      why: "Counting joints is not the whole story. Joint limits and the arm's shape also block reach.",
    },
  ],
  "forward-kinematics": [
    {
      prompt: "You know all the joint angles of an arm. How many hand poses does forward kinematics give you?",
      options: [
        "None, unless the target is within reach",
        "Exactly one",
        "Up to eight, one per elbow and wrist choice",
        "Endless poses on a seven-joint arm",
      ],
      answer: 1,
      why: "Forward kinematics multiplies one transform per joint from base to hand. It always works and there is exactly one answer.",
    },
    {
      prompt: "In the two-link arm, why does the second link point at θ₁ + θ₂ in world terms rather than at θ₂?",
      options: [
        "The second angle is measured from link one, not from the ground",
        "Both joints turn about the same fixed axis in the world",
        "The DH convention adds every joint angle to the next one",
      ],
      answer: 0,
      why: "θ₂ is measured relative to the first link, so in world terms the second link points at θ₁ + θ₂. The lesson flags this as the step people get wrong.",
    },
    {
      prompt: "Why does the lesson suggest reading a robot's shape from its URDF file rather than from DH parameters for real work?",
      options: [
        "DH cannot describe joints that rotate, only ones that slide",
        "URDF packs each joint into four numbers",
        "DH gives more than one hand pose per set of angles",
        "DH is fiddly, and two versions in circulation do not match",
      ],
      answer: 3,
      why: "DH is fiddly and comes in two mismatched versions. Learn enough to read a paper, and use the URDF to build things.",
    },
  ],
  "the-jacobian": [
    {
      prompt: "Why must the Jacobian be recomputed every control cycle?",
      options: [
        "Rounding error makes the old one drift out of date",
        "It is a local picture that depends on the current pose",
        "It depends on how hot the motors are running",
      ],
      answer: 1,
      why: "The Jacobian describes the robot right where it stands now. It changes every time the robot moves, so you recompute it constantly.",
    },
    {
      prompt: "You want the arm to press on a surface with a set force at the hand. How does the Jacobian help?",
      options: [
        "It gives the joint angles that put the hand on the surface",
        "It measures the contact force directly from the joint speeds",
        "Used in reverse, it turns a hand force into joint torques",
      ],
      answer: 2,
      why: "Flip the Jacobian around and the same table maps a force at the hand to the joint torques that produce it. That is how force control works.",
    },
    {
      prompt: "For the two-link arm, det J = L₁L₂ sin θ₂. At which poses does the arm lose a direction of motion?",
      options: [
        "When θ₂ = 90°, with the elbow at a right angle",
        "Whenever the shoulder angle θ₁ is 0°",
        "Whenever θ₁ + θ₂ = 90°, so the forearm points straight up",
        "When θ₂ = 0° or 180°, elbow straight or fully folded",
      ],
      answer: 3,
      why: "The determinant vanishes when sin θ₂ = 0. That happens with the elbow straight or folded fully back, whatever the shoulder is doing.",
    },
  ],
  "inverse-kinematics": [
    {
      prompt: "Halfway through a move, an arm's IK solution switches from elbow-up to elbow-down. What happens?",
      options: [
        "Nothing visible, since both put the hand in the same place",
        "The arm suddenly swings a long way at speed, unasked",
        "The hand jumps to a different target position",
        "The solver fails and the arm stops in place",
      ],
      answer: 1,
      why: "Both branches reach the same hand pose, but the joints are far apart. Switching mid-move makes the arm swing a long way, fast, with nobody asking it to.",
    },
    {
      prompt: "An iterative IK solver needs a starting guess. What does the lesson recommend?",
      options: [
        "Start from the arm's current pose",
        "Start from a random pose to explore more solutions",
        "Start with every joint at zero",
      ],
      answer: 0,
      why: "The answer depends on the starting guess. Starting from the current pose is a feature; starting somewhere random is a hazard.",
    },
    {
      prompt: "Solving the two-link arm by hand, the value you are about to pass to arccos comes out as 1.3. What does that mean?",
      options: [
        "You should take the elbow-down branch",
        "The arm is at a singularity with endless solutions",
        "The target is out of reach, so there is no solution",
        "You should switch to damped least squares",
      ],
      answer: 2,
      why: "If the argument to arccos falls outside the range −1 to 1, the target is simply out of reach. Check this before calling arccos.",
    },
  ],
  singularities: [
    {
      prompt: "An arm is commanded to keep its hand moving at a steady speed while it approaches a singular pose. What happens to the joint speeds?",
      options: [
        "They stay steady, matching the hand speed",
        "They slowly drop towards zero",
        "They shoot up towards infinity",
        "They flip sign and reverse direction",
      ],
      answer: 2,
      why: "Near a singularity the joint speeds needed for the hand motion shoot up. The lesson calls this a real safety hazard, not just awkward maths.",
    },
    {
      prompt: "On most six-joint arms, where does the wrist singularity sit?",
      options: [
        "Only at the outer edge of its reach, with the arm fully stretched",
        "Mid-workspace, wherever two of the wrist axes line up",
        "Only when the arm is folded fully back against its own base",
      ],
      answer: 1,
      why: "The wrist singularity is not a rare corner case. It sits right in the middle of the useful working area, where two wrist axes line up.",
    },
    {
      prompt: "A planned straight-line path passes right through a wrist singularity. What does the lesson recommend?",
      options: [
        "Raise the gains so the arm can push through it",
        "Switch IK branches at the singular point",
        "Ignore it, as singularities are rare corner cases",
        "Route the path around it, and slow down near it",
      ],
      answer: 3,
      why: "Driving a straight line through the wrist singularity makes the wrist flip violently. Watch for it live, slow down near it, and plan around it.",
    },
  ],
};
