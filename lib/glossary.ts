/**
 * Plain-English definitions for the technical vocabulary used in lessons.
 *
 * Lesson text marks a term as [[Jacobian]] or [[jacobian|the Jacobian matrix]].
 * The lookup key is the term lowercased with non-alphanumerics collapsed, so
 * "Denavit-Hartenberg" and "denavit hartenberg" resolve to the same entry.
 *
 * Definitions are one or two sentences and must stand alone — a reader hovers
 * because they do not know the word, so the definition cannot lean on it.
 */

export function key(term: string) {
  return term
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim()
    .replace(/\s+/g, "-");
}

const entries: Record<string, string> = {
  // ── Mathematics ────────────────────────────────────────────────────────
  "rank":
    "The number of independent directions a matrix can actually produce. If a matrix has less rank than it has rows, some direction is unreachable.",
  "null-space":
    "The set of inputs that produce no output at all. For a robot arm, joint motions in the null space move the joints but leave the hand exactly where it is.",
  "least-squares":
    "A way of finding the best-fitting answer when you have more measurements than unknowns and they disagree slightly. It picks the answer that minimises total squared error.",
  "svd":
    "Singular value decomposition. It splits a matrix into a rotation, a set of stretch factors, and another rotation, which shows exactly how much the matrix stretches or squashes each direction.",
  "singular-value":
    "One of the stretch factors from an SVD. A very small singular value means the matrix nearly collapses that direction, which is a warning sign.",
  "eigenvalue":
    "A number describing how much a matrix stretches one of its own special directions. Eigenvalues decide whether a system settles down or blows up over time.",
  "pseudoinverse":
    "A stand-in for the inverse of a matrix that is not square or not invertible. It gives the least-squares best answer instead of an exact one.",
  "condition-number":
    "The ratio between the largest and smallest stretch factor of a matrix. A huge condition number means the matrix is close to losing a direction and results will be unreliable.",
  "bayes-rule":
    "The formula for updating a belief when new evidence arrives. It combines what you believed before with how likely the new measurement was.",
  "gaussian":
    "A bell-curve probability distribution, described entirely by its centre and its spread. It stays a bell curve when passed through straight-line maths, which makes it convenient.",
  "covariance":
    "A description of uncertainty that captures both how unsure you are and in which directions. Picture an ellipse rather than a single error number.",
  "prior":
    "What you believed before seeing the new measurement.",
  "posterior":
    "What you believe after combining your prior belief with a new measurement.",
  "likelihood":
    "How probable the measurement you just got would be, assuming some particular state were true.",
  "convex":
    "Bowl-shaped. A convex problem has exactly one lowest point, so a solver finds it reliably and quickly no matter where it starts.",
  "non-convex":
    "A problem with many separate valleys. A solver settles in whichever valley is nearest its starting guess, so the answer depends on where you begin.",
  "quadratic-program":
    "An optimisation problem with a bowl-shaped cost and straight-line constraints. Solvers handle these fast enough to run inside a robot's control loop, so robot controllers are usually written as one.",
  "kkt-conditions":
    "Karush-Kuhn-Tucker conditions. The set of equations describing what the best answer looks like when constraints are actively pushing back on it.",
  "lagrange-multiplier":
    "A number that measures how hard a constraint is pushing at the optimum. In robotics it is often literally a contact force.",
  "duality":
    "The idea that every optimisation problem has a mirror-image problem whose solution bounds the original. It is where the physical meaning of multipliers comes from.",
  "explicit-euler":
    "The simplest way to step a simulation forward in time. It is easy to code and it quietly adds energy to anything that oscillates.",
  "symplectic-integrator":
    "A simulation stepping method built to conserve energy properly, so simulated swinging things do not gain amplitude out of nowhere.",
  "stiff":
    "A system that mixes very fast and very slow motion together. Stiff systems force explicit simulators into tiny steps, and contact makes robots stiff.",
  "linearization":
    "Replacing curved behaviour with a straight-line approximation that is accurate near one operating point and gets worse as you move away from it.",
  "lie-group":
    "A set of transformations, such as all possible rotations, that forms a smooth curved surface rather than a flat space. You cannot simply add two of its elements.",
  "so-3":
    "The set of all 3D rotations. It is a curved space, which is why rotations cannot be added or averaged like ordinary numbers.",
  "se-3":
    "The set of all rigid motions in 3D, meaning every combination of a rotation and a translation.",
  "lie-algebra":
    "The flat space that sits alongside a curved Lie group. For rotations it is simply angular velocity, and in it ordinary addition works normally.",
  "exponential-map":
    "The function that turns a spin rate into the rotation it produces. It moves you from the flat space onto the curved space of valid rotations.",
  "backpropagation":
    "The chain rule from calculus, applied efficiently, to work out how each weight in a neural network should change. It is what makes training possible.",
  "transformer":
    "A neural network design built around attention, which lets it weigh which parts of its input matter most. Modern language and robot AI models are transformers.",
  "attention":
    "A mechanism that lets a network decide which parts of its input are relevant to each part of its output, rather than treating everything equally.",
  "distribution-shift":
    "When the data a model sees while running no longer resembles the data it was trained on. Performance degrades with no error message.",

  // ── Frames and kinematics ──────────────────────────────────────────────
  "frame":
    "A reference point and set of axes that measurements are taken from. The same object has different coordinates in different frames.",
  "rotation-matrix":
    "A 3×3 grid of numbers describing an orientation. Two rotations combine by multiplying their matrices.",
  "euler-angles":
    "Three angles, such as roll, pitch and yaw, describing an orientation. Easy for humans to read, but the order matters and they break down at certain angles.",
  "gimbal-lock":
    "An orientation where two of your three rotation axes line up, so you lose the ability to turn in one direction. A known failure of Euler angles.",
  "quaternion":
    "A four-number way of writing a rotation. Unreadable by eye, but it never suffers gimbal lock and blends smoothly between orientations.",
  "slerp":
    "Spherical linear interpolation. The correct way to blend smoothly between two orientations, following the shortest path around the sphere of rotations.",
  "homogeneous-transform":
    "A 4×4 matrix that packs a rotation and a translation together, so a turn and a move apply in one step and in the right order.",
  "tf":
    "The transform system in ROS. It tracks how every frame on a robot relates to every other, and how those relationships change over time.",
  "degrees-of-freedom":
    "The number of independent ways something can move. A free object in 3D has six: three to position it and three to orient it.",
  "revolute-joint": "A joint that rotates, like an elbow or a hinge.",
  "prismatic-joint": "A joint that slides in a straight line, like a drawer.",
  "redundant":
    "Having more joints than strictly needed for the task, so many different joint settings reach the same hand pose. The spare freedom can be spent avoiding obstacles.",
  "forward-kinematics":
    "Working out where the robot's hand is, given the joint angles. There is always exactly one answer.",
  "inverse-kinematics":
    "Working out what joint angles put the hand at a wanted pose. There may be no answer, one, several, or infinitely many.",
  "denavit-hartenberg":
    "A classical convention for describing each joint of an arm with four numbers instead of six. Two incompatible versions exist, so papers must say which they use.",
  "urdf":
    "Unified Robot Description Format. An XML file listing a robot's parts, joints, limits and weights, used as the single shared description by simulators and planners.",
  "jacobian":
    "The matrix that converts joint speeds into hand speed. Transposed, the same matrix converts a force at the hand into the joint torques needed to produce it.",
  "twist": "A combined description of how something is moving: its straight-line velocity and its rotation rate together.",
  "wrench": "A combined description of a push and a twist applied at a point: force and torque together.",
  "singularity":
    "A pose where the robot loses the ability to move in some direction no matter what the joints do. Joint speeds needed near one shoot toward infinity.",
  "damped-least-squares":
    "A way of solving inverse kinematics that deliberately takes smaller, safer steps near a singularity, trading exactness for not blowing up.",
  "manipulability":
    "A measure of how freely an arm can move in every direction from its current pose. It drops toward zero as the arm approaches a singularity.",
  "spherical-wrist":
    "A wrist whose last three joint axes all cross at one point. This special geometry is what makes an exact inverse-kinematics formula possible.",

  // ── Dynamics ───────────────────────────────────────────────────────────
  "equations-of-motion":
    "The equation linking a robot's accelerations to the forces needed to produce them. For a rigid robot it is M(q)q̈ + C(q,q̇)q̇ + g(q) = τ.",
  "mass-matrix":
    "Written M(q). It describes how hard the robot is to accelerate, and it changes with pose: an outstretched arm is far harder to swing than a folded one.",
  "coriolis":
    "Forces that appear only when the robot is already moving, caused by one moving part affecting another. They grow with the square of speed.",
  "centrifugal":
    "The outward force felt by something being swung in a curve. In robot dynamics it is grouped with the Coriolis terms.",
  "lagrangian":
    "An energy-based method for deriving equations of motion: write kinetic energy minus potential energy, then turn a standard mathematical crank.",
  "euler-lagrange":
    "The standard equation applied to the Lagrangian to produce a system's equations of motion.",
  "newton-euler":
    "A method that derives dynamics by passing velocities outward from base to tip, then forces back inward. Its cost grows only linearly with joint count, so it is fast enough for real control.",
  "inverse-dynamics":
    "Working backwards from a wanted acceleration to the joint torques that would produce it.",
  "computed-torque":
    "A control method that uses the robot's model to cancel gravity, inertia and Coriolis effects in advance, leaving the feedback loop a much simpler system to handle.",
  "gravity-compensation":
    "Continuously applying exactly the torque needed to hold the robot's own weight, so the controller only has to deal with the task itself.",
  "inertia-tensor":
    "The 3×3 description of how mass is distributed within a single rigid part, which decides how it resists being spun about each axis.",
  "coulomb-friction":
    "The simple model of sliding friction, where resisting force does not depend on speed. It jumps abruptly at zero velocity, which is awkward for simulators.",
  "stiction":
    "Static friction. It takes more force to start something sliding than to keep it sliding, which is why heavy objects lurch when they finally give way.",
  "complementarity":
    "The mathematical statement that a surface either pushes with zero force while separated, or touches with a force. Only one can be non-zero, which makes contact hard to solve.",
  "rigid-body":
    "An idealised object that never bends or squashes. Most robot maths assumes this, and real compliance is where the model breaks down.",

  // ── Mechatronics and actuation ─────────────────────────────────────────
  "backdrivable":
    "A joint you can push and move by hand. Backdrivable robots can feel what they touch and yield safely; heavily geared ones cannot.",
  "reflected-inertia":
    "How heavy the motor feels the load to be, seen through the gearbox. It grows with the square of the gear ratio, so high gearing makes the joint sluggish to reverse.",
  "backlash":
    "Slack in a gearbox, so a joint moves slightly before the gears re-engage. It makes position error depend on which direction you approached from.",
  "harmonic-drive":
    "A compact gearbox giving very high reduction with almost no backlash. Common in robot arms, and it makes the joint effectively impossible to backdrive.",
  "quasi-direct-drive":
    "A design using a large motor with only light gearing, so the joint stays backdrivable and can sense contact. Common in robots meant to work near people.",
  "brushless-motor":
    "An electric motor with no physical contacts, switched electronically instead. Efficient and long-lived, but it needs a driver that knows the rotor angle.",
  "field-oriented-control":
    "The standard way of driving a brushless motor. It splits the current into a part that makes torque and a part that does not, then regulates each separately.",
  "commutation":
    "Switching current between motor windings at the right rotor angle so torque keeps being produced. Get the angle wrong and you lose torque directly.",
  "back-emf":
    "The voltage a spinning motor generates against its own supply. It rises with speed, which is why bus voltage sets a robot's top speed.",
  "encoder":
    "The sensor that measures how far a joint has turned.",
  "incremental-encoder":
    "An encoder that counts steps from wherever it powered on, so the robot must run a homing routine before its readings mean anything.",
  "absolute-encoder":
    "An encoder that reports the true joint angle the instant it powers on, with no homing needed. It costs more.",
  "pid":
    "The standard feedback controller. Proportional pushes harder the further you are from target, Derivative damps motion, and Integral removes leftover steady error.",
  "integral-windup":
    "When a controller's integral term builds up a huge value during a period it cannot act, then badly overshoots once it can. Fixed by clamping the term.",
  "impedance-control":
    "Commanding a target pose plus a stiffness and damping, so the arm behaves like a spring attached to that target and yields on contact.",
  "admittance-control":
    "The mirror of impedance control: measure the force applied to the robot and move in response. Used when the joints cannot be torque-controlled directly.",
  "can-bus":
    "A small, robust broadcast network used to talk to motor drivers. Frames are only eight bytes, and bandwidth runs out quickly as joints are added.",
  "real-time":
    "A guarantee that computation finishes within a fixed deadline, every time. Robot control loops need this; ordinary operating systems do not provide it by default.",
  "jitter":
    "Variation in the timing of a control loop. The controller feels it as noise, and it looks exactly like bad tuning.",
  "aliasing":
    "When a signal changes faster than your sampling rate can capture, so it appears as a false slow signal instead. It cannot be undone after sampling.",
  "resonance":
    "The frequency at which a structure naturally vibrates. Driving a controller faster than about a third of it shakes the robot rather than commanding it.",
  "repeatability":
    "How closely a robot returns to the same place each time. Different from accuracy, which is whether that place is the one you asked for.",
  "thermal-throttling":
    "A computer slowing itself down to avoid overheating. On a robot this silently reduces the control rate and looks like intermittent bad behaviour.",

  // ── Vision and geometry ────────────────────────────────────────────────
  "intrinsics":
    "The internal camera numbers, mainly focal lengths and image centre, that convert a direction in space into a pixel location.",
  "extrinsics":
    "Where a camera sits and how it is oriented relative to some other frame, such as the robot's hand or base.",
  "radial-distortion":
    "Lens curvature that bends straight lines near the edges of an image. Calibration measures it so it can be corrected.",
  "pinhole-camera":
    "The simplest camera model: light passes through a single point onto the sensor. Every pixel becomes a ray, so one camera alone cannot tell you distance.",
  "disparity":
    "The sideways shift of the same point between two camera images. It shrinks with distance, which is how stereo recovers depth.",
  "structured-light":
    "A depth sensor that projects a known pattern and measures how it deforms. It fails on shiny, transparent or very dark surfaces.",
  "time-of-flight":
    "A depth sensor that measures how long light takes to travel out and back.",
  "point-cloud":
    "An unordered collection of 3D points from a depth sensor, usually with gaps where the sensor could not see.",
  "voxel":
    "A cube-shaped cell in a 3D grid, the 3D equivalent of a pixel. Voxel downsampling thins a point cloud by keeping one point per cell.",
  "icp":
    "Iterative Closest Point. It aligns two point clouds by repeatedly pairing nearest points and nudging one onto the other. Precise, but needs a decent starting guess.",
  "pnp":
    "Perspective-n-Point. Given known 3D points and where they appear in an image, it recovers where the camera was.",
  "ransac":
    "A method for fitting a model when many measurements are wrong. It repeatedly guesses from a tiny random sample and keeps whichever guess most measurements agree with.",
  "epipolar-geometry":
    "The rule that a point seen in one camera must lie along a specific line in a second camera. It depends only on the cameras' relative pose, not the scene.",
  "essential-matrix":
    "The matrix encoding the geometric relationship between two calibrated camera views. Relative rotation and direction of travel can be extracted from it.",
  "fundamental-matrix":
    "The same idea as the essential matrix, but for cameras whose internal calibration is unknown.",
  "triangulation":
    "Working out a 3D point's position from where it appears in two or more images taken from known viewpoints.",
  "bundle-adjustment":
    "Optimising every camera pose and every 3D point together at once, so errors are spread correctly instead of accumulating along the path.",
  "reprojection-error":
    "The distance, in pixels, between where a 3D point actually appeared and where your current estimate says it should have appeared.",
  "schur-complement":
    "An algebraic trick that eliminates the many 3D point variables cheaply, leaving a much smaller problem in just the camera poses. It is what makes bundle adjustment fast.",
  "imu":
    "Inertial Measurement Unit. It measures acceleration and rotation rate at high speed. Very responsive, but its estimate of position drifts quickly.",
  "vio":
    "Visual-Inertial Odometry. It fuses camera and IMU data, using the IMU through frames the camera cannot handle and the camera to stop the IMU drifting.",
  "hand-eye-calibration":
    "Finding the exact transform between a camera and the robot part it is attached to, by moving the robot to many poses while watching a fixed target.",
  "occupancy-grid":
    "A map that divides space into cells and stores the probability that each is blocked. Simple, robust, and the classic representation for navigation.",
  "signed-distance-field":
    "A map storing, at every point, the distance to the nearest surface, negative inside objects. Gradients come free, which makes it useful for planning and collision checks.",
  "nerf":
    "Neural Radiance Field. A neural network trained on photos of one scene that can render it from new viewpoints. It captures appearance beautifully but is slow.",
  "gaussian-splatting":
    "A scene representation built from many small 3D blobs. It renders far faster than a NeRF at similar quality, which is why robotics adopted it quickly.",
  "visual-servoing":
    "Controlling a robot directly from what the camera sees, using the error between current and wanted image features, rather than from an estimated pose.",

  // ── Estimation ─────────────────────────────────────────────────────────
  "bayes-filter":
    "The general recipe behind every estimator: predict forward using motion, then correct using a measurement, and repeat forever.",
  "kalman-filter":
    "The exact solution to the Bayes filter when motion and measurements are straight-line and noise is a bell curve. It tracks only a centre and a spread.",
  "ekf":
    "Extended Kalman Filter. It applies the Kalman filter to curved systems by approximating them with a straight line at each step. It can diverge if the estimate drifts far.",
  "ukf":
    "Unscented Kalman Filter. Instead of approximating with a straight line, it pushes a few carefully chosen sample points through the true system. More robust than the EKF for similar cost.",
  "particle-filter":
    "An estimator representing belief as a cloud of weighted guesses, so it can hold several completely different possibilities at once.",
  "particle-depletion":
    "The failure where repeated resampling leaves every particle a copy of one ancestor, so the filter becomes confidently wrong.",
  "slam":
    "Simultaneous Localisation and Mapping. Building a map while working out your position in it, when you started with neither.",
  "loop-closure":
    "Recognising a place you have visited before. It ties distant parts of the path together and removes accumulated drift. A false one can wreck the whole map.",
  "pose-graph":
    "A way of writing SLAM as a network where nodes are robot poses and edges are measured relationships, then solving for the arrangement that best fits everything.",
  "dead-reckoning":
    "Estimating position purely by adding up your own motion, with no outside reference. Simple, and the error grows without limit.",
  "covariance-intersection":
    "A cautious way of combining two estimates when you do not know how much information they share. It never claims more certainty than is justified.",

  // ── Planning ───────────────────────────────────────────────────────────
  "configuration-space":
    "A space with one axis per joint, so the whole robot becomes a single point. Obstacles become forbidden regions in that space.",
  "c-obstacle":
    "The region of configuration space a robot may not enter because it would collide. You can test whether you are inside one, but not write down its shape.",
  "rrt":
    "Rapidly-exploring Random Tree. A planner that grows a tree of collision-free configurations toward unexplored space, fast for a single planning query.",
  "prm":
    "Probabilistic Roadmap. A planner that builds a reusable network of collision-free configurations, worth the cost when the scene stays fixed and you plan many times.",
  "probabilistically-complete":
    "Guaranteed to find a path eventually if one exists, but never able to tell you that no path exists.",
  "a-star":
    "A graph search that uses an estimate of remaining cost to focus its search toward the goal. It still finds the shortest path, as long as that estimate never overshoots.",
  "admissible-heuristic":
    "A cost estimate that never overestimates the true remaining cost. This is exactly the condition that keeps A* optimal.",
  "jerk":
    "The rate at which acceleration changes. Limiting it keeps motion smooth and stops the robot's structure being shaken.",
  "trapezoidal-profile":
    "A simple motion timing: speed up at a constant rate, hold a constant speed, then slow down at a constant rate.",
  "broad-phase":
    "The cheap first stage of collision checking that quickly rules out pairs of objects that are nowhere near each other.",
  "swept-volume":
    "The full region of space something passes through as it moves, rather than just where it starts and ends. Checking it prevents fast motions slipping through thin obstacles.",

  // ── Optimal and nonlinear control ──────────────────────────────────────
  "dynamic-programming":
    "Solving a problem by working out the value of every state, then always stepping toward the best neighbouring state.",
  "bellman-equation":
    "The rule defining a state's value: the immediate cost plus the value of wherever you end up next.",
  "value-function":
    "A function giving, for every state, the total future cost of behaving optimally from there onwards.",
  "lqr":
    "Linear Quadratic Regulator. For straight-line dynamics and a squared-error cost, it gives an exact, fixed set of control gains with no online searching.",
  "riccati-equation":
    "The equation whose solution gives the LQR gains.",
  "mpc":
    "Model Predictive Control. It plans a short way into the future, applies only the first step, then re-plans from the new state. Limits are handled inside the planning itself.",
  "receding-horizon":
    "The re-planning idea behind MPC: your planning window keeps sliding forward, so the plan is always fresh.",
  "direct-collocation":
    "A way of setting up trajectory optimisation where the path is described by curve pieces and the physics is enforced at chosen points along it.",
  "shooting-method":
    "A way of setting up trajectory optimisation that simulates forward from the start and adjusts the controls to fix where it ends up.",
  "contact-implicit":
    "Trajectory optimisation that decides when and where contact happens as part of the optimisation, rather than being told in advance. Powerful, but the problem it solves is non-smooth and hard.",
  "lyapunov-function":
    "A made-up energy-like quantity that is always positive and always shrinks as the system runs. Finding one proves the system settles down, without solving its equations.",
  "region-of-attraction":
    "The set of starting states from which a controller genuinely recovers. Outside it, the same controller may fail entirely.",
  "sum-of-squares":
    "A computational method that searches automatically for Lyapunov functions among polynomials, making stability proofs practical for real robots.",
  "feedback-linearization":
    "Using the robot's model to cancel out its curved dynamics, leaving something straight-line that simple controllers handle well. It degrades as model error grows.",
  "passivity":
    "The property of never generating energy, only storing or dissipating it. If both robot and controller are passive, the combination is stable even with a poor model.",
  "sliding-mode":
    "An aggressive robust controller that forces the system onto a chosen surface and holds it there. It rejects disturbances well but chatters, which is hard on hardware.",
  "chattering":
    "Rapid switching of a control signal back and forth, which wears out actuators and excites vibration.",
  "adaptive-control":
    "A controller that estimates uncertain parameters while running and updates itself as they become clearer.",
  "persistent-excitation":
    "Enough variety in the motion for an adaptive controller to actually identify its parameters. Without it, estimates drift to meaningless values.",
  "control-barrier-function":
    "A function encoding a safe region, which turns safety into a simple condition on the control input that can be enforced every cycle.",
  "safety-filter":
    "A layer that takes whatever action a controller proposes and returns the closest action that is still provably safe.",

  // ── Hybrid systems and locomotion ──────────────────────────────────────
  "hybrid-system":
    "A system that switches between distinct sets of equations, such as a walking robot with a foot planted versus in the air.",
  "guard-condition":
    "The condition that triggers a switch from one mode of a hybrid system to another, such as a foot touching the ground.",
  "reset-map":
    "The rule describing how the state jumps instantly at a hybrid transition, such as the sudden velocity change when a foot strikes the floor.",
  "limit-cycle":
    "A repeating loop of motion that nearby motions settle onto. Walking is a stable limit cycle, not a stationary balance point.",
  "poincare-map":
    "A trick that records the state once per cycle, at the same point each time, turning continuous repeating motion into a simple step-by-step map.",
  "hybrid-zero-dynamics":
    "A method for provably stable walking. You drive chosen output functions to zero, and analyse the small leftover system containing the unactuated part.",
  "zero-dynamics":
    "What remains of a system's behaviour once your chosen outputs are held exactly at zero.",
  "dwell-time":
    "A minimum time you must stay in one mode before switching again. It prevents switching so fast that the system becomes unstable.",
  "underactuated":
    "Having fewer actuators than directions you would like to control. Legged and flying robots always are, because nothing pushes between them and the world.",
  "fully-actuated":
    "Having a motor for every direction of motion, so any acceleration can be commanded. A bolted-down arm qualifies.",
  "zmp":
    "Zero-Moment Point. The point on the ground where the net contact force produces no tipping moment. Keep it inside the feet and the robot does not tip.",
  "support-polygon":
    "The area on the ground enclosed by the robot's contact points, usually its feet.",
  "capture-point":
    "Where a robot must place its next foot to come to a complete stop, given how it is currently moving. It turns balance into a target location.",
  "whole-body-control":
    "Solving, every control cycle, for joint torques that satisfy balance, contact limits and the task at once, usually as a quadratic program.",
  "linear-inverted-pendulum":
    "A deliberately simple walking model treating the robot as a point mass balanced over its foot. Wrong in detail, right about what matters.",
  "slip-model":
    "Spring-Loaded Inverted Pendulum. A simple model adding a springy leg, which captures running and hopping.",
  "differential-flatness":
    "A property where a system's entire state and controls can be worked out from a small set of chosen variables and their rates of change. It makes planning for drones much easier.",

  // ── Manipulation ───────────────────────────────────────────────────────
  "force-closure":
    "A grasp where the fingers can resist a push or twist from any direction, relying on friction.",
  "form-closure":
    "A grasp where the shape alone traps the object, so it holds even with no friction at all.",
  "friction-cone":
    "The range of directions a contact can push in without slipping. Slippery surfaces have narrow cones, which is why grasps fail on them.",
  "antipodal-grasp":
    "A pinch on two roughly opposite surfaces facing each other. It can be found straight from sensor data without knowing what the object is.",
  "remote-center-of-motion":
    "A mechanism constrained to pivot about one fixed point in space. Essential in keyhole surgery, where the tool must rotate about the incision.",
  "tactile-sensing":
    "Sensing contact directly at the fingertip, filling in exactly where vision is blocked by the gripper itself.",

  // ── Task planning and multi-robot ──────────────────────────────────────
  "pddl":
    "Planning Domain Definition Language. The standard way of writing down actions with their preconditions and effects for a symbolic planner.",
  "symbolic-planning":
    "Planning at the level of actions and facts rather than motion, such as deciding you must open the door before walking through it.",
  "precondition": "What must already be true before an action can be carried out.",
  "tamp":
    "Task And Motion Planning. Solving what to do and how to move together, because the two constrain each other.",
  "execution-monitoring":
    "Actively checking that each action achieved what it was supposed to, using fresh sensor data rather than assuming it worked.",
  "graph-laplacian":
    "A matrix describing which robots in a team can talk to which. Almost all group behaviour follows from its structure.",
  "algebraic-connectivity":
    "A single number from the graph Laplacian saying how well connected a team is. It sets how fast the group can reach agreement.",
  "consensus":
    "A team of robots converging on a shared value by each repeatedly moving toward the average of its neighbours.",
  "voronoi":
    "A division of space where every point belongs to whichever robot is nearest. Moving each robot to the centre of its own region spreads the team out evenly.",
  "hungarian-algorithm":
    "A method that finds the best possible assignment of jobs to robots, when one coordinator can see everything.",
  "ctde":
    "Centralised Training, Decentralised Execution. Agents may see everything while learning, but act only on their own observations when deployed.",
  "non-stationary":
    "An environment that keeps changing its own rules. When several robots learn at once, each one is a moving target for the others.",

  // ── Learning ───────────────────────────────────────────────────────────
  "mdp":
    "Markov Decision Process. The standard framing of a decision problem as states, actions, transitions and rewards.",
  "reward-shaping":
    "Adding extra reward signals to guide learning. It speeds things up and often teaches the policy to exploit the shaping rather than do the task.",
  "policy-gradient":
    "A learning method that directly nudges a policy's parameters to make good outcomes more likely.",
  "actor-critic":
    "Pairing a policy that acts with a learned value estimate that judges. The judge reduces the noise in the policy's learning signal.",
  "ppo":
    "Proximal Policy Optimisation. A widely used method that limits how far a policy can change per update, which makes training far more reliable.",
  "on-policy":
    "Learning only from data the current policy collected itself. Simple and correct, but it throws away old data.",
  "off-policy":
    "Learning from data collected by some other policy, including old data. Much more sample-efficient and harder to keep stable.",
  "offline-rl":
    "Learning entirely from a fixed dataset with no further interaction. The core difficulty is that the policy wants to try actions the data never contains.",
  "model-based-rl":
    "Learning a model of how the world responds, then planning or training inside that model instead of on the real robot.",
  "domain-randomization":
    "Training across a wide range of simulated physical properties instead of one, so the policy works on any plausible robot rather than the simulated one.",
  "system-identification":
    "Measuring a real robot's actual physical parameters, such as friction and mass, so your model matches the machine.",
  "sim-to-real":
    "Getting something trained in simulation to work on real hardware.",
  "reality-gap":
    "The accumulated mismatch between simulator and reality. Rarely one big error, usually a dozen small ones compounding.",
  "behavior-cloning":
    "Learning by copying: given what the demonstrator saw, predict what they did. No reward function needed.",
  "compounding-error":
    "The way a small mistake takes a policy slightly outside its training data, where it makes bigger mistakes, which takes it further out still.",
  "dagger":
    "Dataset Aggregation. Fixing compounding error by letting the policy run, then having the expert label the states it actually reached.",
  "action-chunking":
    "Predicting a short sequence of future actions at once and executing them, rather than deciding again at every single step.",
  "temporal-ensembling":
    "Smoothly blending overlapping predicted action sequences, so the robot does not jolt each time a new chunk begins.",
  "diffusion-policy":
    "A policy that generates actions the way image models generate pictures: starting from noise and repeatedly cleaning it up into an action sequence.",
  "flow-matching":
    "A generative method related to diffusion that reaches an answer in fewer steps, which matters when a robot is waiting on the result.",
  "multimodality":
    "When several genuinely different answers are all correct. Averaging them gives something that works worse than any of them.",

  // ── Physical AI ────────────────────────────────────────────────────────
  "vla":
    "Vision-Language-Action model. It takes a camera image and an instruction in ordinary language, and outputs robot actions.",
  "vlm":
    "Vision-Language Model. A model trained on images and text together, which already understands what objects are and what words mean before it ever sees a robot.",
  "foundation-model":
    "A large model trained broadly once, then adapted to many specific tasks, rather than being trained from scratch for each one.",
  "fine-tuning":
    "Taking an already-trained model and training it further on your own smaller, more specific dataset.",
  "action-tokens":
    "Robot actions chopped into discrete buckets so a language model can emit them as if they were words.",
  "cross-embodiment":
    "Using data from robots with different bodies from yours. Perception transfers well between bodies; actions largely do not.",
  "retargeting":
    "Converting motion recorded on one body, such as a human hand, into commands for a different body, such as a robot gripper.",
  "distillation":
    "Training a small fast model to copy a large slow one, trading a little accuracy for the speed a robot control loop needs.",
  "quantization":
    "Storing a model's numbers at lower precision so it runs faster and fits in less memory.",
  "world-model":
    "A learned model that predicts what happens next in a scene. It can generate training data, or let a policy imagine the results of actions before taking them.",
  "embodied-reasoning":
    "A robot model that thinks through a problem in steps before acting, rather than mapping straight from image to motion.",
  "large-behavior-model":
    "The term used for a single large policy trained across many manipulation tasks at once, rather than one policy per task.",
  "egocentric-video":
    "Video filmed from a person's own viewpoint, usually from a head-mounted camera. Abundant and cheap, but it carries no action labels.",

  // ── Safety, verification, and standards ────────────────────────────────
  "ltl":
    "Linear Temporal Logic. A precise way of writing requirements about time, with operators for always, eventually, until and next.",
  "stl":
    "Signal Temporal Logic. An extension of LTL for continuous signals that returns a number saying how comfortably a requirement is met, not just yes or no.",
  "reachability-analysis":
    "Computing every state a system could possibly reach. It proves something is impossible, which simulation can never do.",
  "zonotope":
    "A simple geometric shape used to over-approximate reachable sets, chosen because it is cheap to compute with.",
  "hamilton-jacobi":
    "A reachability method that accounts for the worst possible disturbance and returns both the safe region and the controller that keeps you inside it.",
  "runtime-assurance":
    "Running a complex unverified controller alongside a simple verified backup, with a monitor that switches to the backup before it is too late to recover.",
  "simplex-architecture":
    "The specific name for the runtime assurance pattern: complex controller, simple verified controller, and a switching monitor.",
  "iso-10218":
    "The international safety standard for industrial robots and how they are installed.",
  "iso-ts-15066":
    "The 2016 technical specification for robots that share space with people, including force limits set per body region. The 2025 edition of ISO 10218-2 consolidates much of it.",
  "speed-and-separation-monitoring":
    "A collaborative safety mode where the robot slows down as a person gets closer and stops if they get too close.",
  "power-and-force-limiting":
    "A collaborative safety mode where the robot is built and controlled so that any contact stays below a harmful force.",
  "e-stop":
    "Emergency stop. A physical circuit that cuts power to the motors, deliberately bypassing all software so no bug can prevent it.",
  "automation-bias":
    "The tendency to accept a machine's output without the checking you would apply to a person, especially when it is usually right.",
  "legibility":
    "Motion designed so an onlooker can quickly tell what the robot intends to do, even if that means moving less efficiently.",
  "shared-autonomy":
    "Splitting control continuously between a person and a robot, with the robot inferring the person's goal and helping toward it.",

  // ── Domain-specific ────────────────────────────────────────────────────
  "added-mass":
    "The extra apparent inertia an underwater vehicle has because accelerating it also accelerates the surrounding water.",
  "dvl":
    "Doppler Velocity Log. A sonar sensor measuring an underwater vehicle's speed over the seabed, used because GPS does not work underwater.",
  "reaction-null":
    "Planning a space robot's arm motion so that moving it disturbs the spacecraft's orientation as little as possible.",

  // ── Research practice ──────────────────────────────────────────────────
  "ablation":
    "An experiment that removes one piece of your method at a time, to find out which piece actually mattered.",
  "confidence-interval":
    "The range your true success rate plausibly lies in, given how few trials you ran. With twenty trials it is uncomfortably wide.",
  "multiple-comparisons":
    "The trap where testing many variants makes at least one look good purely by chance. Confirming the winner separately is the fix.",
  "optional-stopping":
    "Deciding to stop collecting data once the numbers look good. It reliably manufactures results that are not real.",
  "seed-variance":
    "The spread in results from training the same method several times with different random starting points. It is often larger than the difference being claimed.",

  // ── Current frontier ───────────────────────────────────────────────────
  "open-world-generalization":
    "Working in places and with objects that were never in the training data, such as cleaning a kitchen the robot has never been in before.",
  "hierarchical-inference":
    "Having a model first decide what to do in words, then decide how to move, rather than jumping straight from camera image to motor command.",
  "in-hand-manipulation":
    "Repositioning an object using the fingers alone, without putting it down. Screwing a lid or turning a pen around are examples.",
  "multi-fingered-hand":
    "A gripper with several independently controlled fingers, capable of far more than a two-jaw pinch but much harder to control.",
  "radiance-field":
    "A learned description of a scene storing what colour is visible from each point in each direction, which lets you render the scene from new viewpoints.",
  "photometric-loss":
    "Training signal computed by comparing rendered pixels against real photographed pixels, requiring no hand-labelling at all.",
  "eval-arena":
    "Distributed evaluation where many labs run the same policies on their own robots, so results are not tied to one lab's setup.",
  "collision-checking":
    "Testing whether a robot in a given pose overlaps anything it should not. Planners call it tens of thousands of times, so its speed sets the planner's speed.",
  "servo-on":
    "The state where a robot's motor drives are powered and actively holding position. Servo off means the joints go limp.",
  "3r-planar":
    "Three revolute joints all rotating in one flat plane. The simplest arm that can both reach a point and choose the angle it arrives at.",
  "scaling-law":
    "A measured relationship showing how performance improves as data, model size or compute grows. Useful because it predicts whether more of something will help.",
};

export const glossary: Record<string, string> = Object.fromEntries(
  Object.entries(entries).map(([k, v]) => [key(k), v]),
);

export function define(term: string) {
  return glossary[key(term)];
}
