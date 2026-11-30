import type { Module } from "@/lib/types";
import { ref } from "./refs";

export const kinematics: Module = {
  key: "kinematics",
  title: "Kinematics",
  job: "How an arm reaches",
  level: "foundations",
  prereqs: ["frames", "math"],
  lessons: [
    {
      slug: "degrees-of-freedom",
      title: "Joints and degrees of freedom",
      minutes: 10,
      summary:
        "What a machine can and cannot do, counted before you write any code.",
      body: [
        "An object floating in space can move in six independent ways: three to place it and three to turn it. That is six [[degrees of freedom]]. Every ordinary joint you add gives back one of them. So a robot arm with six joints can reach any position at any angle inside its reach. Add a seventh and something useful happens. There are now many different joint settings that put the hand in the same place, and you can use that spare freedom to dodge an obstacle or stay away from a joint's limit.",
        "Fewer than six is a choice, not a fault. A SCARA arm has four joints and beats a six-joint arm at fast flat pick-and-place, because it is simpler and stiffer. Count what your task actually needs before deciding the robot is wrong for it.",
      ],
      keyIdeas: [
        "A free object in space has six ways to move. Each ordinary joint gives back one.",
        "Six well-placed joints reach any pose within reach. Seven or more leave spare freedom.",
        "Under six is a real design choice, often faster, stiffer and cheaper.",
        "Counting joints is not the whole story. Limits and shape also block reach.",
      ],
      practice: "Count the ways your hand can move, then a door hinge.",
      sources: [ref.cs223a, ref.modernRobotics],
    },
    {
      slug: "forward-kinematics",
      title: "Forward kinematics",
      minutes: 16,
      summary:
        "You know the joint angles. Where is the hand? This is the easy direction.",
      body: [
        "Walk from the base to the hand. Each joint contributes two things: a fixed part describing how that piece of metal was built, and a changing part describing how far the joint has turned. Multiply them all together in order and you have the hand's position and angle. It always works, it is fast, and there is exactly one answer.",
        "You will meet [[Denavit-Hartenberg]] parameters, usually shortened to DH. They are an old way of packing each joint into four numbers instead of six, and every textbook uses them. In real work most people read the robot's shape out of a [[URDF]] file instead, because DH is fiddly and two different versions of it are in circulation that do not match. Learn enough DH to read a paper. Use the URDF to build things.",
      ],
      keyIdeas: [
        "Multiply one transform per joint, base to hand. Always works, one answer.",
        "Each joint has a fixed built-in part and a changing joint part.",
        "DH packs a joint into four numbers. Two versions exist, so say which.",
        "Check your answer against the real robot before building on it.",
      ],
      practice:
        "Work out where the hand of a two-joint flat arm sits at 30° and 45°.",
      figure: "two-link",
      worked: {
        title: "Forward kinematics of a two-link planar arm",
        goal: String.raw`Find the hand position $(x, y)$ from the joint angles $\theta_1$ and $\theta_2$.`,
        steps: [
          { note: String.raw`Walk out link by link. The first joint sits at the origin, so the elbow is one link length away at angle $\theta_1$ from the x-axis.` },
          { math: String.raw`\begin{aligned} x_1 &= L_1 \cos\theta_1 \\ y_1 &= L_1 \sin\theta_1 \end{aligned}` },
          { note: String.raw`The second angle is measured from link one, not from the ground. So the second link points at $\theta_1 + \theta_2$ in world terms. This is the step people get wrong.` },
          { math: String.raw`\begin{aligned} x &= x_1 + L_2 \cos(\theta_1 + \theta_2) \\ y &= y_1 + L_2 \sin(\theta_1 + \theta_2) \end{aligned}` },
          { note: "Substitute and you have the closed form." },
          { math: String.raw`\begin{aligned} x &= L_1 \cos\theta_1 + L_2 \cos(\theta_1 + \theta_2) \\ y &= L_1 \sin\theta_1 + L_2 \sin(\theta_1 + \theta_2) \end{aligned}` },
          { note: String.raw`Check it at $\theta = (0^\circ, 0^\circ)$: both cosines are 1 and both sines are 0, so the arm lies straight along x at its full length $L_1 + L_2$. That is the answer you would draw by hand.` },
        ],
        result: "Always solvable, always one answer, and it costs two sines and two cosines.",
        symbols: [
          { tex: String.raw`\theta_1,\ \theta_2`, say: "theta one, theta two", means: String.raw`The two joint angles. $\theta_1$ is the shoulder, measured from the x-axis. $\theta_2$ is the elbow, measured from link one.` },
          { tex: String.raw`\theta`, say: "theta", means: String.raw`Both joint angles together, as the pair $(\theta_1, \theta_2)$.` },
          { tex: String.raw`L_1,\ L_2`, say: "L one, L two", means: "The lengths of link one and link two." },
          { tex: String.raw`x_1,\ y_1`, say: "x one, y one", means: "Where the elbow sits: how far across and how far up from the base." },
          { tex: String.raw`x,\ y`, say: "x, y", means: "Where the hand sits: how far across and how far up from the base." },
        ],
      },
      sources: [ref.cs223a, ref.cs223aVideo, ref.modernRobotics],
    },
    {
      slug: "the-jacobian",
      title: "The Jacobian",
      minutes: 18,
      summary:
        "The table that turns joint speeds into hand speed, and forces back again.",
      body: [
        "If you turn each joint at some speed, how fast and in what direction does the hand move? The [[Jacobian]] is the table of numbers that answers that. It is a local picture of the robot right where it stands now, and it changes every time the robot moves, so you recompute it constantly.",
        "It does more than speed. Flip it around and the same table tells you what joint torques you need to push with a given force at the hand. That is how force control and [[gravity compensation]] work. It also warns you. When the numbers in it get badly out of balance, you are near a pose where the arm loses a direction of motion. Most practical arm control is this one table, used in one direction or the other.",
      ],
      keyIdeas: [
        "Joint speeds in, hand speed and spin out.",
        "Flipped around: force at the hand in, joint torques out. Same table.",
        "It depends on the current pose, so recompute it every cycle.",
        "When it goes out of balance you are near a pose that loses a direction.",
      ],
      practice:
        "Write the small Jacobian for a two-joint flat arm and find where it breaks down.",
      worked: {
        title: "The Jacobian of the same two-link arm",
        goal: "Find the matrix mapping joint speeds to hand speed, and the poses where it fails.",
        steps: [
          { note: String.raw`Differentiate each output with respect to each joint angle. Write $s_1$ for $\sin\theta_1$ and $s_{12}$ for $\sin(\theta_1 + \theta_2)$, and likewise for cosine.` },
          { math: String.raw`\begin{aligned} \frac{\partial x}{\partial \theta_1} &= -L_1 s_1 - L_2 s_{12} \\ \frac{\partial x}{\partial \theta_2} &= -L_2 s_{12} \\ \frac{\partial y}{\partial \theta_1} &= L_1 c_1 + L_2 c_{12} \\ \frac{\partial y}{\partial \theta_2} &= L_2 c_{12} \end{aligned}` },
          { note: "Those four partial derivatives are the Jacobian." },
          { math: String.raw`J = \begin{bmatrix} -L_1 s_1 - L_2 s_{12} & -L_2 s_{12} \\ L_1 c_1 + L_2 c_{12} & L_2 c_{12} \end{bmatrix}` },
          { note: "The arm loses a direction wherever this matrix is not invertible, so take the determinant. Most terms cancel through the angle-difference identity." },
          { math: String.raw`\begin{aligned} \det J &= L_1 L_2 \, (s_{12} c_1 - c_{12} s_1) \\ &= L_1 L_2 \sin(\theta_1 + \theta_2 - \theta_1) \\ &= L_1 L_2 \sin\theta_2 \end{aligned}` },
          { note: String.raw`The determinant depends only on $\theta_2$. It vanishes when $\sin\theta_2 = 0$, meaning $\theta_2 = 0^\circ$ or $180^\circ$: elbow straight out, or folded fully back.` },
        ],
        result: String.raw`$\det J = L_1 L_2 \sin\theta_2$ — the arm is singular exactly when the elbow is straight or fully folded, whatever the shoulder is doing.`,
        symbols: [
          { tex: String.raw`\theta_1,\ \theta_2`, say: "theta one, theta two", means: "The shoulder angle and the elbow angle." },
          { tex: String.raw`L_1,\ L_2`, say: "L one, L two", means: "The lengths of link one and link two." },
          { tex: String.raw`x,\ y`, say: "x, y", means: "Where the hand sits: how far across and how far up from the base." },
          { tex: String.raw`s_1,\ c_1`, say: "s one, c one", means: String.raw`Shorthand for $\sin\theta_1$ and $\cos\theta_1$.` },
          { tex: String.raw`s_{12},\ c_{12}`, say: "s one-two, c one-two", means: String.raw`Shorthand for $\sin(\theta_1 + \theta_2)$ and $\cos(\theta_1 + \theta_2)$.` },
          { tex: "J", say: "J", means: "The Jacobian: the grid of these four rates. Joint speeds go in, hand speed comes out." },
        ],
      },
      sources: [ref.cs223a, ref.modernRobotics],
    },
    {
      slug: "inverse-kinematics",
      title: "Inverse kinematics",
      minutes: 22,
      summary:
        "You know where the hand should go. What joint angles get it there? The hard direction.",
      body: [
        "This question can have no answer, one answer, several, or endless answers. A typical six-joint arm usually has up to eight ways to reach the same spot: elbow up or down, wrist flipped or not. Picking one matters more than it sounds. If your robot switches from one to another halfway through a move, it will suddenly swing a long way at speed, and nobody asked it to.",
        "When there is no neat formula, you guess and improve. Start from where the arm is now, use the [[Jacobian]] to take a small step toward the target, then repeat. Near awkward poses the step size can explode, so a method called [[damped least squares]] deliberately takes smaller, safer steps there. This is what most software does, and the answer depends on your starting guess. Start from the robot's current pose and that is a feature. Start somewhere random and it is a hazard.",
      ],
      keyIdeas: [
        "Several valid answers is normal. Pick one on purpose and stay with it.",
        "Switching answers mid-move causes a big, fast, unwanted motion.",
        "No formula? Step toward the target with the Jacobian and repeat.",
        "Always start the search from where the arm is right now.",
      ],
      practice:
        "Solve a two-joint flat arm by hand and find both the elbow-up and elbow-down answers.",
      figure: "ik-branches",
      worked: {
        title: "Inverse kinematics, and where the second answer comes from",
        goal: String.raw`Recover $\theta_1$ and $\theta_2$ from a target $(x, y)$, and see why there are two.`,
        steps: [
          { note: String.raw`Square both forward-kinematics equations and add them. Every term in $\theta_1$ collapses because $\sin^2 + \cos^2 = 1$.` },
          { math: String.raw`x^2 + y^2 = L_1^2 + L_2^2 + 2 L_1 L_2 \cos\theta_2` },
          { note: "That leaves one equation in one unknown. Solve for the elbow angle." },
          { math: String.raw`\cos\theta_2 = \frac{x^2 + y^2 - L_1^2 - L_2^2}{2 L_1 L_2}` },
          { note: String.raw`Here is the branch. Taking arccos gives a value in $[0, \pi]$, but $-\theta_2$ has exactly the same cosine, so both are valid solutions.` },
          { math: String.raw`\theta_2 = \pm \arccos\!\left( \frac{x^2 + y^2 - L_1^2 - L_2^2}{2 L_1 L_2} \right)` },
          { note: "Positive is elbow-down, negative is elbow-up. Pick one, then solve the shoulder from the geometry of the triangle." },
          { math: String.raw`\begin{aligned} \theta_1 = {} & \operatorname{atan2}(y,\ x) \\ & - \operatorname{atan2}(L_2 \sin\theta_2,\ L_1 + L_2 \cos\theta_2) \end{aligned}` },
          { note: String.raw`If the argument to arccos falls outside $[-1, 1]$, the target is simply out of reach and there is no solution at all. Check that before calling arccos rather than after.` },
        ],
        result: String.raw`Two solutions from one $\pm$ sign. Choose a branch deliberately and stay on it, or the elbow will swap sides mid-trajectory.`,
        symbols: [
          { tex: String.raw`\theta_1,\ \theta_2`, say: "theta one, theta two", means: "The shoulder angle and the elbow angle: the answers you are solving for." },
          { tex: String.raw`L_1,\ L_2`, say: "L one, L two", means: "The lengths of link one and link two." },
          { tex: String.raw`x,\ y`, say: "x, y", means: "The target: where you want the hand, across and up from the base." },
        ],
      },
      sources: [ref.cs223a, ref.modernRobotics, ref.cs287],
    },
    {
      slug: "singularities",
      title: "Singularities and reach limits",
      minutes: 14,
      summary:
        "Poses where the robot cannot move some direction, whatever you do.",
      body: [
        "A [[singularity]] is a pose where the arm has lost a direction. No combination of joint speeds will move the hand that way. The easy one to picture is a fully straight arm. It cannot reach any further out, and if you ask it to keep going, the joint speeds needed shoot toward infinity. That is not just awkward maths. It is a real safety problem on a real machine.",
        "These are not rare corner cases. On most six-joint arms there is a wrist singularity sitting right in the middle of the useful working area, where two wrist axes line up. Drive a straight line through it and the wrist flips violently. So watch for them while running, slow the solver down as you get close, and plan paths that go around rather than through.",
      ],
      keyIdeas: [
        "A singularity is a pose where some hand direction becomes unreachable.",
        "Joint speeds shoot up as you approach. This is a real hazard.",
        "Common kinds: arm stretched out, wrist axes lined up, wrist centre over the base axis.",
        "Watch for them live, then slow down or route around.",
      ],
      practice:
        "Find the poses where a two-joint arm breaks down and say what motion is lost.",
      figure: "singularity",
      sources: [ref.cs223a, ref.modernRobotics],
    },
  ],
};
