import type { Module } from "@/lib/types";
import { ref } from "./refs";

export const locomotion: Module = {
  key: "locomotion",
  title: "Locomotion",
  job: "Moving the whole machine",
  level: "advanced",
  prereqs: ["dynamics", "optimal-control", "hybrid-systems"],
  lessons: [
    {
      slug: "underactuation",
      title: "Underactuation",
      minutes: 18,
      summary:
        "Why walking robots are a fundamentally different control problem from arms.",
      body: [
        "A bolted-down arm is [[fully actuated]]: it has a motor for every degree of freedom, so with a good model you can command any acceleration you like. A walking robot cannot. It has no motor between its feet and the ground, so it cannot accelerate its centre of mass arbitrarily — it can only push where it happens to be touching, and only in directions friction allows.",
        "This is not a hardware limitation to be engineered away; it is the defining constraint of legged systems, and it is what makes them interesting. You cannot cancel the dynamics and track a trajectory, so you must work with the natural motion instead: exploit passive swing, plan where to place the next foot rather than what force to apply now, and accept that recovery from a disturbance may require several steps.",
      ],
      keyIdeas: [
        "Fully actuated: a motor per DOF, any acceleration achievable. Arms qualify.",
        "[[Underactuated]]: fewer actuators than DOF. Legged and flying robots always are.",
        "You cannot simply cancel dynamics; you must exploit them.",
        "Footstep placement, not instantaneous force, is the real control input.",
      ],
      practice:
        "Stand on one foot and push yourself sideways. Notice you must step, not just push.",
      sources: [ref.mitUnder, ref.mitUnderOcw],
    },
    {
      slug: "simple-models",
      title: "Simple models: pendulums and templates",
      minutes: 16,
      summary:
        "Why a thirty-degree-of-freedom humanoid is controlled as a point mass on a stick.",
      body: [
        "Full humanoid dynamics are far too complex to plan with directly at control rates. The field's answer is reduced-order templates: the [[linear inverted pendulum]] treats the robot as a point mass over a pivot foot, and the [[slip-model|spring-loaded inverted pendulum]] adds a compliant leg to capture running and hopping. These models are wrong in detail and right about the thing that matters — how the centre of mass moves and what a foot placement does to it.",
        "The layered structure that results is standard practice. A template model plans the centre-of-mass trajectory and footstep locations at low dimension, then a whole-body controller solves for joint torques that realize that plan on the real machine while respecting contact and limits. Understanding which layer a bug lives in is most of debugging a legged system.",
      ],
      keyIdeas: [
        "Linear inverted pendulum: point mass over a pivot, the basis of walking control.",
        "SLIP adds leg compliance and captures running and hopping.",
        "Plan with the template, execute with a whole-body controller.",
        "The template is deliberately wrong; know which errors it discards.",
      ],
      practice:
        "Watch someone walk and track only their centre of mass. That is the model.",
      sources: [ref.mitUnder, ref.mitSimpleLegs],
    },
    {
      slug: "balance-and-footsteps",
      title: "Balance: ZMP, support polygons, and capture points",
      minutes: 18,
      summary:
        "What “balanced” actually means, and where the next foot has to go.",
      body: [
        "Static balance is easy to state: keep the ground projection of the centre of mass inside the [[support polygon]] formed by the feet. Walking is not static, so the useful generalization is the [[zmp|zero-moment point]] — the point on the ground where the net ground reaction produces no horizontal moment. Keep the ZMP strictly inside the support polygon and the robot does not tip. The ZMP can never leave the polygon; when the motion demands it would, it sits on the edge and the robot starts to rotate about that edge.",
        "For recovery, the [[capture point]] is the more actionable idea: given the current centre-of-mass position and velocity, it is where you must place a foot to come to a stop. It converts a stability question into a target location, which is directly what a footstep planner needs. Push a standing robot and the capture point tells you not just that it must step, but where and how urgently.",
      ],
      keyIdeas: [
        "Static balance: CoM projection inside the support polygon.",
        "ZMP inside the support polygon means no tipping moment.",
        "Capture point: where to step to stop, given current CoM state.",
        "Larger disturbances need multiple steps; one capture point is not always enough.",
      ],
      practice:
        "Have someone nudge you and observe where your recovery foot lands relative to your motion.",
      figure: "support-polygon",
      sources: [ref.mitUnder, ref.mitHumanoids],
    },
    {
      slug: "whole-body-control",
      title: "Whole-body control and legged MPC",
      minutes: 20,
      summary:
        "Turning a centre-of-mass plan into torques for every joint, many times a second.",
      body: [
        "A whole-body controller takes the desired centre-of-mass motion, contact forces, and task objectives and solves for joint torques that achieve as much of it as physics allows. It is usually posed as a [[quadratic program]] solved every control cycle, with the [[equations of motion]], [[friction-cone|friction cones]], torque limits, and contact constraints all entering as constraints, and competing objectives resolved by weights or a strict priority ordering.",
        "[[mpc|Model predictive control]] sits above it, re-planning contact schedule and centre-of-mass trajectory over a horizon of roughly a second. This MPC-over-whole-body-QP stack is the standard model-based design for quadrupeds and humanoids, with learned policies now a common alternative, and it is the reason optimal control and dynamics were worth learning properly: this is where every one of those pieces shows up at once, under a hard real-time deadline.",
      ],
      keyIdeas: [
        "[[Whole-body control]] is a QP solved each cycle for joint torques.",
        "Dynamics, friction cones, and torque limits are constraints, not afterthoughts.",
        "Task priorities resolve competing objectives — balance usually outranks the task.",
        "MPC re-plans contacts and CoM above the QP, typically over about a second.",
      ],
      practice:
        "List the objectives a humanoid QP must trade off while carrying a tray, in priority order.",
      sources: [ref.mitHumanoids, ref.cs287, ref.isaac],
    },
  ],
};
