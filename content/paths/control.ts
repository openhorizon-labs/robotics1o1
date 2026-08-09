import type { Pathway } from "@/lib/types";
import { ref } from "../refs";

export const controlEngineering: Pathway = {
  slug: "control",
  title: "Control, properly",
  job: "From PID to controllers you can prove things about",
  blurb:
    "Control is the discipline that keeps robots upright while everything else on this site gets its turn to fail. This route runs from the loop every robot ships with to the modern synthesis — optimal control, nonlinear analysis, and safety filters that hold no matter what the learned policy upstream decides to try. It is the most mathematical pathway here, and the one that compounds longest.",
  stages: [
    {
      title: "The loop everyone ships",
      goal: "Tune PID with understanding rather than folklore.",
      steps: [
        {
          id: "ode",
          title: "Differential equations and simulation",
          detail:
            "Control is applied differential equations. This lesson also builds the simulation habit every later stage leans on.",
          kind: "learn",
          lessons: ["differential-equations"],
        },
        {
          id: "pid",
          title: "PID and its failure modes",
          detail:
            "Windup, setpoint kick, and derivative noise — the three ways the workhorse loop bites, and the standard fixes.",
          kind: "learn",
          lessons: ["pid-position-control"],
        },
      ],
    },
    {
      title: "Model-based control",
      goal: "Use the dynamics model to cancel what you know and control what remains.",
      steps: [
        {
          id: "dynamics",
          title: "Dynamics and computed torque",
          detail:
            "Inverse dynamics turns the equations of motion into a feedforward signal, and the feedback loop shrinks to handling the error.",
          kind: "learn",
          lessons: ["equations-of-motion", "inverse-dynamics"],
        },
        {
          id: "impedance",
          title: "Impedance control",
          detail:
            "Position and force on one dial. The controller that makes contact a design parameter instead of an accident.",
          kind: "learn",
          lessons: ["impedance-control"],
        },
      ],
    },
    {
      title: "Optimal control",
      goal: "State cost, get controller — the framework that unified the field.",
      steps: [
        {
          id: "dp-lqr",
          title: "Dynamic programming and LQR",
          detail:
            "The value function, then the one optimal-control problem with a closed-form answer. LQR is the hammer every lab reaches for first.",
          kind: "learn",
          lessons: ["dynamic-programming", "lqr"],
        },
        {
          id: "mpc",
          title: "Model predictive control",
          detail:
            "Optimise a short horizon, execute one step, repeat. Constraints become part of the controller, which is why industry runs on it.",
          kind: "learn",
          lessons: ["mpc"],
        },
        {
          id: "trajopt",
          title: "Trajectory optimization",
          detail:
            "The offline sibling: whole motions as decision variables, for gaits, jumps, and anything too aggressive to plan greedily.",
          kind: "learn",
          lessons: ["trajectory-optimization"],
        },
        {
          id: "cartpole",
          title: "Swing up a cartpole, three ways",
          detail:
            "Energy shaping to swing up, LQR to catch, then trajectory optimization end to end. One system, three controllers — the exercise that makes the trade-offs physical.",
          kind: "build",
          sources: [ref.mitUnder, ref.mujoco],
        },
      ],
    },
    {
      title: "Nonlinear analysis",
      goal: "Say where a controller works, not just that it seemed fine in the demo.",
      steps: [
        {
          id: "lyapunov",
          title: "Lyapunov stability and regions of attraction",
          detail:
            "The energy argument that certifies stability without solving the dynamics, and the honest map of where the guarantee holds.",
          kind: "learn",
          lessons: ["lyapunov-stability", "regions-of-attraction"],
        },
        {
          id: "structure",
          title: "Feedback linearization, robustness, adaptation",
          detail:
            "Cancel nonlinearity where the model is good; adapt or armour where it is not. The design space between PID and learning.",
          kind: "learn",
          lessons: ["feedback-linearization", "robust-and-adaptive"],
        },
      ],
    },
    {
      title: "Control as the safety layer",
      goal: "Filter any policy — learned or planned — so the system stays inside the safe set.",
      steps: [
        {
          id: "cbf",
          title: "Control barrier functions",
          detail:
            "A QP between the policy and the motors that vetoes unsafe commands. This is how the field lets neural networks near hardware.",
          kind: "learn",
          lessons: ["control-barrier-functions"],
        },
        {
          id: "assurance",
          title: "Reachability and runtime assurance",
          detail:
            "Compute the states you can still recover from; switch to the safety controller at the boundary. The architecture behind trustworthy autonomy.",
          kind: "learn",
          lessons: ["reachability", "runtime-assurance"],
        },
      ],
    },
  ],
};
