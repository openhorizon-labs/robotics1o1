import type { ModuleChecks } from "@/lib/types";

export const tamp: ModuleChecks = {
  "symbolic-planning": [
    {
      prompt: "A robot must move a box off a shelf before it can reach the cup behind it. Which kind of planning captures that ordering?",
      options: [
        "Motion planning between two configurations",
        "Symbolic planning over actions and their effects",
        "Collision checking along the arm's path",
      ],
      answer: 1,
      why: "Motion planning answers how to move between configurations. Knowing the box must move first is symbolic planning: facts, preconditions and effects.",
    },
    {
      prompt: "Where do classical symbolic planners usually get their search heuristics?",
      options: [
        "From hand-written rules for each new domain",
        "From collision checks run by a motion planner on each action",
        "From the geometry of the robot's workspace",
        "From a relaxed problem where actions never undo anything",
      ],
      answer: 3,
      why: "Heuristics are derived automatically, mostly by solving a relaxed version of the problem that ignores delete effects.",
    },
    {
      prompt: "A symbolic plan says pick up the cup, and every precondition holds. The arm then cannot reach the cup without a collision. Why did the planner not foresee this?",
      options: [
        "The symbolic layer cannot see geometry",
        "Its heuristic overestimated the cost",
        "It searched too few action sequences",
        "The cup was missing from the goal facts",
      ],
      answer: 0,
      why: "A symbolic planner believes that if the preconditions hold, the action works. Reachability without collision is a geometric question it knows nothing about.",
    },
  ],
  "tamp-integration": [
    {
      prompt: "A team plans the full symbolic sequence with no geometric checks at all, then simply executes it. What will they run into?",
      options: [
        "Plans that are always optimal but slow to compute",
        "Plans that are always too short to finish the task",
        "Geometrically impossible plans, discovered only at execution",
        "No problems, provided the symbolic planner is fast",
      ],
      answer: 2,
      why: "The layers are entangled. A grasp choice changes what is reachable later, so planning them separately produces impossible sequences found only on execution.",
    },
    {
      prompt: "In an interleaved task and motion planner, which operation dominates the cost?",
      options: [
        "The geometric checks, so call them rarely and reuse their answers",
        "The symbolic search, so replace it with a language model",
        "Writing the domain, so generate the PDDL automatically",
      ],
      answer: 0,
      why: "The expensive operation is the geometric check. Engineering effort goes into calling it as rarely as possible and caching its answers.",
    },
    {
      prompt: "A language model proposes a plausible high-level sequence of steps. What role does it play in a task and motion planner?",
      options: [
        "It replaces both the symbolic and the motion planner",
        "It removes the need for collision checking",
        "It acts as a heuristic for the symbolic search",
        "It verifies that each step is geometrically feasible",
      ],
      answer: 2,
      why: "Language models propose plausible high-level sequences, which guides the symbolic search. They do not remove the need for geometric verification.",
    },
  ],
  "long-horizon": [
    {
      prompt: "A policy succeeds on each step 95% of the time. With independent failures, roughly how often does it complete a twenty-step task?",
      options: ["About 95%", "About 77%", "About 36%", "About 5%"],
      answer: 2,
      why: "Every step must succeed, so the probabilities multiply: 0.95 to the power 20 is about 0.358.",
    },
    {
      prompt: "A policy's per-step reliability on a twenty-step task improves from 95% to 97%. With independent failures, what happens to the task success rate?",
      options: [
        "It rises from about 36% to about 38%",
        "It rises from about 36% to about 54%",
        "It rises from about 95% to about 97%",
        "It rises from about 36% to about 82%",
      ],
      answer: 1,
      why: "0.97 to the power 20 is about 0.544. Two points per step became about eighteen points on the task, which is why per-step numbers mislead.",
    },
    {
      prompt: "A team splits a long task into subgoals but gives its skills no way to check that a subgoal was achieved. What does the hierarchy buy them?",
      options: [
        "Guaranteed task success, because every skill is short",
        "Very little, because compounding just moves into the subgoal sequence",
        "Fewer decisions, which removes compounding entirely",
      ],
      answer: 1,
      why: "Every skill needs a verifiable termination condition. Without it, hierarchy just relocates the compounding problem into the subgoal sequence, where it is harder to see.",
    },
  ],
  replanning: [
    {
      prompt: "After a pick, how should the robot confirm the object is really in its gripper?",
      options: [
        "Assume success, because the grasp action finished",
        "Take the plan's predicted state as true",
        "Check against fresh observations",
        "Retry the pick once to be sure",
      ],
      answer: 2,
      why: "Execution monitoring checks each action's effect against fresh observations, not against assumptions or the plan's own model.",
    },
    {
      prompt: "Perception consistently places an object 2 cm from where it really is, so a grasp fails. The robot retries the same grasp. What happens?",
      options: [
        "It fails the same way again and again",
        "It soon succeeds, since grasp failures are random",
        "It succeeds once the plan is repaired locally",
      ],
      answer: 0,
      why: "Blind retry fixes stochastic failures like a random slip. A systematic misperception produces the identical failure indefinitely.",
    },
    {
      prompt: "Why should an execution monitor report why a check failed, not only that it failed?",
      options: [
        "Pass or fail monitors run too slowly",
        "So the planner can skip that step next time",
        "The right recovery depends on the cause",
        "So the logs are easier for people to read",
      ],
      answer: 2,
      why: "Retry, local repair, and full replanning each suit a different cause. A monitor that reports only pass or fail cannot drive the right one.",
    },
  ],
};
