import type { Module } from "@/lib/types";
import { ref } from "./refs";

export const mathBackground: Module = {
  key: "math",
  title: "Maths you need",
  job: "The tools everything else uses",
  level: "prerequisites",
  prereqs: [],
  lessons: [
    {
      slug: "linear-algebra",
      title: "Linear algebra",
      minutes: 22,
      summary:
        "Not the whole subject. Just the parts robots use every day.",
      body: [
        "Four ideas do most of the work. Rank and [[null space]] tell you what a matrix can and cannot reach. That is exactly what a robot [[singularity]] is: a pose where the arm has lost the ability to move some direction. [[Least squares]] finds the best answer when you have more measurements than unknowns, which is what calibration is. The [[SVD]] shows how a matrix stretches space, and its smallest number warns you when the robot is close to losing a direction. Eigenvalues tell you whether a system settles down or blows up, which is what stability means.",
        "Try to picture these, not just compute them. When a matrix inverse blows up in your code, ask which direction collapsed. When you see a [[pseudoinverse]], ask what it does to the directions the robot cannot control. Robots use linear algebra as a way to describe where control and information actually live. The geometry matters more than the arithmetic.",
      ],
      keyIdeas: [
        "Rank and null space say what a movement can reach. Losing rank is a singularity.",
        "Least squares fits an answer to more data than you strictly need.",
        "SVD shows stretching. A tiny smallest value means trouble is near.",
        "Eigenvalues decide whether a system settles or runs away.",
      ],
      practice:
        "Take a 2×3 matrix, find its null space, and say what robot motion that space stands for.",
      sources: [ref.strang, ref.boyd],
    },
    {
      slug: "probability-for-robotics",
      title: "Probability and statistics",
      minutes: 20,
      summary:
        "A robot never knows exactly where it is. This is how you write that down.",
      body: [
        "All robot state estimation is Bayes' rule used over and over. So the parts need to be automatic for you: your belief before the measurement, how likely the measurement was, and your belief after. Gaussians (bell curves) get special attention for one reason. If you stretch a bell curve with a straight-line function, you still get a bell curve. Multiply two together and you still get one. That is exactly why the [[Kalman filter]] has a neat formula.",
        "[[Covariance]] is the idea people use too little. It is not one number for uncertainty. It is a shape. It says which directions you know well and which you do not. Picture a robot in a corridor that knows how far along it is but not how far across. Its uncertainty is a long thin cigar, not a circle. Any decision that treats that as a single radius will be wrong in one direction.",
      ],
      keyIdeas: [
        "Bayes' rule used again and again is the whole of state estimation.",
        "Bell curves stay bell curves under straight-line maths. That gives neat filters.",
        "Covariance is a shape, not a number. It says which way you are unsure.",
        "You almost always assume things are independent when they are not. Know where.",
      ],
      practice:
        "Draw the uncertainty shape for a robot sure of its distance forward and unsure sideways.",
      sources: [ref.cs287, ref.strang],
    },
    {
      slug: "optimization",
      title: "Optimisation and convexity",
      minutes: 22,
      summary:
        "Why some problems get solved in milliseconds and others do not.",
      body: [
        "The most useful split in optimisation is convex versus not. A convex problem is bowl-shaped. It has one lowest point, solvers find it reliably, and you can safely run it inside a robot's control loop. That is why whole-body and task-space robot controllers are written as [[quadratic-program|quadratic programs]]. A non-convex problem is a landscape with many valleys. The solver finds whichever valley is nearest to where it started, so the answer depends on your starting guess. Planning motions through contact lives here.",
        "Constraints are the other half. [[lagrange-multiplier|Lagrange multipliers]] and the [[KKT conditions]] describe what the best answer looks like when a limit is pushing back on you. The nice part is that the multipliers mean something physical. In robotics they are often literally the contact forces. So you can read a solver's output as physics rather than as numbers you have to trust blindly.",
      ],
      keyIdeas: [
        "Convex means bowl-shaped: one answer, found reliably, safe in a control loop.",
        "Non-convex means many valleys, so your starting guess decides the answer.",
        "KKT conditions describe the best answer when limits are pushing back.",
        "Quadratic programs are the workhorse. Whole-body controllers are usually one.",
      ],
      practice:
        "Decide whether adding an obstacle to avoid keeps your problem bowl-shaped.",
      sources: [ref.boyd, ref.cs287],
    },
    {
      slug: "differential-equations",
      title: "Differential equations and simulation steps",
      minutes: 18,
      summary:
        "Motion is smooth and continuous. Computers can only take small jumps.",
      body: [
        "A robot moves smoothly through time. Your computer steps forward in small jumps. That gap causes a lot of strange simulation behaviour. The simplest method, called [[explicit Euler]], quietly adds energy to anything that swings, so a simulated pendulum slowly swings higher and higher for no physical reason. Better methods fix this but cost more. Stiff systems, which mix very fast and very slow motion, force explicit methods into tiny steps; implicit methods take larger steps safely, at more cost per step. A hard contact next to a slow arm is exactly that mix.",
        "Two habits help. First, check your step size and method before you debug odd simulation behaviour, because a physics bug and a stepping artefact look identical. Second, learn what linearisation means. It replaces curved motion with a straight-line approximation near one operating point. Almost every control tool you will meet works on that straight-line version, and all of it becomes less true the further you move from that point.",
      ],
      keyIdeas: [
        "Stepping through time in jumps adds error. The method decides how much.",
        "Explicit Euler adds fake energy. Swinging things gain amplitude.",
        "Contact makes robot motion stiff. Explicit methods then need very small steps.",
        "Linearising means using a straight-line stand-in near one operating point.",
      ],
      practice:
        "Simulate a pendulum with big Euler steps and watch it gain energy from nothing.",
      sources: [ref.mitUnder, ref.strang],
    },
    {
      slug: "lie-groups",
      title: "Rotations done properly",
      minutes: 24,
      summary:
        "Why you cannot add two rotations, and what to do instead.",
      body: [
        "Later you will learn rotations as matrices, [[Euler angles]], and [[quaternion|quaternions]]. That is enough to work out where a robot arm's hand is. It stops being enough as soon as you want to fit or filter an orientation, because rotations do not behave like ordinary numbers. You cannot add two rotations. You cannot average them the way you average numbers. Do either and you get something that is no longer a valid rotation at all.",
        "The proper structure is called a [[Lie group]]. Think of all valid rotations as points on a curved surface. You cannot move in a straight line on a curved surface. But there is a matching flat space, and that flat space is just angular velocity: how fast you are spinning about each axis. Two tools move between them. The [[exponential map]] takes a spin and gives you the rotation it produces. The logarithm goes back. So you do your maths in the flat space where adding works, then map onto the curved surface where the answer stays valid. Every serious robotics library does exactly this.",
      ],
      keyIdeas: [
        "Rotations sit on a curved surface. Adding and averaging do not work on them.",
        "There is a matching flat space, and it is just angular velocity.",
        "Exponential map goes flat to curved. Logarithm comes back.",
        "Do the maths flat, then map back. That keeps every rotation valid.",
      ],
      practice:
        "Average two rotation matrices number by number and check the result is not a rotation.",
      sources: [ref.modernRobotics, ref.mitManip, ref.strang],
    },
    {
      slug: "deep-learning-basics",
      title: "Deep learning basics",
      minutes: 22,
      summary:
        "The least you need so the physical AI sections make sense.",
      body: [
        "Three things matter for the later sections. [[Backpropagation]] is just the chain rule from calculus, done efficiently. Its practical meaning is that anything you can differentiate can be trained end to end, which is why differentiable simulators are interesting. Then there are two model shapes you will meet: convolutional networks for images, and [[transformer|transformers]], which use attention to decide which parts of the input matter. Transformers matter most here because robot AI models are built on them.",
        "The third point is the least exciting and the most important. A model works well on inputs that look like its training data, and gets worse outside it. It does not warn you. There is no error message. In a chatbot that gives you a wrong sentence. On a robot it gives you a wrong force on a heavy machine that is already moving. That is why every later section keeps returning to this, and why the safety system must sit outside the neural network rather than inside it.",
      ],
      keyIdeas: [
        "Backpropagation is the chain rule. Anything differentiable can be trained.",
        "Convolutions handle images. Transformers use attention and drive robot AI.",
        "Models work on data that looks like training data, and fail quietly outside it.",
        "Quiet failure is dangerous when the output is a force on a moving machine.",
      ],
      practice:
        "Take a trained model and write down what real inputs fall outside its training data.",
      sources: [ref.deepLearningBook, ref.cs285],
    },
  ],
};
