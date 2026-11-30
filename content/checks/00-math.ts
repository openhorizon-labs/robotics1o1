import type { ModuleChecks } from "@/lib/types";

export const mathBackground: ModuleChecks = {
  "linear-algebra": [
    {
      prompt: "As an arm moves, the smallest value in the SVD of its motion matrix shrinks towards zero. What is that warning you about?",
      options: [
        "The arm is near a pose where it loses a direction",
        "The system is about to oscillate and never settle down",
        "The measurements outnumber the unknowns in the fit",
        "The arm has spare joints it can use to avoid obstacles",
      ],
      answer: 0,
      why: "The SVD shows how a matrix stretches space. A tiny smallest value means one direction is nearly collapsing, which is a singularity.",
    },
    {
      prompt: "You calibrate a camera from 200 measurements to estimate 6 unknown numbers. Which tool from the lesson fits this job?",
      options: ["Eigenvalue analysis", "Null space projection", "Least squares"],
      answer: 2,
      why: "Least squares finds the best answer when you have more measurements than unknowns, and the lesson names calibration as exactly that case.",
    },
    {
      prompt: "You want to know whether a system will settle down after a bump or run away. What does the lesson say answers that?",
      options: [
        "The rank of its matrix",
        "Its eigenvalues",
        "A least-squares fit to its data",
        "Its pseudoinverse",
      ],
      answer: 1,
      why: "Eigenvalues decide whether a system settles or blows up, which is what stability means.",
    },
  ],
  "probability-for-robotics": [
    {
      prompt: "A robot in a corridor knows how far along it is but not how far across. A planner treats its uncertainty as a single radius. What goes wrong?",
      options: [
        "Nothing, since one radius fully captures the covariance",
        "It will be wrong in one direction, as the uncertainty is long and thin",
        "The filter can no longer apply Bayes' rule to any of its new measurements",
      ],
      answer: 1,
      why: "Covariance is a shape, not a number. A cigar-shaped uncertainty summed up as one radius is wrong in one direction.",
    },
    {
      prompt: "Why does the Kalman filter have a neat formula?",
      options: [
        "Bell curves stay bell curves under straight-line maths and when multiplied",
        "It ignores how likely each measurement was, which removes the hard part",
        "It treats uncertainty as a single number rather than a full shape",
        "It assumes the robot does not move between measurements",
      ],
      answer: 0,
      why: "Stretch a Gaussian with a straight-line function, or multiply two together, and you still have a Gaussian. That is what keeps the filter tidy.",
    },
    {
      prompt: "State estimation is Bayes' rule used over and over. What does it combine with your belief before a measurement to give your belief after?",
      options: [
        "The robot's joint limits",
        "The simulator's step size",
        "How likely the measurement was",
        "The covariance of the motors",
      ],
      answer: 2,
      why: "Bayes' rule takes the belief before the measurement and how likely that measurement was, and gives the belief after.",
    },
  ],
  optimization: [
    {
      prompt: "Why is a convex problem safe to run inside a robot's control loop?",
      options: [
        "It has no constraints, so the solver never stops at a limit",
        "Its answer depends on a good starting guess, which the loop supplies",
        "It always has fewer variables than a non-convex problem",
        "It is bowl-shaped, with one lowest point that solvers find reliably",
      ],
      answer: 3,
      why: "A convex problem has a single lowest point and solvers find it reliably, so it can sit inside a loop that must not fail.",
    },
    {
      prompt: "A solver for a motion through contact gives a different answer each time you change its starting guess. What explains this?",
      options: [
        "It is convex, so many different answers are equally good",
        "It is non-convex, so the solver finds the valley nearest its start",
        "The KKT conditions cannot be written down for contact problems",
      ],
      answer: 1,
      why: "A non-convex problem has many valleys, so the starting guess decides the answer. The lesson places planning through contact here.",
    },
    {
      prompt: "In a robotics optimisation with contact, what do the Lagrange multipliers often turn out to be?",
      options: [
        "The joint angles",
        "The solver's step sizes",
        "The contact forces",
        "The distances to obstacles",
      ],
      answer: 2,
      why: "The multipliers describe how hard a limit pushes back. In robotics they are often literally the contact forces, so you can read the output as physics.",
    },
  ],
  "differential-equations": [
    {
      prompt: "A simulated pendulum with no motor and no friction swings a little higher each time. Before hunting for a physics bug, what should you check?",
      options: [
        "The step size and the integration method",
        "The mass and length of the pendulum",
        "The point the model was linearised around",
      ],
      answer: 0,
      why: "Explicit Euler adds fake energy to swinging things, and a stepping artefact looks identical to a physics bug.",
    },
    {
      prompt: "Why does a hard contact next to a slow-moving arm force a simple explicit simulator into tiny steps?",
      options: [
        "Contact adds fake energy in the same way explicit Euler does",
        "Linearisation stops being valid anywhere near a contact",
        "It mixes very fast and very slow motion, which makes it stiff",
        "Contact forces are too large to store in floating point",
      ],
      answer: 2,
      why: "Stiff systems mix very fast and very slow motion and force explicit methods into very small steps. A hard contact beside a slow arm is exactly that mix.",
    },
    {
      prompt: "A controller was designed from a model linearised around one pose. The robot now works far from that pose. What should you expect?",
      options: [
        "Nothing changes, because a linearised model is exact at every pose",
        "The straight-line stand-in fits worse, so its assumptions are less true",
        "The controller gets steadily more accurate the further it moves away",
      ],
      answer: 1,
      why: "Linearising uses a straight-line approximation near one operating point. It becomes less true the further you move from that point.",
    },
  ],
  "lie-groups": [
    {
      prompt: "You average two rotation matrices entry by entry. What does the lesson say you get?",
      options: [
        "The rotation exactly halfway between them",
        "Something that is no longer a valid rotation",
        "The angular velocity that links the two",
      ],
      answer: 1,
      why: "Rotations do not behave like ordinary numbers. Adding or averaging them gives something that is not a valid rotation at all.",
    },
    {
      prompt: "In the lesson's picture, rotations sit on a curved surface. What is the matching flat space?",
      options: [
        "The roll, pitch and yaw angles you would show on a screen",
        "Ordinary 3D position",
        "The nine entries of a rotation matrix",
        "Angular velocity: how fast you spin about each axis",
      ],
      answer: 3,
      why: "The flat space that goes with rotations is just angular velocity. Adding works there, unlike on the curved surface.",
    },
    {
      prompt: "A filter needs to nudge an orientation estimate by a small correction. What is the proper way to do it?",
      options: [
        "Add the correction straight onto the nine matrix entries",
        "Average the old and the corrected matrices entry by entry",
        "Work in the flat space, then map back with the exponential map",
      ],
      answer: 2,
      why: "Do the maths in the flat space where adding works, then map back with the exponential map. That keeps every rotation valid.",
    },
  ],
  "deep-learning-basics": [
    {
      prompt: "Why are differentiable simulators interesting for training robot models?",
      options: [
        "They always run faster than ordinary physics simulators",
        "They never produce inputs that fall outside the model's training data",
        "Backpropagation lets anything differentiable be trained end to end",
        "They remove the need for attention in transformers",
      ],
      answer: 2,
      why: "Backpropagation is just the chain rule done efficiently. Its practical meaning is that anything differentiable can be trained end to end.",
    },
    {
      prompt: "Robot AI models are mostly built on which kind of network, the one that uses attention to decide which parts of the input matter?",
      options: ["Convolutional networks", "Transformers", "Least-squares models"],
      answer: 1,
      why: "Transformers use attention to pick out what matters in the input, and robot AI models are built on them.",
    },
    {
      prompt: "Why does the lesson say a robot's safety system must sit outside the neural network?",
      options: [
        "The network does worse on unfamiliar inputs and gives no warning",
        "Neural networks cannot run fast enough to check safety in time",
        "Backpropagation would gradually train the safety rules away",
        "Transformers have no way to output forces or torques",
      ],
      answer: 0,
      why: "A model fails quietly outside its training data, with no error message. On a robot that can mean a wrong force on a moving machine.",
    },
  ],
};
