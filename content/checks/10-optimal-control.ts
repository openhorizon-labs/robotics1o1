import type { ModuleChecks } from "@/lib/types";

export const optimalControl: ModuleChecks = {
  "dynamic-programming": [
    {
      prompt: "What does the value function assign to a state?",
      options: [
        "The immediate cost of being in that state",
        "The best action to take in that state",
        "The cost-to-go under optimal behaviour",
        "The cost of the path already travelled to reach it",
      ],
      answer: 2,
      why: "The value function is the cost-to-go: the total future cost of behaving optimally from that state onward.",
    },
    {
      prompt: "How does Bellman's equation define the value of a state?",
      options: [
        "The immediate cost plus the value of where you land",
        "The average of its neighbours' values",
        "The straight-line distance from that state to the goal",
      ],
      answer: 0,
      why: "Bellman's equation is recursive. A state's value is its immediate cost plus the value of where you land, and value iteration sweeps that until the values stop changing.",
    },
    {
      prompt: "Why can you not solve a seven-joint arm's control problem by exact value iteration?",
      options: [
        "Value iteration only works on linear dynamics models",
        "The values never stop changing for a real robot",
        "Bellman's equation only holds for gridworlds",
        "There are far too many states to tabulate",
      ],
      answer: 3,
      why: "The table needs a cell per state, and a robot's state space is enormous. That is the curse of dimensionality, and LQR, MPC, and RL are all ways around it.",
    },
  ],
  lqr: [
    {
      prompt: "What does the controller look like at run time once LQR has been solved?",
      options: [
        "An optimisation re-solved every control cycle",
        "A fixed law u = −Kx, with a constant gain matrix K",
        "A separately tuned PID loop for each joint",
      ],
      answer: 1,
      why: "Linear dynamics plus quadratic cost gives a constant gain K from the Riccati equation. There is no online optimisation or search.",
    },
    {
      prompt: "An LQR controller was designed by linearising a robot about one operating point. Where should you expect it to work well?",
      options: [
        "Near that operating point, degrading further away",
        "Everywhere, since the LQR solution is provably exact",
        "Only far from the operating point",
        "Only when the robot is not moving",
      ],
      answer: 0,
      why: "The linear model is only valid near the point you linearised about, so the controller's validity shrinks as you move away.",
    },
    {
      prompt: "You increase R in an LQR design. What are you telling the controller?",
      options: [
        "State error now matters more than it did before",
        "It should stop respecting the joint limits",
        "It should recompute the gain K on every cycle",
        "Effort now costs more",
      ],
      answer: 3,
      why: "Q says how much you care about state error, and R how much you care about effort. Raising R makes control effort more expensive.",
    },
  ],
  mpc: [
    {
      prompt: "MPC has just optimised a trajectory over its horizon. What does it do with that plan?",
      options: [
        "Executes the whole plan open loop, without re-solving",
        "Applies only the first control, then re-solves from the new state",
        "Runs it to the end of the horizon, then re-solves from there",
        "Turns it into a constant gain for later use",
      ],
      answer: 1,
      why: "MPC executes only the first control, throws the rest away, and re-solves from the new state. That recomputation turns an open-loop plan into feedback.",
    },
    {
      prompt: "What is MPC's main advantage over LQR?",
      options: [
        "It needs no model of the system being controlled",
        "It needs less computation per control cycle",
        "It handles constraints inside the optimisation",
        "It gives a closed-form gain with no solving",
      ],
      answer: 2,
      why: "Joint limits, torque saturation, obstacles, and contact enter the optimisation directly rather than being clipped afterwards.",
    },
    {
      prompt: "To meet a solve-time deadline you shorten the MPC horizon, and now the robot hits a wall it used to brake for. Why?",
      options: [
        "It no longer sees the wall in time to brake",
        "Short horizons cannot include constraints such as walls",
        "Warm-starting fails on short horizons",
      ],
      answer: 0,
      why: "Horizon length trades foresight against solve time. Cut it too short and the controller stops anticipating the wall.",
    },
  ],
  "trajectory-optimization": [
    {
      prompt: "What does trajectory optimisation solve for?",
      options: [
        "A geometric path, which is then timed separately afterwards",
        "Only the final state the motion must reach",
        "A constant feedback gain for the whole motion",
        "States and controls together, under the dynamics",
      ],
      answer: 3,
      why: "It solves one large nonlinear program for states and controls jointly, with the dynamics as constraints, so the result respects physics and limits by construction.",
    },
    {
      prompt: "A trajectory optimiser seeded with a straight line converges to a useless motion. What does that tell you?",
      options: [
        "The problem has no good solution from any starting point",
        "The optimiser is local; the seed decides a lot",
        "Collocation cannot represent lines",
      ],
      answer: 1,
      why: "The solver finds a nearby good solution, not the global best. Seed it badly and it converges to something useless or not at all.",
    },
    {
      prompt: "Why is contact-implicit trajectory optimisation much harder than the contact-free case?",
      options: [
        "Choosing when contact happens is combinatorial",
        "It can no longer treat the dynamics as constraints at all",
        "It only works with shooting methods, not collocation",
        "It needs a full sampling planner to run before it",
      ],
      answer: 0,
      why: "Contact-implicit formulations decide when contact occurs as part of the optimisation, and that decision is combinatorial.",
    },
  ],
};
