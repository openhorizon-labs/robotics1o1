import type { Module } from "@/lib/types";
import { ref } from "./refs";

export const actuation: Module = {
  key: "actuation",
  title: "Actuation",
  job: "Making it move",
  level: "core",
  prereqs: ["dynamics", "mechatronics"],
  lessons: [
    {
      slug: "motors-and-gearing",
      title: "Motors, gearboxes, and backdrivability",
      minutes: 15,
      summary:
        "What actually produces torque, and what the gearbox trades away to get it.",
      body: [
        "A [[brushless motor]] makes modest torque at high speed. A gearbox trades that speed for torque by its ratio, and it is the single most consequential mechanical choice in an arm. High ratios buy strength and holding torque cheaply; they also multiply [[reflected inertia]] by the square of the ratio and add friction, and most gear types add backlash.",
        "Backdrivability is what you give up. A 100:1 [[harmonic drive]] means an external force at the tool barely turns the motor, so the arm cannot feel what it touches and cannot yield safely. [[Quasi-direct-drive]] designs use low ratios and larger motors to stay [[backdrivable]], which is why they dominate robots meant to work near people or to learn contact-rich tasks.",
      ],
      keyIdeas: [
        "Gear ratio N: torque ×N, speed ÷N, reflected inertia ×N².",
        "High ratio: strong and stiff, but [[stiction]], backlash, and no feel.",
        "Low ratio or quasi-direct-drive: [[backdrivable]] and safe on contact, needs bigger motors.",
        "Pick the ratio from the task's contact requirements, not just peak torque.",
      ],
      practice:
        "Find the gear ratio of a robot you know and decide whether it can feel a 5 N push.",
      sources: [ref.cs223a, ref.penn],
    },
    {
      slug: "encoders",
      title: "Encoders and joint sensing",
      minutes: 12,
      summary:
        "Knowing where the joints actually are, not where you told them to go.",
      body: [
        "Control needs measured position, and the measurement has structure worth knowing. [[incremental-encoder|Incremental encoders]] count ticks from wherever they powered on, so they need a homing routine before their numbers mean anything. [[absolute-encoder|Absolute encoders]] report a true angle immediately, at more cost. Many arms carry both — absolute on the output, incremental on the motor.",
        "Velocity is rarely measured; it is differentiated from position, which amplifies noise badly at high control rates. Filter it, or better, estimate position and velocity together with a model. And on a geared joint, the motor-side and output-side encoders disagree by the wind-up in the drivetrain — that disagreement is not error, it is a torque measurement.",
      ],
      keyIdeas: [
        "[[incremental-encoder|Incremental encoders]] need homing. [[absolute-encoder|Absolute encoders]] know their angle at power-on.",
        "Differentiated velocity is noisy. Filter or estimate; do not use it raw.",
        "Motor-side and joint-side readings differ by drivetrain deflection.",
        "Always handle encoder wrap-around across the ±π boundary.",
      ],
      practice:
        "Log a joint's position and its differentiated velocity, and look at the noise.",
      sources: [ref.cs223a, ref.mitStateEst],
    },
    {
      slug: "pid-position-control",
      title: "Position control with PID",
      minutes: 18,
      summary:
        "The loop that closes the gap between commanded and measured position.",
      body: [
        "PID is three terms on the error. Proportional pushes harder the further you are from target. Derivative resists rapid change and supplies damping. Integral accumulates persistent error and removes the steady-state offset that gravity or friction would otherwise leave. Tune P until it is responsive and oscillating, add D until the oscillation stops, then add the least I that clears the residual.",
        "The failure modes matter as much as the terms. [[Integral windup]] during a long saturation leaves a huge accumulated term that overshoots badly when the constraint releases — clamp it. Derivative taken on the error spikes whenever the setpoint steps, so take it on the measurement instead. And on an arm, feed gravity forward from the model rather than asking the integrator to rediscover it every cycle.",
      ],
      keyIdeas: [
        "P is stiffness, D is damping, I removes steady-state error.",
        "Clamp the integrator. Unclamped windup overshoots after saturation.",
        "Take the derivative on the measurement, not the error, to avoid setpoint kick.",
        "Feed forward gravity and known dynamics; let the loop handle the remainder.",
      ],
      practice:
        "Take a working PID loop, double the P gain, and describe what changes.",
      figure: "pid-response",
      sources: [ref.cs223a, ref.modernRobotics],
    },
    {
      slug: "impedance-control",
      title: "Torque and impedance control",
      minutes: 20,
      summary:
        "Commanding force instead of position, so the robot can touch things safely.",
      body: [
        "A stiff position controller told to move into a table will push until something breaks — it has no notion of contact, only of error. Torque control commands joint torques directly, so the tool applies a known force. [[Impedance control]] sits between the two: you command a target pose plus a stiffness and damping, and the arm behaves like a spring-damper attached to that target.",
        "This is what makes contact tasks possible. Inserting a peg, wiping a surface, and handing an object to a person all require yielding on contact, and a low-stiffness impedance controller yields by construction. It needs a decent dynamics model — [[gravity compensation]] at minimum — and a [[backdrivable]] or torque-sensing drivetrain, which is why the mechanics come first.",
      ],
      keyIdeas: [
        "Position control ignores contact. Torque control commands force directly.",
        "Impedance: command a pose plus stiffness and damping; the arm acts like a spring.",
        "Low stiffness for contact and human proximity, high for free-space accuracy.",
        "Requires gravity compensation and a [[backdrivable]] or torque-sensed joint.",
      ],
      practice:
        "Describe the stiffness you would want for wiping a table, and for drilling a hole.",
      sources: [ref.cs223a, ref.mitForce, ref.mitManip],
    },
    {
      slug: "talking-to-hardware",
      title: "Talking to the hardware",
      minutes: 14,
      summary:
        "CAN, [[real-time|real-time]] loops, and why your control rate keeps quietly dropping.",
      body: [
        "Most arm joints hang off a [[CAN bus]]: a small, robust, deterministic broadcast network with 8-byte frames and hard bandwidth limits. Every joint you add costs bus time. At 1 Mbit/s each joint at 1 kHz takes about a fifth of the bus, so three or four joints fill it; push past that and frames queue, latency grows, and the control loop starts missing deadlines in a way that looks exactly like a tuning problem.",
        "The loop must also be real-time on the host. A control thread that occasionally waits on garbage collection, a log write, or an interpreter lock produces [[jitter]] that the controller feels as noise. Keep the hot loop preemptible and non-allocating, and push everything else — logging, planning, perception — off it.",
      ],
      keyIdeas: [
        "CAN is broadcast, small-frame, deterministic, and easy to saturate.",
        "Bus load scales with joints × rate. Measure it before blaming your gains.",
        "Jitter in the control thread is indistinguishable from bad tuning.",
        "Never allocate, log, or block inside the loop.",
      ],
      practice:
        "Compute the [[CAN bus]] load for seven joints at 1 kHz with two frames each.",
      worked: {
        title: "Will the CAN bus carry your control loop?",
        goal: "Check bus load before blaming your gains for bad tracking.",
        steps: [
          { note: "A CAN frame carrying eight data bytes costs roughly 110 bits once identifier, checksum and framing are counted. Worst-case bit stuffing adds up to 24 more, so this is the optimistic case." },
          { math: String.raw`\text{bits per frame} \approx 110` },
          { note: "Each joint needs a command out and a state reply back: two frames per joint per cycle." },
          { math: String.raw`\text{frames per cycle} = 7 \text{ joints} \times 2 = 14` },
          { note: "At a 1 kHz control rate that is 14 000 frames every second." },
          { math: String.raw`\text{bits/s} = 14\,000 \times 110 = 1.54 \text{ Mbit/s}` },
          { note: "Compare against a 1 Mbit/s bus." },
          { math: String.raw`\text{load} = \frac{1.54}{1.00} = 154\%` },
        ],
        result: "Over capacity before any other traffic. Frames queue, latency drifts, and the loop misses deadlines — which on a scope looks exactly like a badly tuned controller. The fixes are a faster bus, fewer frames per joint, or a lower rate. Retuning is not one of them.",
        symbols: [
          { tex: String.raw`\text{bits/s, Mbit/s}`, say: "bits per second, megabits per second", means: "How many bits cross the bus each second. One megabit is a million bits." },
          { tex: String.raw`\text{kHz}`, say: "kilohertz", means: "A thousand times per second. A 1 kHz loop runs 1000 times a second." },
        ],
      },
      sources: [ref.penn, ref.lerobot],
    },
  ],
};
