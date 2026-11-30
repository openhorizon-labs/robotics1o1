import type { ModuleChecks } from "@/lib/types";

export const manipulation: ModuleChecks = {
  grasping: [
    {
      prompt: "What does force closure ask about a grasp?",
      options: [
        "Whether the object's geometry alone immobilizes it",
        "Whether the fingers can resist an arbitrary external wrench",
        "Whether the arm can reach the grasp pose without any collision",
        "Whether a learned model ranks the grasp highly",
      ],
      answer: 1,
      why: "Force closure asks whether the fingers can resist any external wrench. Form closure is the separate question of whether geometry alone holds the object.",
    },
    {
      prompt: "A grasp holds a dry glass firmly. The same finger placement lets the glass slip when it is wet. Why?",
      options: [
        "The glass's shape has changed",
        "The gripper's motors squeeze more weakly on a wet object",
        "The grasp detector cannot see water",
        "Lower friction shrinks each contact's friction cone",
      ],
      answer: 3,
      why: "Friction cones set what each contact can do, and low friction shrinks them sharply. Grasp quality collapses on wet or polished surfaces even with the geometry unchanged.",
    },
    {
      prompt: "Your robot must grasp household objects it has no models of. Which pipeline matches the lesson?",
      options: [
        "Propose many grasps from the point cloud, rank them, check the top few, keep a fallback",
        "Run an analytic force-closure test on each object's model, then execute the single best grasp",
        "Compute one grasp from the depth image and retry it until it works",
      ],
      answer: 0,
      why: "Analytic methods need object models you often do not have. Learned proposals generalize to novel objects, and the practical stack ranks, checks reachability, and keeps a fallback.",
    },
  ],
  "bin-picking": [
    {
      prompt: "A pose estimator reports a confident pose for a half-buried object in a bin. How should you treat that confidence?",
      options: [
        "As reliable, because the estimator already accounts for occlusion",
        "As too high: occlusion makes real uncertainty far larger",
        "As exact, provided the object was segmented",
      ],
      answer: 1,
      why: "In clutter, the pose of a half-visible object carries far more uncertainty than the confident number the pipeline reports.",
    },
    {
      prompt: "Why does antipodal grasp sampling on the raw point cloud remain a strong baseline in clutter?",
      options: [
        "It identifies each object first, then looks up a stored grasp for it",
        "It guarantees force closure on every object it tries",
        "It needs no depth data, only a colour image",
        "It pinches opposing surfaces without needing object identity",
      ],
      answer: 3,
      why: "Antipodal sampling looks for pairs of opposing surfaces with good normal alignment. That sidesteps object identity, which clutter makes unreliable.",
    },
    {
      prompt: "A bin picker tries the same grasp on the same spot five times in a row and fails every time. What design change does the lesson point to?",
      options: [
        "Re-perceive after each attempt and track failures by region",
        "Fit a better single-shot grasp model and keep retrying the best grasp",
        "Estimate every pose once at the start and reuse those poses throughout",
        "Move the arm more slowly so that the pile never shifts",
      ],
      answer: 0,
      why: "Grasping is a loop, not a shot. The pile changes after every pick, and repeated identical attempts are the classic bug.",
    },
  ],
  "contact-rich-tasks": [
    {
      prompt: "A position-controlled robot is sent to the nominal hole location for a peg insertion and jams. What is the root cause?",
      options: [
        "The controller gains are set too low to overcome friction",
        "The clearance is smaller than the calibration error",
        "The peg is too heavy for the arm",
        "The wrist has too much compliance",
      ],
      answer: 1,
      why: "When clearance is below calibration error, pure position control fails by construction. The peg hits the chamfer rather than entering.",
    },
    {
      prompt: "A robot must wipe a table. How should control be split across directions?",
      options: [
        "Force control in the plane, position control normal to it",
        "Position control on every axis, with high gains",
        "Position control in the plane, force control normal to it",
        "Force control on every axis",
      ],
      answer: 2,
      why: "Wiping is position control in the plane and force control normal to it. Getting this decomposition right matters more than the gains.",
    },
    {
      prompt: "What does adding compliance, in the controller or the wrist, achieve during a peg-in-hole insertion?",
      options: [
        "It lets contact guide the part in instead of resisting it",
        "It makes the robot's position more precise than its calibration",
        "It lets the robot push harder against the chamfer",
        "It removes the need for contact altogether",
      ],
      answer: 0,
      why: "The classical fix is to stop fighting the contact. Compliance, from an impedance controller or a compliant wrist, lets the contact guide the part into the hole.",
    },
  ],
  "mobile-manipulation": [
    {
      prompt: "What does putting an arm on a mobile base cost you?",
      options: [
        "Reach, because the arm must be shorter",
        "The ability to plan arm motions separately",
        "A precisely known base frame",
        "Joint encoder accuracy",
      ],
      answer: 2,
      why: "Wheel odometry drifts and the base settles differently on different floors. The exact base frame of a fixed arm becomes an estimate.",
    },
    {
      prompt: "A mobile manipulator drives to a workbench to insert a small part. How should it get the precision it needs?",
      options: [
        "Trust wheel odometry, since the arm itself is well calibrated",
        "Drive slowly enough that odometry has no time to drift",
        "Re-localize against the workpiece after arriving",
        "Plan base and arm together, which removes base error",
      ],
      answer: 2,
      why: "Precision tasks either re-localize against the workpiece on arrival or servo on observations, rather than trusting the base pose.",
    },
    {
      prompt: "When is whole-body planning worth its cost over driving there and then reaching?",
      options: [
        "When the task needs motions neither base nor arm could do alone",
        "When the planning problem must be kept as small and fast as possible",
        "When the base pose is already known exactly",
      ],
      answer: 0,
      why: "Whole-body planning treats base and arm as one redundant system. That unlocks motions neither could do alone, at the cost of a much larger planning problem.",
    },
  ],
  "tactile-sensing": [
    {
      prompt: "Why does tactile sensing matter most at the moment the gripper closes?",
      options: [
        "Cameras cannot run while the arm is moving",
        "The fingers block the camera's view of the contact",
        "Force-torque sensors switch off as soon as contact begins",
        "Vision is too slow to track a closing gripper",
      ],
      answer: 1,
      why: "Vision stops exactly when it matters most, because the fingers occlude the contact. Tactile sensors cover that blind spot.",
    },
    {
      prompt: "A gripper must notice an object starting to slip between its fingers. Which sensor does the lesson favour?",
      options: [
        "A force-torque sensor at the wrist",
        "A camera mounted above the workspace, looking down at the gripper",
        "A vision-based tactile sensor in the fingertip",
      ],
      answer: 2,
      why: "A camera looking at a deformable gel inside the fingertip gives dense readings of contact geometry, slip, and shear that a wrist force-torque sensor cannot resolve.",
    },
    {
      prompt: "A soft gripper picks up odd-shaped objects despite sloppy pose estimates. What does it give up in exchange?",
      options: [
        "Its ability to distribute contact force",
        "Precision and clean rigid-body models",
        "Tolerance to errors in the object's pose",
        "Its ability to conform to the object's shape",
      ],
      answer: 1,
      why: "Compliance buys robustness to pose error. Soft bodies have effectively infinite degrees of freedom, so rigid-body modelling no longer applies and precision drops.",
    },
  ],
  "dexterous-hands": [
    {
      prompt: "A two-jaw gripper and a multi-fingered hand both grab a pen awkwardly. What can the hand do that the gripper cannot?",
      options: [
        "Squeeze the pen harder so that it cannot slip",
        "Reposition the pen without putting it down",
        "Grab the pen without making contact",
        "Plan the grasp without any sensing",
      ],
      answer: 1,
      why: "That is in-hand manipulation. A two-jaw gripper's only recovery from a bad grasp is to put the object down and try again.",
    },
    {
      prompt: "Why is analytic control impractical for in-hand manipulation?",
      options: [
        "Multi-fingered hands have no joint sensors",
        "Many joints, shifting contacts, and a moving object",
        "The object's mass can never be measured",
        "Multi-fingered hands are too slow for closed-loop feedback control",
      ],
      answer: 1,
      why: "Twenty or more degrees of freedom, contacts appearing and disappearing, and an object moving in the hand make analytic control impractical.",
    },
    {
      prompt: "What made learned in-hand reorientation work, according to the lesson?",
      options: [
        "Large datasets of human hand videos",
        "Tactile sensors on every fingertip, which have now become standard",
        "Precise analytic models of each object",
        "Massively parallel simulation with heavy domain randomization",
      ],
      answer: 3,
      why: "Policies trained in massively parallel simulation with heavy domain randomization reoriented objects never seen in training. Tactile sensing on every fingertip is still not standard.",
    },
  ],
};
