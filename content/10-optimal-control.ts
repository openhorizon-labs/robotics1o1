import type { Module } from "@/lib/types";
import { ref } from "./refs";

export const optimalControl: Module = {
  key: "optimal-control",
  title: "Optimal control",
  job: "Choosing the best action, not just a legal one",
  level: "advanced",
  prereqs: ["dynamics", "actuation", "math"],
  lessons: [
    {
      slug: "dynamic-programming",
      title: "Dynamic programming and the value function",
      minutes: 18,
      summary:
        "The idea that connects optimal control to reinforcement learning.",
      body: [
        "Ask not “what should I do now” but “what is this state worth.” The [[value function]] assigns to every state the total future cost of behaving optimally from there, and once you have it the optimal action is simply the one with the lowest step cost plus value of where it lands. Bellman's equation defines it recursively: the value of a state is the immediate cost plus the value of where you land.",
        "For small discrete problems you can solve this exactly by value iteration, sweeping until the values stop changing. For continuous, high-dimensional robots you cannot — the table has a cell per state and the state space is enormous. Everything that follows in this part and in reinforcement learning is a strategy for approximating this same object: [[LQR]] solves it exactly for a special case, [[MPC]] recomputes it locally, and deep RL learns it from samples.",
      ],
      keyIdeas: [
        "The value function is the cost-to-go from a state under optimal behaviour.",
        "Bellman's equation defines it recursively; value iteration solves it by sweeping.",
        "Exact DP is intractable beyond low dimensions — the curse of dimensionality.",
        "LQR, MPC, and RL are all approximations to this one object.",
      ],
      practice:
        "Solve a 4×4 gridworld by value iteration and watch the values propagate from the goal.",
      sources: [ref.mitDp, ref.cs287, ref.cs285],
    },
    {
      slug: "lqr",
      title: "The linear quadratic regulator",
      minutes: 18,
      summary:
        "The one case where optimal control has a clean, closed-form answer.",
      body: [
        "Take linear dynamics and a quadratic cost — penalize state error and control effort, each with a weighting matrix — and the optimal controller has an exact solution: a constant gain matrix K, with the control being simply u = −Kx. No iteration at run time, no search, and provable stability. This is why [[LQR]] is the workhorse it is.",
        "Real robots are nonlinear, so you linearize about an operating point and apply LQR there, which works well near that point and degrades away from it. The design knobs are the cost weights Q and R: Q says how much you care about state error, R how much you care about effort. Tuning them is far more intuitive than tuning PID gains on a coupled multi-joint system, because the weights express intent rather than mechanism.",
      ],
      keyIdeas: [
        "Linear dynamics plus quadratic cost gives an exact, constant-gain solution.",
        "u = −Kx, with K from the [[Riccati equation]]. No online optimization.",
        "Linearize about an operating point; validity shrinks as you move away.",
        "Tune Q and R — intent — rather than per-joint gains — mechanism.",
      ],
      practice:
        "Increase R on a simulated LQR controller and describe how the response changes.",
      sources: [ref.mitLqr, ref.mitUnder, ref.cs287],
    },
    {
      slug: "mpc",
      title: "Model predictive control",
      minutes: 20,
      summary:
        "Re-solving a short-horizon optimization every cycle, so constraints are handled honestly.",
      body: [
        "[[MPC]] optimizes a trajectory over a short horizon, executes only the first control, then throws the rest away and re-solves from the new state. The recomputation is the point: it turns an open-loop plan into feedback, and it lets the controller anticipate — braking before a limit rather than after violating it.",
        "Its real advantage over [[LQR]] is constraints. Joint limits, torque saturation, obstacle boundaries, and contact conditions enter the optimization directly rather than being clipped afterwards. The price is computation: you are solving an optimization problem inside the control loop, so horizon length, model fidelity, and solver warm-starting are all engineering decisions with hard deadlines attached. That is why it became the workhorse of model-based legged locomotion, now often alongside learned policies.",
      ],
      keyIdeas: [
        "Optimize over a horizon, apply the first action, re-solve next cycle.",
        "Constraints are handled inside the optimization, not clipped after it.",
        "Horizon length trades foresight against solve time.",
        "Warm-start from the previous solution; it is what makes real-time MPC feasible.",
      ],
      practice:
        "Shorten an MPC horizon until the controller stops anticipating a wall. That length is your minimum.",
      sources: [ref.mitUnder, ref.cs287, ref.cs287Video],
    },
    {
      slug: "trajectory-optimization",
      title: "Trajectory optimization",
      minutes: 20,
      summary:
        "Solving for a whole motion at once, including through contact.",
      body: [
        "Instead of searching for a path and then timing it, trajectory optimization solves for states and controls together as one large nonlinear program, subject to the dynamics as constraints. [[Direct collocation]] represents the trajectory with polynomial segments and enforces the dynamics at knot points; [[shooting-method|shooting methods]] integrate forward and optimize the controls. The result is a motion that respects physics and limits by construction.",
        "It is powerful and it is local. The solver finds a nearby good solution, not the global best, so initialization matters enormously — seed it badly and it converges to something useless or not at all. Contact makes it harder still, since [[contact-implicit]] formulations must decide when contact happens as part of the optimization, which is combinatorial. This is the machinery behind dynamic motions like jumps and throws that no sampling planner would find.",
      ],
      keyIdeas: [
        "Solve for states and controls jointly, with dynamics as constraints.",
        "Direct collocation and shooting are the two standard transcriptions.",
        "Local optimizer: the seed trajectory largely determines the answer.",
        "Contact-implicit optimization is combinatorial and much harder.",
      ],
      practice:
        "Seed a trajectory optimizer with a straight line and then with a rough plan; compare convergence.",
      sources: [ref.mitUnder, ref.mitUnderOcw, ref.cs287],
    },
  ],
};
