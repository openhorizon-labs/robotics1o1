import type { ModuleChecks } from "@/lib/types";

export const planning: ModuleChecks = {
  "graph-search": [
    {
      prompt: "What must an A* heuristic satisfy for A* to keep finding the optimal path?",
      options: [
        "It must never underestimate the remaining cost",
        "It must never overestimate the remaining cost",
        "It must equal the true remaining cost exactly",
      ],
      answer: 1,
      why: "That admissibility condition is the whole contract. A heuristic that never overestimates focuses the search without giving up optimality.",
    },
    {
      prompt: "You replace an admissible A* heuristic with a better admissible one. What changes?",
      options: [
        "A* finds a cheaper path than the old heuristic did",
        "A* is no longer guaranteed to return the optimal path",
        "A* explores more nodes, but processes each one faster",
        "A* explores fewer nodes, but the path cost is unchanged",
      ],
      answer: 3,
      why: "A better heuristic means a smaller explored set, not a different answer.",
    },
    {
      prompt: "You inflate an admissible heuristic well beyond admissible to speed up planning. What should you expect?",
      options: [
        "Faster searches, possibly suboptimal paths",
        "The same optimal paths as before, just found faster",
        "Slower searches, but guaranteed shorter paths",
      ],
      answer: 0,
      why: "Weighted A* trades optimality for speed. It is often a fine trade, but make it knowingly.",
    },
  ],
  "configuration-space": [
    {
      prompt: "Planning in configuration space turns the robot into what?",
      options: [
        "A set of convex shapes sweeping through the workspace",
        "A single point moving through joint space",
        "A tree of links, one per joint",
        "A cloud of sampled surface points",
      ],
      answer: 1,
      why: "With one axis per joint, the whole robot becomes one point, and obstacles become regions that point may not enter.",
    },
    {
      prompt: "Why do nearly all practical planners sample C-space rather than build it explicitly?",
      options: [
        "C-space is too small to be worth building",
        "Sampling always returns the shortest possible path",
        "Revolute joints make an explicit map impossible to store",
        "C-obstacles can only be tested, not written down",
      ],
      answer: 3,
      why: "C-obstacles have no closed form. You can only test whether a configuration is inside one by running a collision check, so planners sample and check.",
    },
    {
      prompt: "A joint can spin a full turn, so 359° and 1° are only 2° apart. What does this say about C-space?",
      options: [
        "Each revolute joint adds two dimensions to the space",
        "The joint's full range of motion counts as a C-obstacle",
        "The space wraps around on itself",
      ],
      answer: 2,
      why: "Revolute joints make the space wrap, so 359° and 1° are neighbours. A planner has to respect that topology.",
    },
  ],
  "sampling-planners": [
    {
      prompt: "An arm plans thousands of times in a fixed, unchanging workcell. Which planner suits this best?",
      options: ["RRT", "A uniform grid over joint space", "PRM"],
      answer: 2,
      why: "PRM builds a reusable roadmap over the whole space, which pays off when you plan many times in a static environment.",
    },
    {
      prompt: "An RRT runs for an hour without finding a path. What can you conclude?",
      options: [
        "No path exists, since it searched long enough",
        "The goal configuration must be inside an obstacle",
        "The tree needs an admissible heuristic to finish",
        "Nothing certain, since it cannot prove that no path exists",
      ],
      answer: 3,
      why: "Sampling planners are probabilistically complete. Given enough time they find a path if one exists, but they can never show that none does.",
    },
    {
      prompt: "Why shortcut or smooth an RRT path before executing it?",
      options: [
        "Raw sampled paths are jagged",
        "It makes RRT complete",
        "The robot cannot follow straight segments",
      ],
      answer: 0,
      why: "Raw paths from sampling are jagged, so a shortcutting or smoothing pass afterwards is not optional.",
    },
  ],
  trajectories: [
    {
      prompt: "What is the difference between a path and a trajectory?",
      options: [
        "A path includes velocities; a trajectory does not",
        "A trajectory is a path that avoids obstacles",
        "A trajectory is a path with time attached",
      ],
      answer: 2,
      why: "A path is a sequence of configurations with no time. A trajectory adds time, and with it the machine's velocity, acceleration, and jerk limits.",
    },
    {
      prompt: "An arm makes a bang at the corners of a move, and tracking error spikes there. What is the likely cause?",
      options: [
        "A joint velocity limit that was set too low for the move",
        "Discontinuous acceleration exciting structural resonance",
        "Too many closely spaced waypoints on the path",
        "Timing that was too slow for the path",
      ],
      answer: 1,
      why: "Discontinuous acceleration excites structural resonance. You hear it as a bang and see it as tracking error.",
    },
    {
      prompt: "A planned trajectory is collision-free, but you need it to run more slowly. What does the lesson recommend?",
      options: [
        "Reparameterise the timing along the same path",
        "Replan the geometric path from scratch at a lower speed",
        "Raise the acceleration limit",
        "Add more waypoints to the path",
      ],
      answer: 0,
      why: "When only the speed needs to change, reparameterise rather than replan. The geometry stays the same.",
    },
  ],
  "collision-checking": [
    {
      prompt: "Why do collision checkers wrap each link in capsules, boxes, or convex hulls?",
      options: [
        "Convex shapes are more accurate than the real meshes",
        "Exact mesh-to-mesh queries are far too slow",
        "Meshes cannot be inflated",
      ],
      answer: 1,
      why: "The planner calls the checker tens of thousands of times, so its cost sets the planner's cost. Simple convex shapes keep each query cheap.",
    },
    {
      prompt: "A fast move between two collision-free samples passes straight through a thin pole. How do you prevent this?",
      options: [
        "Check the motion between them, not just the samples",
        "Use exact mesh checks at the two samples instead of primitives",
        "Drop the broad phase so every pair gets tested",
        "Shrink the obstacle margin",
      ],
      answer: 0,
      why: "Checking two configurations does not check the motion between them. Interpolate densely enough for the thinnest obstacle, or use a continuous checker that sweeps the swept volume.",
    },
    {
      prompt: "Why inflate obstacles by a safety margin?",
      options: [
        "It lets the broad phase be skipped entirely",
        "It makes each collision query faster to compute",
        "It turns every obstacle into a convex shape",
        "It absorbs model error, calibration error, and a world that moved",
      ],
      answer: 3,
      why: "A margin covers the gap between the model and reality: model error, calibration error, and the fact that the world moved.",
    },
  ],
};
