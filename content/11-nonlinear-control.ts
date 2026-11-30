import type { Module } from "@/lib/types";
import { ref } from "./refs";

export const nonlinearControl: Module = {
  key: "nonlinear-control",
  title: "Nonlinear control",
  job: "Proving it will not fall over",
  level: "advanced",
  prereqs: ["dynamics", "optimal-control"],
  lessons: [
    {
      slug: "lyapunov-stability",
      title: "Lyapunov stability",
      minutes: 24,
      summary:
        "How to prove a nonlinear system converges without ever solving its equations.",
      body: [
        "For a linear system stability is an eigenvalue check. For a nonlinear one there is no such shortcut, and you cannot in general solve the equations to see what happens. Lyapunov's insight is that you do not have to: find a scalar function of the state that is positive everywhere except at the equilibrium, and show that it strictly decreases along every trajectory. If such a function exists the system must converge, because the value has nowhere else to go.",
        "The function is usually energy or something like it, which is why this fits robotics so naturally — a mechanical system's total energy is an obvious first candidate, and showing your controller makes it decrease is often exactly the proof. The difficulty is that no procedure constructs [[lyapunov-function|Lyapunov functions]] in general; finding one is a creative act, and failing to find one proves nothing about the system. [[Sum-of-squares]] methods can search for polynomial candidates automatically, which is what makes this practical for real robots rather than only for textbook examples.",
      ],
      keyIdeas: [
        "Positive-definite function that strictly decreases along trajectories implies convergence.",
        "No need to solve the differential equation — that is the whole point.",
        "Energy is the natural first candidate for mechanical systems.",
        "Failing to find a Lyapunov function proves nothing. Absence is not instability.",
      ],
      practice:
        "Write total energy for a damped pendulum and show it never increases. Where does it stop decreasing, and why does the pendulum still settle?",
      sources: [ref.mitLyapunov, ref.mitUnder, ref.mitUnderOcw],
    },
    {
      slug: "regions-of-attraction",
      title: "Regions of attraction",
      minutes: 18,
      summary:
        "Stability is local. Knowing how local is the difference between safe and lucky.",
      body: [
        "A controller proven stable is proven stable somewhere, and for nonlinear systems that somewhere is rarely everywhere. The [[region of attraction]] is the set of initial states from which trajectories actually reach the equilibrium; start outside it and the same controller may drive the system away. A balancing robot has a region of attraction — lean past its edge and no amount of correct control recovers you.",
        "Estimating that region turns an abstract guarantee into an operational one. The standard approach takes a [[Lyapunov function]] and finds the largest sublevel set on which the decrease condition still holds, which yields a conservative inner estimate — the true region is at least this large. Conservatism is acceptable here in a way it rarely is elsewhere: an underestimate keeps you inside verified territory, and knowing the boundary is what lets a supervisor decide when to abandon the task and trigger a recovery.",
      ],
      keyIdeas: [
        "Nonlinear stability is local; the region of attraction says how local.",
        "Sublevel sets of a Lyapunov function give conservative inner estimates.",
        "Conservative is the right direction of error for a safety guarantee.",
        "The boundary is actionable: it tells a supervisor when to give up and recover.",
      ],
      practice:
        "For a balancing robot, estimate the lean angle beyond which recovery is impossible.",
      sources: [ref.mitLyapunov, ref.mitUnder, ref.formalSurvey],
    },
    {
      slug: "feedback-linearization",
      title: "Feedback linearization and passivity",
      minutes: 20,
      summary:
        "Two structural ideas: cancel the nonlinearity, or exploit the physics instead.",
      body: [
        "[[Feedback linearization]] uses the model to cancel a system's nonlinear terms, leaving something linear that ordinary tools handle. [[Computed-torque]] control from the dynamics part is exactly this. It is elegant and it is brittle in a specific way: cancellation is only as exact as the model, so parameter error leaves residual nonlinearity, and it fails outright on [[underactuated]] systems where you simply lack the actuators to cancel everything.",
        "[[Passivity]] takes the opposite stance — do not fight the physics, use it. A passive system cannot generate energy, only store and dissipate it, and mechanical robots are passive by construction. If your controller is also passive, the closed loop is passive and therefore stable, and remarkably this holds regardless of model accuracy. That robustness is why passivity-based control dominates contact and teleoperation, where the environment is unknown by definition and any guarantee that survives model error is worth more than a sharper one that does not.",
      ],
      keyIdeas: [
        "Feedback [[linearization]] cancels nonlinearity using the model; computed torque is a case.",
        "Cancellation degrades with model error and fails on underactuated systems.",
        "Passive systems cannot create energy; a passive controller keeps the loop stable.",
        "Passivity guarantees survive model error, which is why contact tasks rely on them.",
      ],
      practice:
        "Explain why an impedance controller stays stable against an unknown environment.",
      sources: [ref.mitUnder, ref.mitForce, ref.cs223a],
    },
    {
      slug: "robust-and-adaptive",
      title: "Robust and adaptive control",
      minutes: 20,
      summary:
        "Two answers to not knowing your model: assume the worst, or learn it online.",
      body: [
        "Robust control assumes the true system lies somewhere in a bounded set around your model and designs one fixed controller that works for every member of that set. The guarantee is strong and the price is conservatism — you get performance appropriate to the worst plausible plant, not the actual one. [[Sliding-mode]] control is the aggressive version, forcing the state onto a surface and holding it there with a discontinuous term that rejects any disturbance acting through the control channel up to the bound it was designed for, at the cost of chattering that is hard on real actuators.",
        "[[Adaptive control]] instead estimates the uncertain parameters while running and updates the controller as they converge. It can outperform robust design because it eventually knows the true plant, and its hazard is that adaptation is itself a feedback loop that can go unstable — parameters drift under insufficient excitation, and unmodelled dynamics can be absorbed into the wrong parameter. The two approaches are complementary: robust for what you cannot measure, adaptive for what you can identify.",
      ],
      keyIdeas: [
        "Robust: one controller for a bounded family of plants, priced in conservatism.",
        "Sliding mode rejects bounded disturbances but chatters on real hardware.",
        "Adaptive estimates parameters online and can beat robust design eventually.",
        "Adaptation needs [[persistent excitation]], or parameters drift to nonsense.",
      ],
      practice:
        "Name one parameter on your robot you would adapt online and one you would bound instead.",
      sources: [ref.mitUnder, ref.mitSysid, ref.cs287],
    },
    {
      slug: "control-barrier-functions",
      title: "Control barrier functions",
      minutes: 18,
      summary:
        "Enforcing a safety constraint as a hard filter on whatever the controller asks for.",
      body: [
        "[[lyapunov-function|Lyapunov functions]] certify that you reach a goal. Barrier functions certify that you never leave a safe set, which is a different and often more urgent guarantee. A [[control barrier function]] encodes the safe region and yields a condition on the control input that keeps the state inside it — and because that condition is affine in the input, it can be enforced by a small [[quadratic program]] solved every cycle.",
        "The structural consequence is a [[safety filter]]. Any controller you like — hand-tuned, [[MPC]], or a learned policy whose behaviour you cannot verify — proposes an action, and the QP returns the closest action satisfying the barrier condition. The safety property then belongs to the filter rather than the policy, which is precisely the architecture the deployment and formal-methods parts argue for. The guarantee is only as good as the model and the constraint you wrote, so a barrier function is a claim about the world that deserves the same scrutiny as any other model.",
      ],
      keyIdeas: [
        "Barrier functions certify staying inside a safe set, not reaching a goal.",
        "The safety condition is affine in the input, so a per-cycle QP enforces it.",
        "Acts as a filter: minimally modify any controller's proposed action.",
        "Guarantees inherit your model's accuracy and your constraint's correctness.",
      ],
      practice:
        "Write the safe set for a robot that must stay 30 cm from a wall, and its barrier condition.",
      sources: [ref.formalSurvey, ref.mitUnder, ref.hriCourse],
    },
  ],
};
