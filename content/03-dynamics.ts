import type { Module } from "@/lib/types";
import { ref } from "./refs";

export const dynamics: Module = {
  key: "dynamics",
  title: "Dynamics",
  job: "What it takes to move",
  level: "foundations",
  prereqs: ["frames", "kinematics"],
  lessons: [
    {
      slug: "equations-of-motion",
      title: "The equations of motion",
      minutes: 20,
      summary:
        "One equation that the rest of robot control is built on top of.",
      body: [
        "Kinematics tells you where the robot is. Dynamics tells you what force it takes to get there. For any rigid robot the whole story fits in one line, the [[equations of motion]]: M(q)q̈ + C(q,q̇)q̇ + g(q) = τ. Read it left to right. M is the [[mass matrix]], describing how hard the robot is to accelerate. The C term collects [[coriolis|Coriolis]] and [[centrifugal]] effects, which exist only while the robot is already moving. The g term is gravity, which pulls whether you move or not. And τ is the torque your motors supply.",
        "Every term earns its place. Ignore g and the arm sags. Ignore C and fast motions track badly in a way a position loop will fight forever without fixing. And M is not a constant: an outstretched arm is far harder to swing than a folded one, exactly like holding a weight at arm's length versus against your chest. Independent per-joint [[PID]] quietly assumes M is fixed and diagonal, which is why it works acceptably at low speed and degrades precisely when the task becomes demanding.",
      ],
      keyIdeas: [
        "M(q)q̈ + C(q,q̇)q̇ + g(q) = τ describes any [[rigid body]] robot.",
        "The [[mass matrix]] changes with pose. A stretched arm is much harder to accelerate.",
        "[[coriolis|Coriolis]] terms appear only once moving, and grow with speed squared.",
        "Per-joint [[PID]] assumes inertia is constant and uncoupled. It is neither.",
      ],
      practice:
        "Hold a weight against your chest, then at arm's length. That difference is the [[mass matrix]] changing.",
      sources: [ref.cs223a, ref.mitUnder, ref.modernRobotics],
    },
    {
      slug: "lagrangian-formulation",
      title: "Deriving dynamics: Lagrange and Newton-Euler",
      minutes: 18,
      summary:
        "Two routes to the same equations, each useful for a different reason.",
      body: [
        "The [[lagrangian|Lagrangian]] route is energy-based. Write kinetic energy minus potential energy, then apply the [[euler-lagrange|Euler-Lagrange]] equation. It is systematic and gives you symbolic equations you can actually read, which makes it good for understanding, for small systems, and for seeing the structure of M and C.",
        "The recursive [[newton-euler|Newton-Euler]] route instead walks the robot twice: propagate velocities and accelerations outward from base to tip, then propagate forces back inward. It offers no symbolic insight, but its cost grows only linearly with joint count, which is why it is what actually runs inside your controller at a kilohertz. Learn Lagrange to see the structure. Use Newton-Euler to compute.",
      ],
      keyIdeas: [
        "[[lagrangian|Lagrange]] is energy-based, symbolic, and good for insight on small systems.",
        "Recursive [[newton-euler|Newton-Euler]] gives no insight but is fast enough for real control.",
        "Both produce identical equations. Checking one against the other catches errors.",
        "In practice you call a rigid-body dynamics library rather than deriving by hand.",
      ],
      practice:
        "Derive the [[equations of motion]] for a single pendulum both ways and confirm they match.",
      worked: {
        title: "Deriving the equation of motion for a pendulum",
        goal: "Get from energy to the equation of motion, the systematic way.",
        steps: [
          { note: String.raw`Take a point mass $m$ on a massless rod of length $L$, at angle $\theta$ from straight down. Its speed is $L\dot\theta$, so kinetic energy is the usual $\tfrac{1}{2} m v^2$.` },
          { math: String.raw`T = \tfrac{1}{2}\, m L^2 \dot\theta^2` },
          { note: "Height above the lowest point gives the potential energy." },
          { math: String.raw`V = m g L\,(1 - \cos\theta)` },
          { note: "The Lagrangian is kinetic minus potential." },
          { math: String.raw`\mathcal{L} = T - V = \tfrac{1}{2}\, m L^2 \dot\theta^2 - m g L\,(1 - \cos\theta)` },
          { note: "Apply the Euler-Lagrange equation, which is the standard crank you turn." },
          { math: String.raw`\frac{d}{dt}\!\left( \frac{\partial \mathcal{L}}{\partial \dot\theta} \right) - \frac{\partial \mathcal{L}}{\partial \theta} = \tau` },
          { note: "Take each piece in turn." },
          { math: String.raw`\begin{aligned} \frac{\partial \mathcal{L}}{\partial \dot\theta} &= m L^2 \dot\theta \\ \frac{d}{dt}\!\left( \frac{\partial \mathcal{L}}{\partial \dot\theta} \right) &= m L^2 \ddot\theta \\ \frac{\partial \mathcal{L}}{\partial \theta} &= -m g L \sin\theta \end{aligned}` },
          { note: "Substitute back." },
          { math: String.raw`m L^2 \ddot\theta + m g L \sin\theta = \tau` },
        ],
        result: String.raw`Compare against $M(q)\ddot q + C(q, \dot q)\dot q + g(q) = \tau$. Here $M = m L^2$, gravity is $m g L \sin\theta$, and there is no Coriolis term because a single joint has nothing to couple with.`,
        symbols: [
          { tex: "m", say: "m", means: "The mass of the swinging weight, in kilograms." },
          { tex: "L", say: "L", means: "The length of the rod." },
          { tex: String.raw`\theta`, say: "theta", means: "The swing angle, measured from straight down." },
          { tex: "v", say: "v", means: String.raw`The weight's speed. Here $v = L\dot\theta$.` },
          { tex: "T", say: "T", means: "Kinetic energy: the energy of motion." },
          { tex: "V", say: "V", means: "Potential energy: the energy of height." },
          { tex: "g", say: "g", means: "The pull of gravity, about 9.81 m/s² on Earth." },
          { tex: String.raw`\mathcal{L}`, say: "script L", means: String.raw`The Lagrangian, $T - V$: kinetic minus potential energy.` },
          { tex: String.raw`\tau`, say: "tau", means: "Torque: the twisting effort the motor applies at the pivot." },
          { tex: "q", say: "q", means: String.raw`A whole robot's joint angles as one list. For this pendulum it is just $\theta$.` },
          { tex: "M(q)", say: "M of q", means: String.raw`The mass matrix: how heavy the robot feels to its motors. It changes with the pose $q$.` },
          { tex: String.raw`C(q, \dot q)`, say: "C of q and q dot", means: "Coriolis and centrifugal effects: forces that appear because the joints are already moving." },
          { tex: "g(q)", say: "g of q", means: String.raw`The gravity term: torque needed just to hold the pose still. Not the same as $g$ above.` },
        ],
      },
      sources: [ref.cs223a, ref.mitUnder, ref.modernRobotics],
    },
    {
      slug: "inverse-dynamics",
      title: "Inverse dynamics and computed torque",
      minutes: 16,
      summary:
        "Using the model to cancel the robot's own physics before feedback ever sees it.",
      body: [
        "If you know M, C and g, you can ask the reverse question: given a desired acceleration, what torque produces it? That is [[inverse dynamics]], and feeding its answer forward is called [[computed torque]] control. The model cancels gravity, inertia coupling and Coriolis effects, leaving the feedback loop a nearly linear and nearly decoupled system to stabilise, which is exactly the system simple [[PID]] gains were designed for.",
        "The gain is real and so is the dependency. Computed torque is only as good as your model. Wrong link masses, an unmodelled payload, or unaccounted friction all leave residual error for feedback to absorb. In practice teams feed forward only the terms they trust. [[gravity compensation|Gravity compensation]] is almost always worth it and is the single highest-value term; full inertia feedforward is worth it once your model is genuinely good.",
      ],
      keyIdeas: [
        "[[inverse dynamics]]: given a wanted acceleration, solve for the torque that makes it.",
        "Feed the model forward, feed the error back. The loop then sees a simple plant.",
        "[[gravity compensation|Gravity compensation]] alone gives most of the benefit on most arms.",
        "Model error becomes tracking error. Run [[system identification]] before trusting it.",
      ],
      practice:
        "Turn off [[gravity compensation]] on a simulated arm and watch where steady-state error appears.",
      sources: [ref.cs223a, ref.mitUnder, ref.cs287],
    },
    {
      slug: "contact-and-friction",
      title: "Contact and friction",
      minutes: 18,
      summary:
        "Touching things breaks the smooth model everything else assumed.",
      body: [
        "Free-space dynamics are smooth and differentiable. Contact is neither. The instant a finger touches a surface the system gains a constraint, because a surface can push but never pull. [[coulomb friction|Coulomb friction]] adds a discontinuity right at zero velocity, and [[stiction]] makes it worse: it takes more force to start something sliding than to keep it sliding, which is why a heavy box lurches when it finally gives way. Rigid contact can also be genuinely undetermined. Put a four-legged table on the floor and there is no unique answer for the force in each leg.",
        "Simulators paper over this differently. Some use soft contact, treating surfaces as stiff springs that squash slightly. Others solve rigid contact as a [[complementarity]] problem, encoding that a surface either has a gap and no force, or contact and a force, but never both. Those choices are the single largest source of disagreement between simulators, and between simulation and reality. If your task involves contact, the contact model is not an implementation detail. It decides whether your results transfer at all.",
      ],
      keyIdeas: [
        "Contact makes dynamics non-smooth, and surfaces push but never pull.",
        "[[coulomb friction|Coulomb friction]] jumps at zero velocity, and [[stiction]] is worse.",
        "Rigid contact forces can be genuinely indeterminate, like a wobbling table.",
        "Soft versus rigid [[complementarity]] models are why two simulators disagree.",
      ],
      practice:
        "Push a heavy box until it slides and feel the force drop at breakaway. That is [[stiction]].",
      figure: "friction",
      sources: [ref.mitManip, ref.mitUnder, ref.mitForce],
    },
  ],
};
