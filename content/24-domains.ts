import type { Module } from "@/lib/types";
import { ref } from "./refs";

export const domains: Module = {
  key: "domains",
  title: "Domains",
  job: "What changes when the medium changes",
  level: "frontier",
  prereqs: ["estimation", "optimal-control"],
  lessons: [
    {
      slug: "aerial-robotics",
      title: "Aerial robotics",
      minutes: 18,
      summary:
        "[[Underactuated]], fast, and unforgiving — the domain where control theory earns its keep.",
      body: [
        "A quadrotor has four actuators and six [[degrees of freedom]], so it cannot translate without tilting: position and attitude are coupled by construction, and lateral motion is achieved by pointing thrust sideways. Control is therefore nested — a fast inner attitude loop running at hundreds of hertz inside a slower position loop — and the inner loop must be fast because the vehicle is unstable and its time constants are short.",
        "The property that makes elegant control possible is [[differential flatness]]: the entire state and all four inputs can be written as functions of the position and yaw trajectory and their derivatives. Planning reduces to choosing a smooth path in four variables, typically by minimizing snap, and the required motor commands follow analytically. What punishes you instead is the physics of the medium — thrust falls with air density and battery voltage, ground and ceiling effects change lift near surfaces, and endurance is measured in minutes, making energy a first-class planning constraint rather than an afterthought.",
      ],
      keyIdeas: [
        "Four inputs, six DOF: translation requires tilting. Position and attitude are coupled.",
        "Nested control — fast attitude loop inside a slower position loop.",
        "Differential flatness turns trajectory generation into smooth curve design.",
        "Energy is a hard constraint; flight time is minutes, not hours.",
      ],
      practice:
        "Explain why a quadrotor must tilt before it can move sideways.",
      sources: [ref.penn, ref.mitUnder, ref.cs287],
    },
    {
      slug: "marine-robotics",
      title: "Underwater and marine robotics",
      minutes: 16,
      summary:
        "Where GPS does not reach and the medium fights back.",
      body: [
        "Water blocks the electromagnetic spectrum you normally rely on. No GPS below the surface, no useful radio, so localization runs on acoustics and [[dead reckoning]]: Doppler velocity logs measuring speed over the seabed, inertial navigation, and acoustic beacons. Acoustic communication is low-bandwidth and high-latency by the physics of sound in water, which forces genuine onboard autonomy rather than remote operation.",
        "The dynamics differ too. [[Added mass]] means accelerating the vehicle also accelerates surrounding water, effectively increasing inertia in a direction-dependent way; drag is substantial and nonlinear; buoyancy and its offset from the centre of mass provide passive righting that is helpful for stability and awkward for agility. Currents act as persistent disturbances that a path planner must treat as part of the problem rather than as noise, since fighting a current directly can consume more energy than routing around it.",
      ],
      keyIdeas: [
        "No GPS or radio underwater — acoustics, DVL, and inertial navigation instead.",
        "Acoustic links are slow and low-bandwidth, forcing real onboard autonomy.",
        "Added mass and nonlinear drag dominate the dynamics.",
        "Currents are persistent disturbances to plan around, not noise to reject.",
      ],
      practice:
        "Estimate dead-reckoning drift over an hour at 1% of distance travelled.",
      sources: [ref.penn, ref.cs287],
    },
    {
      slug: "space-robotics",
      title: "Space robotics",
      minutes: 16,
      summary:
        "No ground to push against, no second chances, and a long round trip.",
      body: [
        "A free-flying manipulator has no fixed base, so moving the arm rotates the spacecraft — angular momentum is conserved and the base reacts to every joint motion. Kinematics must therefore account for base motion, and the generalized [[Jacobian]] relating joint rates to end-effector motion includes the reaction. [[Reaction-null]] planning exploits the redundancy to move the arm along paths that disturb the base as little as possible.",
        "Everything else follows from the environment and the stakes. Communication latency makes real-time teleoperation awkward at the Moon (about 2.6 seconds round trip) and impossible at Mars (6 to 44 minutes), so supervised autonomy is the workable model — the robot must handle contingencies alone and report. Hardware must survive vacuum, radiation, and extreme thermal cycling, which caps available compute far below terrestrial norms and forces conservatism. And there is no maintenance: reliability engineering and extensive ground rehearsal replace the iterate-on-hardware loop that terrestrial robotics takes for granted.",
      ],
      keyIdeas: [
        "Free-floating base: arm motion rotates the spacecraft; momentum is conserved.",
        "The generalized Jacobian includes base reaction; plan to minimize disturbance.",
        "Latency rules out teleoperation — supervised autonomy is mandatory.",
        "Radiation-tolerant compute is limited, and there is no repair.",
      ],
      practice:
        "Describe what happens to a free-floating satellite when its arm swings 90 degrees.",
      sources: [ref.penn, ref.cs287, ref.modernRobotics],
    },
    {
      slug: "surgical-robotics",
      title: "Medical and surgical robotics",
      minutes: 18,
      summary:
        "Millimetre accuracy on deformable tissue, with a human responsible for the outcome.",
      body: [
        "Minimally invasive surgery imposes a remote centre of motion: instruments must pivot about the incision point, so the mechanism is constrained to rotate about a fixed point in space, achieved either by linkage geometry or by software constraint. The instruments themselves are long, thin, and compliant, so tip position is not what the joint [[encoder|encoders]] imply, and force feedback is largely lost, so on most clinical systems, which are teleoperated, the surgeon relies on vision to infer contact.",
        "The deeper difficulty is that the workspace deforms. Tissue moves with respiration and heartbeat, shifts when cut, and does not match the preoperative scan the plan was built on, so registration between image and patient must be maintained continuously rather than established once. Autonomy in this domain is consequently narrow and supervised — camera positioning, tremor filtering, motion scaling, and suturing subtasks — under regulatory approval regimes that require evidence at a standard far beyond what a benchmark success rate provides.",
      ],
      keyIdeas: [
        "Remote centre of motion constrains instruments to pivot at the incision.",
        "Long compliant instruments break the encoder-to-tip assumption; force feedback is poor.",
        "Tissue deforms continuously — registration is ongoing, not one-time.",
        "Autonomy is narrow and supervised; regulatory evidence standards are high.",
      ],
      practice:
        "Explain why a preoperative CT scan stops being an accurate map once surgery begins.",
      sources: [ref.penn, ref.mitManip, ref.hriCourse],
    },
  ],
};
