import type { ModuleChecks } from "@/lib/types";

export const actuation: ModuleChecks = {
  "motors-and-gearing": [
    {
      prompt: "A joint uses a 10:1 gearbox. By how much does the gearbox multiply the motor's reflected inertia?",
      options: ["10 times", "100 times", "It divides it by 10", "It leaves it unchanged"],
      answer: 1,
      why: "Reflected inertia grows with the square of the gear ratio, so a 10:1 gearbox multiplies it by 100.",
    },
    {
      prompt: "Why do robots built to work near people often use quasi-direct-drive actuators?",
      options: [
        "They hold heavy loads with the least motor current",
        "They let the arm use smaller, lighter motors",
        "Low ratios keep them backdrivable, so they feel contact and yield",
        "Their gearboxes have no friction at all",
      ],
      answer: 2,
      why: "Quasi-direct-drive uses low ratios and bigger motors to stay backdrivable. The arm can then feel what it touches and yield safely.",
    },
    {
      prompt: "Someone pushes on the tool of an arm with a 100:1 harmonic drive in each joint. What does the lesson say happens?",
      options: [
        "The motors barely turn, so the arm cannot feel the push or yield",
        "The arm gives way smoothly, much like a soft spring would",
        "The motors spin freely and the arm drifts off with the push",
      ],
      answer: 0,
      why: "With a high ratio, an external force at the tool barely turns the motor. The arm cannot feel what it touches and cannot yield safely.",
    },
  ],
  encoders: [
    {
      prompt: "A robot with only incremental encoders has just powered on. What must happen before its joint readings mean anything?",
      options: [
        "Nothing, as they report a true angle at once",
        "A homing routine",
        "A recalibration of the motor drive",
      ],
      answer: 1,
      why: "Incremental encoders count ticks from wherever they powered on. They need homing before their numbers mean anything.",
    },
    {
      prompt: "Velocity worked out by differentiating encoder position at a high control rate looks very noisy. What does the lesson recommend?",
      options: [
        "Use it raw, since the noise averages out over time",
        "Swap the incremental encoders for absolute ones",
        "Run the control loop faster so the noise shrinks",
        "Filter it, or estimate position and velocity with a model",
      ],
      answer: 3,
      why: "Differentiating position amplifies noise, badly at high rates. Filter it, or better, estimate position and velocity together with a model.",
    },
    {
      prompt: "On a geared joint under load, the motor-side and output-side encoders disagree slightly. What is that disagreement?",
      options: [
        "Drivetrain wind-up, which works as a torque measurement",
        "A faulty encoder on one side that needs replacing",
        "Rounding error in the counts that should be filtered out",
      ],
      answer: 0,
      why: "The two readings differ by the wind-up in the drivetrain. That is not error; it is a torque measurement.",
    },
  ],
  "pid-position-control": [
    {
      prompt: "An arm holding a payload settles slightly below its target and stays there. Which PID term removes that steady offset?",
      options: ["Proportional", "Derivative", "Integral"],
      answer: 2,
      why: "The integral term accumulates persistent error and removes the steady-state offset that gravity or friction would leave.",
    },
    {
      prompt: "A joint is held against a hard stop for several seconds. When it is released it overshoots badly. What is the cause and the fix?",
      options: [
        "Too much derivative; reduce the D gain",
        "Integral windup; clamp the integrator",
        "Setpoint kick; take the derivative on the measurement",
        "Too little P; double the proportional gain",
      ],
      answer: 1,
      why: "During a long saturation the integrator builds up a huge term, which overshoots when the constraint releases. Clamp it.",
    },
    {
      prompt: "Every time the target position steps, the motor command spikes for one cycle. What does the lesson suggest?",
      options: [
        "Take the derivative on the measurement, not the error",
        "Clamp the integrator more tightly so it cannot spike",
        "Raise the integral gain so it absorbs the step",
      ],
      answer: 0,
      why: "Derivative taken on the error spikes whenever the setpoint steps. Taking it on the measurement avoids that kick.",
    },
  ],
  "impedance-control": [
    {
      prompt: "A stiff position controller is told to move the tool 5 cm past the surface of a table. What happens?",
      options: [
        "It stops gently as soon as it touches the table",
        "It senses the contact and switches to force control",
        "It keeps pushing, since it only sees position error",
        "It gives way like a spring once it meets the table",
      ],
      answer: 2,
      why: "A stiff position controller has no notion of contact, only of error. It will push until something breaks.",
    },
    {
      prompt: "With impedance control you choose a stiffness. Which choice matches the lesson?",
      options: [
        "High for wiping a table beside a person, low for accurate free-space moves",
        "Low for wiping a table beside a person, high for accurate free-space moves",
        "High for both, so the arm stays accurate everywhere",
      ],
      answer: 1,
      why: "Low stiffness yields on contact and near people. High stiffness suits accurate motion in free space.",
    },
    {
      prompt: "What does the lesson say an arm needs before impedance control will work well?",
      options: [
        "Gravity compensation, and a backdrivable or torque-sensed drivetrain",
        "A high gear ratio with a stiff position loop running underneath",
        "Absolute encoders on every joint and a faster CAN bus",
        "A large integral gain, with derivative taken on the error",
      ],
      answer: 0,
      why: "Impedance control needs a decent dynamics model, with gravity compensation at minimum, and a drivetrain that is backdrivable or senses torque.",
    },
  ],
  "talking-to-hardware": [
    {
      prompt: "A seven-joint arm tracks badly and retuning does not help. Its 1 Mbit/s CAN bus carries two frames per joint at 1 kHz. What is the best explanation?",
      options: [
        "The gains are still wrong, so keep retuning until it tracks",
        "The bus is over capacity, so frames queue and deadlines slip",
        "The encoders lose their count and need homing between moves",
        "Each CAN frame is too large to hold a joint command",
      ],
      answer: 1,
      why: "Seven joints, two frames each, at 1 kHz needs about 1.54 Mbit/s, which is 154% of the bus. Frames queue and the loop misses deadlines, which looks like bad tuning.",
    },
    {
      prompt: "A control thread sometimes waits on garbage collection or a log write. How does the controller experience this?",
      options: [
        "It does not notice, as the pauses are short",
        "As error frames on the CAN bus",
        "As a steady but lower loop rate",
        "As jitter, which looks just like bad tuning",
      ],
      answer: 3,
      why: "Occasional waits in the control thread produce jitter. The controller feels it as noise, and it is indistinguishable from bad tuning.",
    },
    {
      prompt: "Where should logging, planning and perception run relative to the control loop?",
      options: [
        "Off the loop, so the loop never waits on them",
        "Inside the loop, so everything shares one clock",
        "Inside the loop, but only every tenth cycle",
      ],
      answer: 0,
      why: "Keep the hot loop preemptible and non-allocating. Never allocate, log or block inside it; push everything else off it.",
    },
  ],
};
