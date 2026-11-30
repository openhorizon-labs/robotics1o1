import type { ModuleChecks } from "@/lib/types";

export const multiRobot: ModuleChecks = {
  "graphs-and-consensus": [
    {
      prompt: "In the consensus protocol, what does each robot do?",
      options: [
        "Sends its value to a leader, which broadcasts the mean",
        "Copies the value of the robot with the most links",
        "Moves its value toward the average of its neighbours' values",
        "Holds its value fixed until every robot has reported",
      ],
      answer: 2,
      why: "Each robot moves its value toward the average of its neighbours'. No one is in charge, and it converges if the graph stays connected.",
    },
    {
      prompt: "Five robots run consensus, once arranged in a line and once fully connected. What do you expect?",
      options: [
        "The line never agrees, because it is not fully connected",
        "Both agree equally fast, because the number of robots is the same",
        "The line agrees faster, because each robot has fewer neighbours",
        "The fully connected team agrees faster",
      ],
      answer: 3,
      why: "Algebraic connectivity sets the convergence rate. A well-connected team agrees quickly and a chain agrees slowly, but a connected chain still agrees.",
    },
    {
      prompt: "Why do multi-robot systems often make keeping the communication graph connected an explicit control objective?",
      options: [
        "If the graph disconnects, the consensus guarantee vanishes",
        "Connected graphs use less radio bandwidth overall",
        "A connected graph has a smaller Laplacian matrix",
      ],
      answer: 0,
      why: "Connectivity is a precondition for every guarantee. A disconnected team never agrees, so it is worth controlling directly rather than assuming.",
    },
  ],
  "distributed-estimation": [
    {
      prompt: "Two robots swap estimates, update, then average what they hold. Why does the averaged estimate end up overconfident?",
      options: [
        "Averaging always increases the variance",
        "They now share errors, so evidence is counted twice",
        "Each robot's sensor noise doubles after a swap",
        "Averaging throws away the more accurate robot's estimate",
      ],
      answer: 1,
      why: "Robots that have exchanged information share errors. Averaging correlated estimates double-counts evidence and makes the group overconfident.",
    },
    {
      prompt: "You must fuse two estimates and do not know how correlated they are. Which method does the lesson recommend?",
      options: [
        "A plain average of the two estimates",
        "Treating them as independent and fusing as usual",
        "Covariance intersection",
      ],
      answer: 2,
      why: "Covariance intersection fuses estimates with unknown correlation and is guaranteed consistent, never claiming more certainty than is warranted.",
    },
    {
      prompt: "Covariance intersection is conservative by construction. Why is that the right bias for a robot team?",
      options: [
        "Confident agreement on something false is worse than known doubt",
        "Conservative estimates make the whole team converge on an answer faster",
        "Conservative fusion removes the need to communicate",
        "It guarantees the fused estimate is exact",
      ],
      answer: 0,
      why: "An overconfident distributed estimate produces a team that agrees confidently on something false. Knowing you are unsure is the safer failure.",
    },
  ],
  "coverage-and-formation": [
    {
      prompt: "In Voronoi-based coverage, what does each robot do on every round?",
      options: [
        "Moves toward the centre of the whole region",
        "Moves toward its nearest neighbour",
        "Waits for a central planner to assign it a point",
        "Moves to the centroid of its own Voronoi cell",
      ],
      answer: 3,
      why: "Each robot moves to the centroid of its own cell, repeated until it stops moving. That is a distributed gradient descent on a coverage cost, using only local information.",
    },
    {
      prompt: "Formation A constrains only the distances between neighbours. Formation B constrains their full relative positions. What does B need that A does not?",
      options: [
        "A target value on each edge of the graph",
        "A central coordinator to place every robot",
        "A shared orientation reference",
      ],
      answer: 2,
      why: "Distance-only constraints tolerate a global rotation, so no shared orientation is needed. Full relative-position constraints do need one.",
    },
    {
      prompt: "A warehouse team must assign jobs to robots, and robots sometimes drop out mid-shift. Why might you use auctions instead of the Hungarian algorithm?",
      options: [
        "Auctions are optimal and the Hungarian algorithm is not",
        "Auctions scale and tolerate dropouts, at the cost of optimality",
        "The Hungarian algorithm cannot handle more than two robots",
        "Auctions need a central coordinator, and Hungarian does not",
      ],
      answer: 1,
      why: "The Hungarian algorithm gives the optimal assignment centrally. Distributed auctions give up optimality for scalability and robustness to a robot dropping out.",
    },
  ],
  "multi-agent-learning": [
    {
      prompt: "Why do single-agent RL convergence guarantees fail in a team of robots that are all learning?",
      options: [
        "Each agent's environment shifts as the others' policies change",
        "Robots in a team cannot share a single reward signal between them",
        "The joint state space is too small to learn from",
      ],
      answer: 0,
      why: "Single-agent RL assumes a stationary environment. When every other robot is learning, the environment each agent faces shifts underneath it.",
    },
    {
      prompt: "Under centralized training with decentralized execution, what does each agent act on once deployed?",
      options: [
        "The global state, including what the others intend",
        "A live broadcast from a central server",
        "Only its own observations",
        "The other agents' current policies",
      ],
      answer: 2,
      why: "Agents may see global state during training, but at deployment each acts on its own observations alone, with no run-time communication needed.",
    },
    {
      prompt: "Two robots learn to carry a table from a single shared team reward. One learns to barely lift its end. What problem is this?",
      options: [
        "Free-riding caused by poor credit assignment",
        "Overconfidence from double-counted evidence",
        "Loss of connectivity in the communication graph",
        "Divergence caused by switching between controllers",
      ],
      answer: 0,
      why: "When a team succeeds, attributing credit to each member is ambiguous. A poorly designed team reward produces agents that learn to let others do the work.",
    },
  ],
};
