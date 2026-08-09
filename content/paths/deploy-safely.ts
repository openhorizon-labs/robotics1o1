import type { Pathway } from "@/lib/types";
import { ref } from "../refs";

export const deploySafely: Pathway = {
  slug: "deploy-safely",
  title: "Deploy around people",
  job: "Robots that ship, pass audit, and earn trust",
  blurb:
    "Everything before this pathway happens in a lab. Deployment is the discipline of what happens after: safety cases, standards, evaluation that survives an auditor, and the human factors that decide whether the robot gets used or unplugged. Unglamorous, and the difference between a demo company and a robotics company.",
  stages: [
    {
      title: "The person in the loop",
      goal: "Design for the human the robot works next to, not the engineer who built it.",
      steps: [
        {
          id: "model-person",
          title: "Modelling the person",
          detail:
            "People are not obstacles with legs — they predict, adapt, and react to the robot. Treating them as agents changes every planning decision.",
          kind: "learn",
          lessons: ["humans-in-the-loop"],
        },
        {
          id: "legibility",
          title: "Legibility and shared autonomy",
          detail:
            "Motion that telegraphs intent, and interfaces that blend human and robot control. The two tools that make collaboration feel safe rather than merely be safe.",
          kind: "learn",
          lessons: ["legibility", "shared-autonomy"],
        },
      ],
    },
    {
      title: "Rules of the floor",
      goal: "Know the standards an installation is audited against, and design to them from day one.",
      steps: [
        {
          id: "standards",
          title: "Safety standards for collaborative robots",
          detail:
            "ISO 10218 and TS 15066 — force limits, separation monitoring, and what 'collaborative' legally means. Retrofitting compliance costs ten times designing for it.",
          kind: "learn",
          lessons: ["safety-standards"],
          sources: [ref.cobotStandards],
        },
        {
          id: "envelopes",
          title: "Safety envelopes and e-stops",
          detail:
            "The independent layer that does not trust the clever software: certified stops, speed limits, and interlocks that hold when the planner is wrong.",
          kind: "learn",
          lessons: ["safety-envelopes"],
        },
        {
          id: "safety-case",
          title: "Write a safety case",
          detail:
            "Pick one concrete deployment — a cobot cell, a corridor robot — and write the hazard analysis: what can go wrong, what layer catches it, and the evidence you would show an auditor.",
          kind: "build",
          sources: [ref.osha, ref.cobotStandards],
        },
      ],
    },
    {
      title: "Prove it",
      goal: "Back the safety case with mathematics where words are not enough.",
      steps: [
        {
          id: "specs",
          title: "Temporal logic specifications",
          detail:
            "'The robot never enters the zone while a person is present' — written so a tool can check it, not just a slide.",
          kind: "learn",
          lessons: ["temporal-logic"],
        },
        {
          id: "verify",
          title: "Reachability and runtime assurance",
          detail:
            "Compute the recoverable set, monitor at runtime, fall back to a verified controller. The pattern that lets learned components ship.",
          kind: "learn",
          lessons: ["reachability", "runtime-assurance"],
        },
        {
          id: "verified-learning",
          title: "Verification for learned components",
          detail:
            "What can and cannot currently be proven about a neural network in the loop — the honest boundary of the field.",
          kind: "learn",
          lessons: ["verified-learning"],
        },
      ],
    },
    {
      title: "Operate and earn trust",
      goal: "Run a fleet whose failures are measured, explained, and recovered from.",
      steps: [
        {
          id: "evaluate",
          title: "Evaluation on real hardware",
          detail:
            "Success rates with confidence intervals, pre-registered protocols, and the discipline of counting the runs that failed.",
          kind: "learn",
          lessons: ["evaluation", "statistics-for-claims"],
        },
        {
          id: "reliability",
          title: "Reliability and failure modes",
          detail:
            "MTBF thinking for robots: what wears, what drifts, and the maintenance schedule as a safety document.",
          kind: "learn",
          lessons: ["reliability"],
        },
        {
          id: "trust",
          title: "Trust, transparency, and failure",
          detail:
            "How a robot fails determines whether it keeps its job. Communicating uncertainty and recovering visibly are product features.",
          kind: "learn",
          lessons: ["trust-and-failure"],
        },
        {
          id: "red-team",
          title: "Red-team your own stack",
          detail:
            "Take a working robot — simulated is fine — and try to make it violate its own safety case: block sensors, delay the network, feed it edge cases. Every hole you find is a finding, and the write-up is the deliverable.",
          kind: "build",
        },
      ],
    },
  ],
};
