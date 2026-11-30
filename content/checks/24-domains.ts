import type { ModuleChecks } from "@/lib/types";

export const domains: ModuleChecks = {
  "aerial-robotics": [
    {
      prompt: "Why must a quadrotor tilt before it can move sideways?",
      options: [
        "Tilting reduces drag on the frame enough for the vehicle to start moving sideways",
        "It has four actuators for six degrees of freedom, so it cannot push sideways directly",
        "Its attitude loop is too slow to hold it level while the position loop moves it",
      ],
      answer: 1,
      why: "A quadrotor is underactuated. Position and attitude are coupled, so lateral motion comes from pointing thrust sideways.",
    },
    {
      prompt: "Why does a quadrotor's attitude loop run at hundreds of hertz inside a slower position loop?",
      options: [
        "Position sensors update faster than attitude sensors, so attitude must catch up",
        "Position matters less than attitude for most tasks",
        "The vehicle is unstable and its time constants are short",
      ],
      answer: 2,
      why: "Control is nested, and the inner loop must be fast because the vehicle is unstable and reacts quickly.",
    },
    {
      prompt: "What does differential flatness give a quadrotor planner?",
      options: [
        "Motor commands follow from a smooth position and yaw path",
        "The inner attitude loop is no longer needed at all",
        "Thrust no longer depends on battery voltage or air density",
        "Energy can be left out of the planning problem",
      ],
      answer: 0,
      why: "The full state and all four inputs are functions of the position and yaw trajectory and their derivatives, so planning becomes smooth curve design, often minimising snap.",
    },
  ],
  "marine-robotics": [
    {
      prompt: "An underwater vehicle cannot use GPS below the surface. What does it localise with instead?",
      options: [
        "Radio beacons placed on the seabed around the work site",
        "Satellite fixes relayed down from a surface buoy over a radio link",
        "Camera-based mapping of the open water around the vehicle",
        "Acoustic beacons, Doppler velocity logs and inertial navigation",
      ],
      answer: 3,
      why: "Water blocks GPS and useful radio, so localisation runs on acoustics and dead reckoning.",
    },
    {
      prompt: "Accelerating an underwater vehicle feels like pushing something heavier than the vehicle itself. Why?",
      options: [
        "It also has to accelerate the water around it",
        "Buoyancy pulls the vehicle upward, working against the thrusters",
        "Water pressure compresses the hull and makes the vehicle denser",
      ],
      answer: 0,
      why: "This is added mass. It effectively increases inertia, and does so differently in different directions.",
    },
    {
      prompt: "A steady current flows across a vehicle's planned route. How does the lesson say the planner should treat it?",
      options: [
        "As random noise for the low-level controller to reject",
        "As a persistent disturbance to plan around, since fighting it can waste energy",
        "As irrelevant, as long as the vehicle is fast enough",
      ],
      answer: 1,
      why: "Currents are persistent, not random, and fighting one directly can cost more energy than routing around it.",
    },
  ],
  "space-robotics": [
    {
      prompt: "A free-floating satellite swings its arm through 90 degrees. What happens to the satellite's body?",
      options: [
        "Nothing, because the arm's motors are mounted inside the satellite itself",
        "It moves only if the thrusters fire",
        "It rotates in reaction, because angular momentum is conserved",
      ],
      answer: 2,
      why: "With no fixed base, every joint motion makes the base react. The generalised Jacobian includes that reaction.",
    },
    {
      prompt: "What is reaction-null planning used for?",
      options: [
        "Cancelling the communication delay to the ground",
        "Moving the arm while barely disturbing the base",
        "Timing thruster firings to hold the spacecraft in place",
        "Shielding onboard computers from radiation",
      ],
      answer: 1,
      why: "It uses the arm's redundancy to pick paths that disturb the spacecraft's base as little as possible.",
    },
    {
      prompt: "A robot working far from Earth meets a situation its plan did not cover. Why must it largely handle this alone?",
      options: [
        "The delay rules out real-time teleoperation",
        "Its onboard computers are more powerful than those on the ground",
        "It can be repaired easily if it gets things wrong",
        "Radiation blocks all communication with Earth",
      ],
      answer: 0,
      why: "The round trip is too long to steer it live, so supervised autonomy is the workable model. The robot handles contingencies itself and reports back.",
    },
  ],
  "surgical-robotics": [
    {
      prompt: "In minimally invasive surgery, what is the remote centre of motion?",
      options: [
        "The surgeon's console, placed away from the patient",
        "The tip of the instrument",
        "The centre of the robot's base",
        "The incision point the instruments pivot about",
      ],
      answer: 3,
      why: "Instruments enter through a small incision, so the mechanism must rotate about that fixed point, either by linkage geometry or by software constraint.",
    },
    {
      prompt: "A surgical robot's joint encoders imply one tip position, but the real tip is somewhere else. What explains this?",
      options: [
        "Encoders cannot be sterilised, so they are left off the instrument",
        "The instruments are long, thin and compliant, so they bend away from where the joints say",
        "The remote centre of motion moves the tip without moving the joints",
      ],
      answer: 1,
      why: "Long compliant instruments break the assumption that joint readings give the tip position.",
    },
    {
      prompt: "Why does a CT scan taken before surgery stop being an accurate map once surgery begins?",
      options: [
        "CT images lose resolution once they are loaded into the robot's planning system",
        "The robot's encoders drift steadily during a long operation",
        "Tissue moves with breathing and heartbeat, and shifts when cut",
      ],
      answer: 2,
      why: "The workspace deforms, so registration between image and patient must be maintained continuously, not set once.",
    },
  ],
};
