import type { ModuleChecks } from "@/lib/types";

export const mechatronics: ModuleChecks = {
  "mechanical-design": [
    {
      prompt: "A link bends slightly under load, between the joint encoder and the tool. Why can no amount of gain tuning remove the resulting error?",
      options: [
        "The bending is downstream of the encoder, so the controller never sees it",
        "Higher gains always make a robot arm unstable, whatever its build",
        "The encoder's resolution is too coarse to see such small errors",
        "The bending is really backlash hiding inside the gearbox",
      ],
      answer: 0,
      why: "Control can only correct what it measures. Compliance between the encoder and the tool happens after the measurement, so it is invisible to the loop.",
    },
    {
      prompt: "A robot's first resonance is at 30 Hz. Roughly what is the most control bandwidth you should aim for?",
      options: ["About 3 Hz", "About 10 Hz", "About 30 Hz", "About 90 Hz"],
      answer: 1,
      why: "The first resonance caps bandwidth at roughly a third of its frequency. Push faster and you excite the structure rather than command it.",
    },
    {
      prompt: "A robot returns to the same spot to within 0.02 mm every time, but that spot is 1 mm from where it was told to go. How does the lesson describe this?",
      options: [
        "Poor repeatability but good accuracy",
        "A resonance problem, fixed by a lower bandwidth",
        "Good repeatability but poor absolute accuracy",
      ],
      answer: 2,
      why: "Repeatability is returning to the same place; accuracy is that place being the commanded one. Tolerances stacking along the chain hurt accuracy, and calibration recovers much of it.",
    },
  ],
  "motor-drives": [
    {
      prompt: "To control a brushless motor's torque, what does field-oriented control regulate?",
      options: [
        "The bus voltage",
        "The phase currents",
        "The rotor speed",
        "The rotor position",
      ],
      answer: 1,
      why: "Field-oriented control regulates the current component that produces torque. Torque control is therefore current control.",
    },
    {
      prompt: "A motor cannot reach its rated top speed when run from a lower-voltage supply. What explains this?",
      options: [
        "Back-EMF grows with speed, so bus voltage caps the speed",
        "The current limit caps speed, and current falls with voltage",
        "Commutation stops working below the rated voltage",
        "Regeneration is draining energy out of the bus",
      ],
      answer: 0,
      why: "Back-EMF rises with speed, and the bus voltage must overcome it. So bus voltage limits speed, while current limits torque.",
    },
    {
      prompt: "During hard braking, an arm's drive bus voltage climbs until the drive faults. What is happening?",
      options: [
        "The motor has overheated from holding current",
        "The rotor-angle sensor has slipped out of alignment",
        "The current limit has been reached on that joint",
        "The slowing arm is pumping energy back into the bus",
      ],
      answer: 3,
      why: "A decelerating arm regenerates energy into the bus. Without somewhere for it to go, the voltage rises until something protests.",
    },
  ],
  "sensors-and-signals": [
    {
      prompt: "A sensor signal gets noisy whenever a nearby motor drive is running. Where does the lesson say to look first?",
      options: [
        "Replace the sensor with a more precise model",
        "Grounding, shielding and cable routing",
        "A higher-order digital filter in software",
      ],
      answer: 1,
      why: "Most sensor noise on a robot is a wiring problem, not a sensor problem. Grounding, shielding and routing are the fixes.",
    },
    {
      prompt: "You add a heavy digital low-pass filter to a signal used inside a control loop. What cost does the lesson warn about?",
      options: [
        "Phase lag, which eats stability margin",
        "Aliasing of the high frequencies",
        "Extra noise picked up on the cable",
        "A higher motor bus voltage",
      ],
      answer: 0,
      why: "Digital filters add phase lag. Inside a control loop that reduces stability margin, so filtering is never free.",
    },
    {
      prompt: "A sensor sampled at 1 kHz shows a slow wobble that is really a 900 Hz vibration folded down. How do you prevent it?",
      options: [
        "Filter the recorded data digitally afterwards",
        "Lower the sample rate until the wobble goes away",
        "Fit an analogue filter before the converter",
      ],
      answer: 2,
      why: "Above half the sample rate, frequencies fold down irreversibly. Once folded the information is gone, so only an analogue filter before sampling fixes it.",
    },
  ],
  "thermal-and-power": [
    {
      prompt: "You double the torque a motor produces. Roughly what happens to its resistive heating?",
      options: [
        "It stays the same",
        "It doubles",
        "It triples",
        "It quadruples",
      ],
      answer: 3,
      why: "Torque costs current, and resistive loss grows with the square of current. Doubling torque quadruples the heat.",
    },
    {
      prompt: "An arm holds a heavy part perfectly still for several minutes, and its shoulder motor gets hot. Why, if no work is being done?",
      options: [
        "Holding torque still needs current, and current makes heat",
        "The encoder draws more power when the joint is still",
        "Regenerated energy is warming the power bus",
        "Static friction in the joint is turning into heat",
      ],
      answer: 0,
      why: "Holding a load still does no mechanical work, but the torque still costs current, and current means resistive heating.",
    },
    {
      prompt: "A robot's learned policy misbehaves now and then with no software change, and its onboard GPU runs warm. What chain does the lesson describe?",
      options: [
        "Heat slowly corrupts the weights of the policy",
        "The GPU throttles, inference slows, and the loop rate drops",
        "Warm air raises the battery voltage past its limit",
      ],
      answer: 1,
      why: "A warm GPU quietly lowers its clock speed. Inference takes longer, the control loop's effective rate drops, and behaviour turns intermittently bad.",
    },
  ],
  reliability: [
    {
      prompt: "A robot running a learned policy has slowly been failing more grasps over several weeks. What does the lesson warn you might wrongly conclude?",
      options: [
        "That the model has regressed, when the machine is wearing",
        "That the gripper is worn, when the model has regressed",
        "That a sensor is aliasing, when the cable is loose",
      ],
      answer: 0,
      why: "Gradual mechanical wear shows up first as a falling success rate, which is easily misread as a model regression and debugged in the wrong place.",
    },
    {
      prompt: "Which set of measurements gives you the machine-health baseline the lesson describes?",
      options: [
        "The task success rate, tracked on its own over time",
        "Validation loss of the policy on held-out data",
        "Current on a fixed motion, joint temperatures, and a repeatability probe",
      ],
      answer: 2,
      why: "Measuring the machine, not just the task, gives a baseline that drifts before anything breaks.",
    },
    {
      prompt: "When should you record that mechanical baseline?",
      options: [
        "Right after the first failure",
        "While the robot is known to be good",
        "Only once the success rate starts to fall",
        "Only during scheduled maintenance",
      ],
      answer: 1,
      why: "The baseline must be set while the robot is known good, so later drift shows up against it.",
    },
  ],
};
