import type { Module } from "@/lib/types";
import { ref } from "./refs";

export const multiRobot: Module = {
  key: "multi-robot",
  title: "Multi-robot systems",
  job: "Many machines, no central brain",
  level: "advanced",
  prereqs: ["estimation", "planning"],
  lessons: [
    {
      slug: "graphs-and-consensus",
      title: "Graphs and consensus",
      minutes: 20,
      summary:
        "How a group of robots agrees on a number without anyone being in charge.",
      body: [
        "Model the team as a graph: robots are nodes, communication links are edges. Almost everything about collective behaviour follows from that graph's structure, and specifically from the Laplacian matrix. The [[consensus]] protocol is disarmingly simple — each robot moves its value toward the average of its neighbours' — and it provably converges to a common value for every robot, provided the graph stays connected.",
        "The rate of convergence is the second-smallest eigenvalue of the Laplacian, called [[algebraic connectivity]], and it quantifies something intuitive: a well-connected team agrees quickly, a chain agrees slowly, and a disconnected one never agrees at all. This single mechanism underlies formation control, distributed averaging of sensor readings, clock synchronization, and rendezvous. The failure mode is equally structural — lose connectivity and the guarantee vanishes, which is why maintaining connectivity often becomes an explicit control objective rather than an assumption.",
      ],
      keyIdeas: [
        "The communication graph's Laplacian governs collective behaviour.",
        "Averaging with neighbours converges to consensus if the graph stays connected.",
        "[[Algebraic connectivity]] sets the convergence rate.",
        "Connectivity is a precondition for every guarantee — often worth controlling directly.",
      ],
      practice:
        "Compare consensus speed for five robots in a line versus fully connected.",
      sources: [ref.multiRobotSurvey, ref.robotarium],
    },
    {
      slug: "distributed-estimation",
      title: "Distributed estimation",
      minutes: 18,
      summary:
        "Fusing what the team observes when no robot sees everything.",
      body: [
        "Each robot has a partial, noisy view, and the group should reach a shared estimate better than any individual's. Naively averaging estimates fails, because robots that have exchanged information share errors, and averaging correlated estimates makes the group overconfident — the classic double-counting problem in distributed fusion. Track who told you what, or use an estimator that is robust to not knowing.",
        "[[Covariance intersection]] is the standard robust answer: it fuses two estimates with unknown correlation and produces a result that is guaranteed consistent, never claiming more certainty than is warranted. It is conservative by construction, and that is the point — an overconfident distributed estimate produces a team that agrees confidently on something false, which is worse than a team that knows it is unsure. [[Consensus]] filters extend the same reasoning to a whole network running continuously.",
      ],
      keyIdeas: [
        "Averaging correlated estimates double-counts evidence and breeds overconfidence.",
        "[[Covariance]] intersection fuses safely when correlation is unknown.",
        "Conservative fusion is the correct bias for a distributed team.",
        "Consensus filters run this reasoning continuously across a network.",
      ],
      practice:
        "Two robots share an estimate, then fuse. Explain what evidence gets counted twice.",
      sources: [ref.multiRobotSurvey, ref.cs287],
    },
    {
      slug: "coverage-and-formation",
      title: "Coverage, formation, and task allocation",
      minutes: 18,
      summary:
        "Dividing space and work among robots, provably and without a coordinator.",
      body: [
        "Coverage asks how to spread a team so every point in a region is near some robot. The elegant answer partitions the space into [[Voronoi]] cells and has each robot move to the centroid of its own cell, repeated until it stops moving. This is a distributed gradient descent on a global coverage cost, needing only local neighbour information, and it converges to a configuration where the team is spread sensibly with no central planner involved.",
        "Formation control uses the same graph machinery with a target relative position on each edge, and the choice of what to constrain matters: distance-only constraints tolerate a global rotation the team never needs to agree on, while full relative-position constraints require a shared orientation reference. Task allocation is the discrete counterpart — assigning jobs to robots — solvable optimally by the [[Hungarian algorithm]] centrally, or by distributed auctions where robots bid, which gives up optimality for scalability and robustness to a robot dropping out.",
      ],
      keyIdeas: [
        "Voronoi partition plus move-to-centroid gives distributed, locally optimal coverage.",
        "Formations built on relative positions need a shared orientation; distances do not.",
        "Hungarian assignment is optimal centrally; auctions scale and tolerate dropouts.",
        "Coverage, formations and auctions need only local neighbour information.",
      ],
      practice:
        "Sketch the Voronoi cells for four robots in a room and mark where each should move.",
      sources: [ref.multiRobotSurvey, ref.robotarium, ref.lavalle],
    },
    {
      slug: "multi-agent-learning",
      title: "Multi-agent learning",
      minutes: 16,
      summary:
        "What breaks when every other robot is also learning.",
      body: [
        "Single-agent RL assumes a stationary environment. In a multi-robot team that assumption is false by construction: every other robot's policy is changing, so the environment each agent faces shifts underneath it, and the convergence guarantees single-agent methods rely on do not carry over. Two agents can chase each other's changing behaviour indefinitely without settling.",
        "The dominant practical response is [[ctde|centralized training with decentralized execution]] — during training each agent may see global state, including what others observe and intend, while at deployment each acts on its own observations alone. This stabilizes learning without requiring communication at run time. Credit assignment remains genuinely hard: when a team succeeds, attributing the outcome to individual contributions is ambiguous, and a poorly designed team reward produces agents that learn to let others do the work.",
      ],
      keyIdeas: [
        "Co-learning agents make each other's environment [[non-stationary]].",
        "Centralized training, decentralized execution is the standard stabilizer.",
        "Credit assignment across a team is ambiguous and shapes what agents learn.",
        "Team-level rewards can produce free-riding without careful design.",
      ],
      practice:
        "Design a reward for two robots carrying a table that does not let one slack off.",
      sources: [ref.cs285, ref.multiRobotSurvey],
    },
  ],
};
