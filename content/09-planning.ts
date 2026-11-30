import type { Module } from "@/lib/types";
import { ref } from "./refs";

export const planning: Module = {
  key: "planning",
  title: "Planning",
  job: "Choosing a path",
  level: "core",
  prereqs: ["kinematics", "math"],
  lessons: [
    {
      slug: "graph-search",
      title: "Graph search: Dijkstra and A*",
      minutes: 14,
      summary:
        "The discrete case, which is where planning intuition should start.",
      body: [
        "Before [[configuration-space|configuration spaces]] and samplers, get the discrete case solid. Dijkstra expands the cheapest-so-far node until it reaches the goal, and is guaranteed to find the shortest path. A* adds a heuristic estimate of remaining cost, which focuses the search toward the goal and can cut the explored set enormously without giving up optimality — provided the heuristic never overestimates.",
        "That admissibility condition is the whole contract. Straight-line distance stays admissible even with obstacles or a robot that cannot turn in place, because those only make the true path longer; it just becomes less informative. A heuristic turns inadmissible when it can overestimate, for example Manhattan distance for a robot that may move diagonally. Inflate a heuristic beyond admissible and you get faster searches and paths that are no longer optimal — often a fine trade, but make it knowingly.",
      ],
      keyIdeas: [
        "Dijkstra: uniform expansion, optimal, no heuristic needed.",
        "A*: Dijkstra plus a heuristic; optimal when the heuristic never overestimates.",
        "A better heuristic means a smaller explored set, not a different answer.",
        "Weighted A* trades optimality for speed. Know when you have made that trade.",
      ],
      practice:
        "Run A* on a grid with an inflated heuristic and compare path cost against Dijkstra.",
      sources: [ref.cs287, ref.cs287Video],
    },
    {
      slug: "configuration-space",
      title: "Configuration space",
      minutes: 14,
      summary:
        "The change of coordinates that turns a moving robot into a moving point.",
      body: [
        "Planning in the workspace means reasoning about a complicated body sweeping through obstacles. Planning in [[configuration space]] — one axis per joint — turns the whole robot into a single point, and every obstacle into a region of joint space the point may not enter. The problem becomes: find a path for a point through a space with holes.",
        "The catch is that C-space is high-dimensional and the obstacle regions have no closed form; you can only test membership by running a collision check. That is why nearly all practical planners sample rather than construct. It also explains why planning cost grows so fast with [[degrees of freedom]], and why reducing the effective dimension is the strongest optimization available.",
      ],
      keyIdeas: [
        "One dimension per joint. The robot becomes a point.",
        "[[c-obstacle|C-obstacles]] are implicit — testable, not describable.",
        "[[revolute-joint|Revolute joints]] make the space wrap. Respect the topology.",
        "Cost grows sharply with dimension. Fewer moving joints, faster planning.",
      ],
      practice: "Draw the C-space of a two-link arm with one circular obstacle.",
      figure: "cspace",
      sources: [ref.mitPlanning, ref.cs287],
    },
    {
      slug: "sampling-planners",
      title: "Sampling-based planners",
      minutes: 20,
      summary:
        "[[RRT]], [[PRM]], and why randomness beats enumeration in high dimensions.",
      body: [
        "You cannot grid a seven-dimensional space. Sampling-based planners instead draw random configurations, keep the collision-free ones, and connect them. RRT grows a tree from the start, biased toward unexplored regions and occasionally toward the goal, which is fast for a single query. PRM builds a reusable roadmap over the whole space, which pays off when you plan many times in a static environment.",
        "Both are [[probabilistically complete]]: given enough time they find a path if one exists, but they can never tell you that none does. The raw paths are also jagged, so a shortcutting or smoothing pass afterwards is not optional. RRT* and its relatives converge toward optimal paths given more time, trading planning time for path quality.",
      ],
      keyIdeas: [
        "RRT: single-query, grows a tree, goal-biased sampling.",
        "PRM: a multi-query roadmap, worth building in static scenes.",
        "Probabilistically complete — never proves infeasibility.",
        "Always post-process. Shortcut and smooth before executing.",
      ],
      practice: "Run a planner twice on the same query and compare the two paths.",
      sources: [ref.mitPlanning, ref.cs287, ref.mitTraj],
    },
    {
      slug: "trajectories",
      title: "Trajectories and time parameterization",
      minutes: 16,
      summary:
        "Turning a geometric path into motion a real machine can execute.",
      body: [
        "A path is a sequence of configurations with no time attached. A trajectory adds time, and the moment you do that you inherit the machine's limits: maximum joint velocity, acceleration, and often jerk. Time parameterization walks the path and assigns the fastest timing that never violates any of them.",
        "Smoothness matters mechanically, not aesthetically. Discontinuous acceleration excites structural resonance, and you hear it as a bang and see it as tracking error. A plain [[trapezoidal-profile|trapezoidal profile]] bounds acceleration but switches it abruptly at each corner. Splines, or trapezoids with blended corners, keep it bounded and continuous. Jerk-limited profiles go further and are worth it on stiff, fast arms.",
      ],
      keyIdeas: [
        "Path is geometry. Trajectory is geometry plus time.",
        "Respect velocity, acceleration, and where it matters, jerk limits.",
        "Discontinuous acceleration excites vibration and ruins tracking.",
        "Reparameterize rather than replan when you only need it slower.",
      ],
      practice:
        "Take a straight joint move and sketch its trapezoidal velocity profile.",
      figure: "trapezoid",
      sources: [ref.cs223a, ref.mitTraj],
    },
    {
      slug: "collision-checking",
      title: "Collision checking",
      minutes: 12,
      summary:
        "The inner loop of every planner, and the reason planning is slow.",
      body: [
        "A planner calls the collision checker tens of thousands of times, so the checker's cost sets the planner's cost. The standard approach wraps every link in simple convex shapes — capsules, boxes, convex hulls — because exact mesh-to-mesh queries are far too slow. A [[broad phase]] using bounding volumes rejects most pairs immediately; only the survivors get the exact test.",
        "The subtle failure is between samples. Checking two configurations does not check the motion between them, and a fast move can pass straight through a thin obstacle undetected. Either interpolate densely enough for the thinnest obstacle you care about, or use a continuous checker that sweeps the [[swept volume]]. And inflate: a margin absorbs model error, calibration error, and the fact that the world moved.",
      ],
      keyIdeas: [
        "Approximate geometry with convex primitives. Exact meshes are too slow.",
        "Broad phase, then narrow phase. Reject cheaply first.",
        "Discrete checks tunnel through thin obstacles. Interpolate or sweep.",
        "Inflate obstacles to absorb model and calibration error.",
      ],
      practice:
        "Estimate how far your robot moves between collision checks at your planning resolution.",
      sources: [ref.mitPlanning, ref.mitTraj],
    },
  ],
};
