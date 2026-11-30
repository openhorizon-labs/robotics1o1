import type { ModuleChecks } from "@/lib/types";

export const nonlinearControl: ModuleChecks = {
  "lyapunov-stability": [
    {
      prompt: "You want to show a nonlinear system converges, but you cannot solve its equations. What does Lyapunov's method ask you to find instead?",
      options: [
        "The eigenvalues of the system, all with negative real part",
        "A state function, positive except at equilibrium, that always decreases",
        "A closed-form solution of the equations, valid from at least one starting state",
        "A simulation that reaches the equilibrium from many starting states",
      ],
      answer: 1,
      why: "If a positive-definite function strictly decreases along every trajectory, the system must converge. You never have to solve the differential equation.",
    },
    {
      prompt: "You need a Lyapunov candidate for a robot arm under a new controller. What does the lesson suggest trying first?",
      options: [
        "The largest eigenvalue of the linearized system",
        "The time the arm takes to reach its goal",
        "The arm's total mechanical energy",
        "The sum of the commanded joint torques",
      ],
      answer: 2,
      why: "For mechanical systems, total energy is the natural first candidate for a Lyapunov function.",
    },
    {
      prompt: "After a week of searching you have found no Lyapunov function for your controller. What can you conclude?",
      options: [
        "Nothing about stability, either way",
        "The closed loop is unstable",
        "The system is stable, but only locally",
        "The controller needs more damping",
      ],
      answer: 0,
      why: "No procedure constructs Lyapunov functions in general, so failing to find one proves nothing. Absence is not instability.",
    },
  ],
  "regions-of-attraction": [
    {
      prompt: "A balancing robot's controller has a stability proof. A hard shove still knocks it over. What best explains this?",
      options: [
        "The proof must have contained an error",
        "Stability proofs only hold for linear systems",
        "The controller gains were too low to resist any push at all",
        "The shove took it outside the region of attraction",
      ],
      answer: 3,
      why: "Nonlinear stability is local. Start outside the region of attraction and no amount of correct control recovers you.",
    },
    {
      prompt: "Using a sublevel set of a Lyapunov function, you estimate a robot recovers from leans up to 10 degrees. What does that say about the true region of attraction?",
      options: [
        "It is at least that large",
        "It is at most that large",
        "It is exactly that large",
        "Nothing; the estimate and the true region are unrelated",
      ],
      answer: 0,
      why: "The largest sublevel set where the decrease condition holds is a conservative inner estimate. The true region is at least this large.",
    },
    {
      prompt: "Why is knowing the boundary of the region of attraction useful while the robot is running?",
      options: [
        "It proves the controller is stable from every state the robot can reach",
        "It tells a supervisor when to abandon the task and trigger a recovery",
        "It shows how far the gains can be raised safely",
        "It removes the need for a Lyapunov function",
      ],
      answer: 1,
      why: "The boundary is actionable. It turns an abstract guarantee into an operational one by telling a supervisor when to give up and recover.",
    },
  ],
  "feedback-linearization": [
    {
      prompt: "Computed-torque control cancels an arm's nonlinear terms using its model. The model's mass parameters are off by 10%. What happens?",
      options: [
        "Feedback corrects the cancellation, so the loop is still exactly linear",
        "The cancellation is inexact and some nonlinearity remains",
        "The loop becomes passive, so model error no longer matters",
        "The controller switches over to sliding mode",
      ],
      answer: 1,
      why: "Cancellation is only as exact as the model. Parameter error leaves residual nonlinearity behind.",
    },
    {
      prompt: "Why does feedback linearization fail outright on an underactuated system?",
      options: [
        "There are too few actuators to cancel every nonlinear term",
        "Underactuated systems have no nonlinear terms to cancel",
        "The model of an underactuated system cannot be written down",
      ],
      answer: 0,
      why: "Feedback linearization needs actuators to cancel the nonlinearity. An underactuated system simply lacks enough of them.",
    },
    {
      prompt: "An impedance controller stays stable when pressed against a surface it has no model of. Which property explains this?",
      options: [
        "Exact cancellation of the surface dynamics",
        "A high-gain loop that overrides contact forces",
        "An accurate estimate of the surface stiffness",
        "Passivity of both the robot and the controller",
      ],
      answer: 3,
      why: "Mechanical robots are passive, and a passive controller keeps the closed loop passive and stable. That holds regardless of model accuracy, which is why contact tasks rely on it.",
    },
  ],
  "robust-and-adaptive": [
    {
      prompt: "A robust controller is designed to work for every plant in a bounded set around your model. What is the main price?",
      options: [
        "It must estimate the plant's parameters online while the robot is running",
        "It can go unstable when the robot barely moves",
        "Its performance suits the worst plausible plant, not the actual one",
        "It only works when the model is exact",
      ],
      answer: 2,
      why: "Robust control gives a strong guarantee and pays in conservatism. You get performance appropriate to the worst plausible plant.",
    },
    {
      prompt: "A sliding-mode controller rejects disturbances well in simulation but is hard on the real actuators. Why?",
      options: [
        "Its discontinuous term causes chattering",
        "Its parameters drift without excitation",
        "It is tuned for the worst plausible plant",
        "Model error leaves residual nonlinearity",
      ],
      answer: 0,
      why: "Sliding mode holds the state on a surface with a discontinuous term. The cost is chattering, which is hard on real actuators.",
    },
    {
      prompt: "An adaptive controller runs for an hour on a task that barely moves the robot. Its parameter estimates wander off to nonsense. What was missing?",
      options: [
        "A larger bounded uncertainty set",
        "A discontinuous switching term",
        "Persistent excitation",
        "A more conservative fixed controller",
      ],
      answer: 2,
      why: "Adaptation needs persistent excitation. Under insufficient excitation the parameters drift.",
    },
  ],
  "control-barrier-functions": [
    {
      prompt: "What does a control barrier function certify that a Lyapunov function does not?",
      options: [
        "That the state reaches the goal faster",
        "That the state never leaves a safe set",
        "That the model is accurate",
        "That the controller is optimal",
      ],
      answer: 1,
      why: "Lyapunov functions certify that you reach a goal. Barrier functions certify that you never leave a safe set, which is a different guarantee.",
    },
    {
      prompt: "Why can the barrier condition be enforced by a small quadratic program solved every cycle?",
      options: [
        "The safe set is always a simple sphere around the robot",
        "The QP plans over a long horizon",
        "The proposing controller is always linear",
        "The condition is affine in the control input",
      ],
      answer: 3,
      why: "The barrier yields a condition on the input that is affine in it. That is exactly the kind of constraint a small per-cycle QP can enforce.",
    },
    {
      prompt: "A learned policy you cannot verify drives a robot near a wall, with a barrier-function safety filter after it. Where does the safety guarantee live?",
      options: [
        "In the filter, which minimally changes the proposed action",
        "In the policy, which must be retrained until it respects the wall",
        "Nowhere, because a learned policy cannot be made safe",
      ],
      answer: 0,
      why: "The filter minimally modifies whatever the controller proposes, so safety belongs to the filter. It is still only as good as the model and the constraint you wrote.",
    },
  ],
};
