import type { Module } from "@/lib/types";
import { ref } from "./refs";

export const manipulation: Module = {
  key: "manipulation",
  title: "Manipulation",
  job: "Actually touching the world",
  level: "advanced",
  prereqs: ["actuation", "perception", "planning"],
  lessons: [
    {
      slug: "grasping",
      title: "Grasp synthesis",
      minutes: 18,
      summary:
        "Choosing where to put the fingers, and knowing whether the grasp will hold.",
      body: [
        "A grasp is a set of contact points and the forces they can apply. [[Force closure]] asks whether the fingers can resist an arbitrary external wrench; [[form closure]] asks whether the geometry alone immobilizes the object regardless of friction. These give you a principled test. Most practical grasps rely on force closure, which depends on the [[friction cone]] at each contact — which is why grasp quality collapses on wet or polished surfaces even when the geometry is unchanged.",
        "The analytical route needs an object model you often do not have. Learned grasp detectors instead propose grasp poses directly from a depth image or [[point cloud]], trained on large volumes of simulated attempts, and generalize to novel objects far better than model-based pipelines. The practical stack proposes many candidates, ranks them, checks reachability and collision for the top few, and keeps a fallback ready because the first choice will sometimes fail.",
      ],
      keyIdeas: [
        "Force closure: can the fingers resist any wrench? Form closure: does geometry alone hold it?",
        "Friction cones set what contacts can do; low friction shrinks them sharply.",
        "Learned grasp proposals generalize to unseen objects; analytic methods need models.",
        "Propose many, rank, check reachability, and keep a fallback.",
      ],
      practice:
        "Pick up a mug three different ways and say which grasp resists a sideways push best.",
      sources: [ref.mitManip, ref.mitClutter],
    },
    {
      slug: "bin-picking",
      title: "Bin picking and clutter",
      minutes: 16,
      summary:
        "The canonical hard case: many objects, piled, partially hidden.",
      body: [
        "Clutter breaks the assumptions of clean pose estimation. Objects occlude each other, segmentation is ambiguous, and the pose you estimate for a half-visible object carries far more uncertainty than the confident number your pipeline reports. [[Antipodal grasp]] sampling on the raw [[point cloud]] sidesteps object identity entirely — find pairs of opposing surfaces with a normal alignment good enough to pinch — which is why it remains a strong baseline.",
        "The systems lesson is that grasping is a loop, not a shot. Attempts fail, objects shift, and the pile changes after every pick. A bin picker that re-perceives after each attempt and tracks which strategies failed on which region outperforms one with a better single-shot grasp model, because the environment is [[non-stationary]] and the robot itself is what changes it.",
      ],
      keyIdeas: [
        "Occlusion makes pose uncertainty much larger than the estimate suggests.",
        "Antipodal sampling on point clouds works without object identity.",
        "Re-perceive after every attempt. The scene changed because you touched it.",
        "Track failures per region; repeated identical attempts are the classic bug.",
      ],
      practice:
        "Empty a box of mixed objects by hand and note when you re-plan versus commit.",
      sources: [ref.mitClutter, ref.mitManip],
    },
    {
      slug: "contact-rich-tasks",
      title: "Contact-rich tasks",
      minutes: 20,
      summary:
        "Insertion, wiping, and assembly — where position control stops working entirely.",
      body: [
        "Peg-in-hole is the canonical example and it is genuinely hard: the clearance is often smaller than your calibration error, so a position-controlled robot commanded to the nominal hole location will jam against the chamfer rather than enter. The classical solution is to stop fighting it — use compliance so contact guides the part in, either through an [[impedance control|impedance controller]] or through mechanical compliance built into the wrist.",
        "The general pattern is to specify the task in terms of which directions are position-controlled and which are force-controlled. Wiping a surface is position control in the plane and force control normal to it. Insertion is force control laterally and position control along the axis. Getting this decomposition right matters more than the gains, and it is why force-torque sensing at the wrist earns its cost on assembly tasks.",
      ],
      keyIdeas: [
        "Clearance below calibration error makes pure position control fail by construction.",
        "Compliance lets contact geometry guide the part instead of resisting it.",
        "Decompose the task: which axes are position-controlled, which force-controlled.",
        "Remote centre compliance and force-torque sensing both solve this, differently.",
      ],
      practice:
        "Insert a key into a lock with your eyes closed and notice what your hand does on contact.",
      sources: [ref.mitForce, ref.mitManip, ref.cs223a],
    },
    {
      slug: "mobile-manipulation",
      title: "Mobile manipulation",
      minutes: 16,
      summary:
        "What changes when the base can move, and the errors it introduces.",
      body: [
        "Adding a mobile base multiplies reach but destroys the one thing a fixed arm gives you for free: a precisely known base frame. Wheel odometry drifts, the base settles differently on different floors, and the arm's beautifully calibrated kinematics now hang off an estimate. Precision tasks therefore either re-localize against the workpiece after arriving, or servo visually rather than trusting the base pose.",
        "The other decision is whether base and arm are planned together or separately. Sequential — drive there, then reach — is simple and often enough. Whole-body planning treats base and arm as one [[redundant]] system, which unlocks motions neither could do alone and is what mobile manipulators in homes need, at the cost of a much larger planning problem.",
      ],
      keyIdeas: [
        "A mobile base turns your exact base frame into an estimate with drift.",
        "Re-localize against the workpiece on arrival, or [[servo on]] observations.",
        "Sequential base-then-arm is simple; whole-body planning is more capable.",
        "Base motion during manipulation adds disturbance the arm controller must reject.",
      ],
      practice:
        "Reach for a shelf from two different standing positions and note which you would trust for precision.",
      sources: [ref.mitMobile, ref.mitManip],
    },
    {
      slug: "tactile-sensing",
      title: "Tactile sensing and soft robots",
      minutes: 16,
      summary:
        "The sense that only exists at contact, and the hardware that makes compliance structural.",
      body: [
        "Vision stops exactly when it matters most: the moment the gripper closes, the fingers occlude the contact. Tactile sensors fill that gap, and vision-based ones — a camera looking at a deformable gel from inside the fingertip — give dense, high-resolution readings of contact geometry, slip, and shear that no force-torque sensor at the wrist can resolve.",
        "Soft robots take the same idea into the mechanism. A compliant finger conforms to an object's shape, distributing contact force and tolerating pose error that would make a rigid gripper fail. What you gain in robustness you lose in precision and modelling: soft bodies have effectively infinite [[degrees of freedom]], so the clean rigid-body dynamics from earlier no longer apply, and control leans much harder on sensing and learning.",
      ],
      keyIdeas: [
        "Vision is occluded at contact. [[Tactile sensing]] covers exactly that blind spot.",
        "Vision-based tactile sensors give dense contact geometry and detect slip.",
        "Compliant hardware absorbs pose error that rigid grippers cannot.",
        "Soft bodies break rigid-body modelling; expect to lean on learned control.",
      ],
      practice:
        "Close your eyes, pick up an object, and list what your fingertips tell you that sight could not.",
      sources: [ref.mitTactile, ref.mitManip],
    },
    {
      slug: "dexterous-hands",
      title: "Dexterous hands and in-hand manipulation",
      minutes: 18,
      summary:
        "What changes when the gripper has fingers instead of two jaws.",
      body: [
        "A two-jaw gripper picks things up. A [[multi-fingered hand]] can also reposition them without putting them down, which is called [[in-hand manipulation]]. Think of turning a pen around in your fingers or screwing on a lid. This matters because a two-jaw gripper that grabs an object badly has only one recovery available: put it down and try again. A dexterous hand can simply adjust.",
        "The control problem is genuinely harder. You have twenty or more [[degrees of freedom]], many contacts appearing and disappearing constantly, and the object is moving relative to the hand at the same time. Analytic control is impractical, so this is one of the clearest wins for learning: policies trained in massively parallel simulation with heavy [[domain randomization]] have shown reorientation of objects the robot never saw in training, including without vision, working purely from touch and proprioception. The remaining barriers are hardware and sensing. Multi-fingered hands are expensive and fragile, and [[tactile sensing]] on every fingertip is still not standard.",
      ],
      keyIdeas: [
        "[[in-hand manipulation]] means repositioning an object without setting it down.",
        "It gives recovery options a two-jaw gripper does not have.",
        "Twenty-plus [[degrees of freedom]] and shifting contacts make analytic control impractical.",
        "Simulation plus [[domain randomization]] is what made learned dexterity work.",
      ],
      practice:
        "Pick up a pen and turn it end over end in one hand. Count the regrasps you make.",
      sources: [ref.visualDexterity, ref.mitManip, ref.isaac],
    },
  ],
};
