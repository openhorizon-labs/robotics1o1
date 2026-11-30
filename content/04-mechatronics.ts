import type { Module } from "@/lib/types";
import { ref } from "./refs";

export const mechatronics: Module = {
  key: "mechatronics",
  title: "Mechatronics",
  job: "The machine underneath the algorithms",
  level: "core",
  prereqs: ["dynamics"],
  lessons: [
    {
      slug: "mechanical-design",
      title: "Mechanical design and tolerances",
      minutes: 18,
      summary:
        "Stiffness, [[backlash]], and the accuracy your control loop can never recover.",
      body: [
        "Control can correct for what it can measure. It cannot correct for compliance between the [[encoder]] and the tool, because the deflection happens downstream of the measurement. That is why structural stiffness sets a ceiling on achievable accuracy that no amount of gain tuning will lift, and why a robot's first resonant frequency effectively caps its control bandwidth — push the loop faster than roughly a third of that and you excite the structure rather than command it.",
        "Tolerance stack-up is the other quiet limit. Every joint, bearing, and mounting face contributes error, and they accumulate along the chain, which is why a machine with excellent [[repeatability]] can still have poor absolute accuracy. Repeatability is about returning to the same place; accuracy is about that place being the commanded one. Calibration recovers much of the accuracy gap; calibration cannot remove backlash, which makes error depend on the direction of approach.",
      ],
      keyIdeas: [
        "Compliance downstream of the encoder is invisible to the controller.",
        "First [[resonance]] caps control bandwidth at roughly a third of its frequency.",
        "Tolerances stack along the chain — accuracy and repeatability are different things.",
        "Backlash makes error direction-dependent; approach from one side consistently.",
      ],
      practice:
        "Push a robot's tool by hand with brakes engaged and estimate the deflection per newton.",
      sources: [ref.penn, ref.cs223a],
    },
    {
      slug: "motor-drives",
      title: "Motor drives and power electronics",
      minutes: 18,
      summary:
        "What sits between your torque command and the magnetic field that produces it.",
      body: [
        "A torque command does not reach the motor; it reaches a driver that must produce the right currents in the right windings at the right rotor angle. For a [[brushless motor]] that means [[commutation]], and [[field-oriented control]] is the standard method: transform the three phase currents into a rotating frame where one component produces torque and the other does not, then regulate each with its own loop. Torque control is therefore current control, and it is only as good as your rotor-angle measurement.",
        "The power path imposes its own limits. Bus voltage caps achievable speed because [[back-EMF]] grows with it; current limits cap torque; and sustained torque is bounded by heat rather than by anything electrical, so a motor can deliver far more torque for a second than it can for a minute. Regeneration is the case people forget — a decelerating arm pumps energy back into the bus, and without somewhere for it to go the voltage rises until something protests.",
      ],
      keyIdeas: [
        "Torque control is current control; [[field-oriented-control|field-oriented control]] is the standard method.",
        "Commutation needs an accurate rotor angle. Bad alignment costs torque directly.",
        "Bus voltage limits speed, current limits torque, and heat limits both over time.",
        "Deceleration regenerates energy into the bus. Plan where it goes.",
      ],
      practice:
        "Find the continuous and peak torque ratings of a motor and the time constant between them.",
      sources: [ref.penn, ref.lerobot],
    },
    {
      slug: "sensors-and-signals",
      title: "Sensors, signals, and noise",
      minutes: 16,
      summary:
        "Getting a clean measurement out of a machine that is electrically hostile.",
      body: [
        "A robot is a bad neighbourhood for small signals: switching motor drives radiate interference, long cable runs pick it up, and shared ground paths inject motor current into sensor returns. The countermeasures are unglamorous and effective — differential signalling, shielded and twisted cabling, star grounding, and physical separation of power and signal routing. Most mysterious sensor noise is a wiring problem, not a sensor problem.",
        "Then there is sampling. Any frequency above half your sample rate does not simply vanish; it folds down and appears as a false low-frequency signal, indistinguishable from real motion. That is [[aliasing]], and the only fix is an analogue filter before the converter, because once folded the information is gone. Digital filtering afterwards also costs you phase lag, which inside a control loop reduces stability margin — so filtering is never free.",
      ],
      keyIdeas: [
        "Most sensor noise on a robot is grounding, shielding, or routing.",
        "Aliasing folds high frequencies down irreversibly; filter before sampling.",
        "Digital filters add phase lag, which eats control stability margin.",
        "Separate power and signal paths physically, not just logically.",
      ],
      practice:
        "Run a motor near a sensor cable and look for correlated noise on the signal.",
      sources: [ref.penn, ref.cs223a],
    },
    {
      slug: "thermal-and-power",
      title: "Thermal limits and power budgets",
      minutes: 14,
      summary:
        "Why the specification sheet number is not the number you will get.",
      body: [
        "Motor torque costs current, and resistive loss grows with the square of it, so doubling torque quadruples heat. Every continuous rating on a datasheet is a thermal statement, not an electrical one, and it assumes a mounting and airflow you probably do not have. A joint that holds a heavy payload stationary is doing no mechanical work and getting hot anyway, which is why gravity-loaded designs favour gearing or brakes over raw holding current.",
        "On a mobile robot the whole budget is shared. Motors, computers, and sensors draw from one battery, and the compute you allocate to a policy is compute unavailable for a longer run time. [[Thermal throttling]] closes the loop between these: a warm onboard GPU quietly reduces clock speed, the policy's inference time rises, the control loop's effective rate drops, and the symptom presents as intermittent bad behaviour with no software cause.",
      ],
      keyIdeas: [
        "Resistive heating scales with current squared. Continuous ratings are thermal.",
        "Holding a load stationary does no work and still generates heat.",
        "Motors, compute, and sensors share one battery and one thermal envelope.",
        "Throttling turns a working policy into an intermittently working one.",
      ],
      practice:
        "Measure a joint's temperature after holding a payload for five minutes.",
      sources: [ref.penn, ref.isaac],
    },
    {
      slug: "reliability",
      title: "Reliability and failure modes",
      minutes: 14,
      summary:
        "Machines that move wear out, and the interesting failures are gradual.",
      body: [
        "Sudden failures are easy: something breaks, you notice, you fix it. The expensive failures are gradual — a cable flexing at a joint that fails after a hundred thousand cycles, a bearing whose growing play slowly degrades [[repeatability]], a gearbox shedding lubricant. Each presents first as declining task success rate, which on a robot running learned policies is very easily misread as a model regression and debugged in entirely the wrong place.",
        "The defence is measuring the machine rather than only the task. Track motor current for a fixed reference motion, log joint temperatures, and keep a periodic repeatability check that moves to the same pose and measures where the tool actually lands. These give you a mechanical baseline that drifts before anything breaks, and they make the difference between a maintenance item and a week of chasing a phantom software bug.",
      ],
      keyIdeas: [
        "Gradual mechanical degradation masquerades as model or software regression.",
        "Cable flex at joints is a leading cause of intermittent, hard-to-find faults.",
        "Log current, temperature, and a fixed repeatability probe as machine health.",
        "Establish the mechanical baseline while the robot is known good.",
      ],
      practice:
        "Define a one-minute reference motion and record its current profile as today's baseline.",
      sources: [ref.penn, ref.osha],
    },
  ],
};
