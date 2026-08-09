import type { Pathway } from "@/lib/types";
import { ref } from "../refs";

export const actuatorBuilding: Pathway = {
  slug: "actuator-building",
  title: "Build an actuator",
  job: "From a bare motor to a joint you can torque-control",
  blurb:
    "The actuator is the unit every robot is made of: a motor, a gearbox, an encoder, a driver, and a control loop, packaged so the rest of the machine can trust it. This route takes you from choosing the motor to bench-testing a finished quasi-direct-drive joint. It is the most hardware-heavy pathway on the site, and the one where the lessons pay off fastest, because every mistake shows up as heat, noise, or a part on the floor.",
  stages: [
    {
      title: "Understand the trade",
      goal: "Size a motor and gear ratio for a joint spec, and know what the ratio costs you.",
      steps: [
        {
          id: "motor-and-ratio",
          title: "Motors, gearboxes, and what the ratio buys",
          detail:
            "Every actuator decision downstream — control style, safety, feel — is set by the gear ratio you pick here. Get this lesson solid before spending money.",
          kind: "learn",
          lessons: ["motors-and-gearing"],
        },
        {
          id: "thermal-budget",
          title: "The thermal budget",
          detail:
            "Peak torque numbers on a datasheet are thermal fiction. Continuous torque is set by how fast the windings shed heat, and that is what your joint actually holds.",
          kind: "learn",
          lessons: ["thermal-and-power"],
        },
        {
          id: "spec-sheet",
          title: "Write the one-page spec",
          detail:
            "Torque, speed, backdrivability, bus voltage, and mass — committed to paper before any parts are ordered. The Katz thesis is the worked example of doing this well on a budget.",
          kind: "build",
          sources: [ref.katzActuator],
        },
      ],
    },
    {
      title: "Drive and sense",
      goal: "Commutate a brushless motor yourself and trust the numbers coming back from it.",
      steps: [
        {
          id: "drives",
          title: "Motor drives and power electronics",
          detail:
            "The driver is where commanded torque becomes phase current. Knowing what FOC actually computes tells you which faults are electrical and which are yours.",
          kind: "learn",
          lessons: ["motor-drives"],
        },
        {
          id: "sensing",
          title: "Encoders and signal hygiene",
          detail:
            "The control loop is only as honest as its measurements. Encoder choice and wiring discipline are cheaper than every debugging hour they save.",
          kind: "learn",
          lessons: ["encoders", "sensors-and-signals"],
        },
        {
          id: "first-spin",
          title: "Spin a motor under FOC",
          detail:
            "Take a hobby BLDC and a driver board and close the current loop. SimpleFOC if you want to see every line of the algorithm; ODrive or moteus if you want a bench tool you will keep using.",
          kind: "build",
          sources: [ref.simpleFoc, ref.odrive, ref.moteus],
        },
      ],
    },
    {
      title: "Close the loop",
      goal: "Hold a position stiffly, then hold a force gently, and know when each is right.",
      steps: [
        {
          id: "position-loop",
          title: "Position control with PID",
          detail:
            "The workhorse loop. Tuning it on real hardware teaches you what the gains mean physically — P is a spring, D is a damper, I is a slow-burning promise.",
          kind: "learn",
          lessons: ["pid-position-control"],
        },
        {
          id: "torque-control",
          title: "Torque and impedance control",
          detail:
            "This is why the gearbox lesson mattered. A backdrivable joint under impedance control can touch the world without breaking it — the whole point of building your own actuator.",
          kind: "learn",
          lessons: ["impedance-control"],
        },
        {
          id: "bench-tuning",
          title: "Tune both loops on the bench",
          detail:
            "Step responses, disturbance rejection, and a stall test with a thermometer on the windings. Log everything; the plots are your actuator's birth certificate.",
          kind: "build",
          sources: [ref.odrive],
        },
      ],
    },
    {
      title: "Make it a joint",
      goal: "Integrate motor, gearbox, encoder and driver into one unit that survives real use.",
      steps: [
        {
          id: "mechanics",
          title: "Mechanical design and tolerances",
          detail:
            "Bearings, preload, and where the flex goes. The difference between an actuator and a science-fair demo is mostly in this lesson.",
          kind: "learn",
          lessons: ["mechanical-design"],
        },
        {
          id: "bus-and-loop",
          title: "CAN and the real-time loop",
          detail:
            "A joint is only useful if a robot can talk to it at control rate. Budget the bus before you blame your gains.",
          kind: "learn",
          lessons: ["talking-to-hardware"],
        },
        {
          id: "reliability",
          title: "Failure modes",
          detail:
            "Every actuator eventually meets its rated torque plus ten percent. Decide now what breaks first and what the joint does when it happens.",
          kind: "learn",
          lessons: ["reliability"],
        },
        {
          id: "build-qdd",
          title: "Build the quasi-direct-drive joint",
          detail:
            "A single-stage planetary around a large-diameter motor, following the mini-cheetah recipe. CAD it, print or machine it, and assemble it with the encoder on the output.",
          kind: "build",
          sources: [ref.katzActuator, ref.freecad],
        },
        {
          id: "characterise",
          title: "Characterise the finished joint",
          detail:
            "Measure backlash, stiction, torque ripple, bandwidth, and thermal soak at continuous torque. If the numbers match the spec you wrote in stage one, you have built an actuator.",
          kind: "build",
          sources: [ref.katzActuator],
        },
      ],
    },
  ],
};
