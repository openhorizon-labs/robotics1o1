import type { Module } from "@/lib/types";
import { ref } from "./refs";

export const hri: Module = {
  key: "hri",
  title: "Human-robot interaction",
  job: "Working alongside people",
  level: "frontier",
  prereqs: ["estimation", "manipulation"],
  lessons: [
    {
      slug: "humans-in-the-loop",
      title: "Modelling the person",
      minutes: 18,
      summary:
        "A human is not an obstacle. Treating one as an obstacle is why robots freeze.",
      body: [
        "Plan around a person as though they were a moving obstacle with uncertain future position and you get the freezing robot problem: uncertainty grows along the prediction horizon until every path looks unsafe and the robot stops. The mistake is modelling the human as an adversarial or arbitrary process, when in fact people are goal-directed and — crucially — they will also adapt to the robot.",
        "Treating the interaction as joint rather than one-sided changes the outcome. A person walking toward a robot in a corridor will yield if the robot signals its intent clearly, so the robot's motion is not merely a response to prediction but an input to it. Modelling humans as approximately rational agents pursuing goals lets the robot infer intent from partial motion, and modelling them as adaptive lets it act legibly rather than defensively. The cost is that the human model is now a safety-relevant component, and wrong models fail in ways that are hard to detect.",
      ],
      keyIdeas: [
        "Treating people as unpredictable obstacles produces the freezing robot problem.",
        "Humans are goal-directed; infer intent rather than extrapolating position.",
        "People adapt to the robot — the interaction is joint, not one-directional.",
        "The human model becomes safety-critical, with failure modes of its own.",
      ],
      practice:
        "Walk toward someone in a corridor and notice how early you both commit to a side.",
      sources: [ref.hriCourse, ref.cs287],
    },
    {
      slug: "legibility",
      title: "Legibility and intent signalling",
      minutes: 16,
      summary:
        "The difference between motion that is efficient and motion that is understandable.",
      body: [
        "Predictability and [[legibility]] sound alike and pull in different directions. Predictable motion matches what an observer expects given a known goal. Legible motion lets an observer infer the goal quickly — and doing that often requires deliberately exaggerating, taking a path that is not the shortest so the intent is unambiguous early. A robot reaching between two adjacent objects can move optimally and leave a person genuinely unsure which it will take.",
        "This is a real design axis with a real cost, paid in time and efficiency, and it is worth paying wherever a person must decide how to act based on what the robot is about to do. It extends beyond trajectory shape to explicit signalling — a projected path, a directional indicator, a pause before entering shared space. The unifying principle is that in shared workspaces the robot's motion is communication whether or not it was designed to be, so designing it deliberately is strictly better than letting it communicate by accident.",
      ],
      keyIdeas: [
        "Predictable: matches expectation given a known goal. Legible: reveals the goal fast.",
        "Legibility often requires deliberately suboptimal, exaggerated motion.",
        "The cost is efficiency; the benefit is a person who can act confidently.",
        "Motion communicates regardless of intent — design it rather than leaving it to chance.",
      ],
      practice:
        "Reach for one of two adjacent objects and find the path that makes your target obvious earliest.",
      sources: [ref.hriCourse, ref.cs287],
    },
    {
      slug: "shared-autonomy",
      title: "Shared autonomy",
      minutes: 18,
      summary:
        "Splitting control between person and robot, continuously rather than by handoff.",
      body: [
        "Full teleoperation is exhausting and full autonomy is not reliable enough for most real tasks, so the useful region is between them. [[Shared autonomy]] blends operator input with the robot's own inference of what they are trying to do: the robot predicts the goal from partial input and assists toward it, with assistance increasing as confidence grows. Assistive feeding and wheelchair-mounted arms are where this has mattered most, because the operator's input bandwidth is genuinely limited.",
        "The design tension is arbitration. Assist too aggressively and the operator loses the sense of being in control, fights the robot, and trusts it less — a well-documented failure that makes the pair perform worse, most of all when the robot's guess is wrong. Assist too little and you have not helped. The workable pattern scales assistance with the robot's confidence in its goal prediction and keeps the operator's ability to override immediate and obvious, because the feeling of authority matters independently of whether the robot's guess was right.",
      ],
      keyIdeas: [
        "Predict the operator's goal from partial input; assist in proportion to confidence.",
        "Over-assistance causes fighting, distrust, and worse performance than either extreme.",
        "Keep override immediate and obvious; perceived authority matters on its own.",
        "Highest value where operator input bandwidth is genuinely constrained.",
      ],
      practice:
        "Describe how a robot should behave when its goal prediction is split evenly between two objects.",
      sources: [ref.hriCourse, ref.robotLearningTutorial],
    },
    {
      slug: "safety-standards",
      title: "Safety standards for collaborative robots",
      minutes: 18,
      summary:
        "The regulatory framework that decides whether your robot may share a room with a person.",
      body: [
        "Industrial robot safety is governed by [[ISO 10218]] for the robot and its integration. Collaborative operation was specified separately in [[iso-ts-15066|ISO/TS 15066]], and the 2025 edition of ISO 10218-2 consolidates much of it. The 2011 standard and the TS framed collaboration as four modes: safety-rated monitored stop, hand-guiding, [[speed and separation monitoring]], and [[power and force limiting]]. Each is a different bargain — the first stops the robot when a person enters, the third slows it as separation shrinks, and the fourth caps contact forces so incidental contact is tolerable.",
        "The part engineers most often miss is that TS 15066 specifies biomechanical limits per body region, derived from pain-onset thresholds — a permissible force for a forearm differs from one for a face. Certification therefore constrains the machine's mass, speed, and geometry, not merely its software, and it is a system-level property of the robot, tool, workpiece, and cell together. A safe robot holding a knife is not a safe system. Design for the applicable mode from the start; retrofitting compliance onto a finished machine is usually a redesign.",
      ],
      keyIdeas: [
        "[[ISO 10218]] covers robots and integration; its 2025 edition consolidates much of [[iso-ts-15066|ISO/TS 15066]] on collaboration.",
        "Four modes: monitored stop, hand-guiding, speed-and-separation, power-and-force limiting.",
        "Force limits are per body region, derived from pain-onset thresholds.",
        "Safety is a property of the whole cell — robot plus tool plus workpiece plus layout.",
      ],
      practice:
        "Pick a task and decide which of the four collaborative modes it requires, and why.",
      sources: [ref.cobotStandards, ref.osha, ref.hriCourse],
    },
    {
      slug: "trust-and-failure",
      title: "Trust, transparency, and failure",
      minutes: 14,
      summary:
        "How people calibrate to a machine that is usually, but not always, right.",
      body: [
        "Trust in automation is well studied and behaves badly in both directions. Under-trust means a capable system goes unused. Over-trust — [[automation bias]] — means people accept its output without the checking they would apply to a person, and this is worst precisely when the system is reliable enough to be routinely correct, because vigilance decays with the absence of visible errors. A robot that is right 99% of the time invites less scrutiny than one right 90% of the time, and its 1% is therefore more dangerous.",
        "What calibrates trust is communicated uncertainty and graceful failure. A robot that signals low confidence before acting, fails in ways that are visible and recoverable, and behaves consistently teaches an accurate mental model of when to rely on it. This is a direct argument for the monitoring in the deployment part: a system that degrades silently gives people no way to calibrate, and silent degradation combined with high average reliability is the specific combination that produces accidents.",
      ],
      keyIdeas: [
        "Under-trust wastes capability; over-trust removes the human check.",
        "High reliability erodes vigilance, making rare failures more dangerous.",
        "Communicated uncertainty and visible, recoverable failure calibrate trust.",
        "Silent degradation plus high average reliability is the accident-producing pattern.",
      ],
      practice:
        "Describe how your robot signals that it is about to do something it is unsure about.",
      sources: [ref.hriCourse, ref.osha, ref.vlaSurvey],
    },
  ],
};
