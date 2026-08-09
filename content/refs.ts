import type { Source } from "@/lib/types";

/**
 * Primary sources the curriculum is built against. These are the courses and
 * papers each lesson is drawn from, so a reader can always go deeper at the
 * original rather than stopping here.
 */
export const ref = {
  cs223a: {
    label: "Stanford CS223A — Introduction to Robotics (Khatib)",
    url: "https://see.stanford.edu/Course/CS223A",
    kind: "course",
  },
  cs223aVideo: {
    label: "Stanford CS223A lecture collection",
    url: "https://www.youtube.com/playlist?list=PL65CC0384A1798ADF",
    kind: "video",
  },
  mitManip: {
    label: "MIT 6.4210 — Robotic Manipulation (Tedrake)",
    url: "https://manipulation.csail.mit.edu/",
    kind: "course",
  },
  mitUnder: {
    label: "MIT 6.832 — Underactuated Robotics (Tedrake)",
    url: "https://underactuated.csail.mit.edu/",
    kind: "course",
  },
  mitUnderOcw: {
    label: "MIT OCW 6.832 — Underactuated Robotics",
    url: "https://ocw.mit.edu/courses/6-832-underactuated-robotics-spring-2022/",
    kind: "course",
  },
  cs287: {
    label: "Berkeley CS287 — Advanced Robotics (Abbeel)",
    url: "https://people.eecs.berkeley.edu/~pabbeel/cs287-fa19/",
    kind: "course",
  },
  cs287Video: {
    label: "Berkeley CS287 lecture playlist",
    url: "https://www.youtube.com/playlist?list=PLwRJQ4m4UJjNBPJdt8WamRAt4XKc639wF",
    kind: "video",
  },
  cs285: {
    label: "Berkeley CS285 — Deep Reinforcement Learning (Levine)",
    url: "https://rail.eecs.berkeley.edu/deeprlcourse/",
    kind: "course",
  },
  modernRobotics: {
    label: "Modern Robotics — Lynch & Park (Northwestern)",
    url: "https://www.coursera.org/specializations/modernrobotics",
    kind: "course",
  },
  penn: {
    label: "Penn GRASP — robotics curriculum",
    url: "https://www.grasp.upenn.edu/academics/masters-degree-program/curriculum-information/",
    kind: "course",
  },
  hfRobotics: {
    label: "Hugging Face Robotics Course",
    url: "https://huggingface.co/learn/robotics-course/en/unit0/1",
    kind: "course",
  },
  robotLearningTutorial: {
    label: "Robot Learning: A Tutorial (LeRobot team)",
    url: "https://arxiv.org/abs/2510.12403",
    kind: "paper",
  },
  lerobot: {
    label: "LeRobot — end-to-end robot learning library",
    url: "https://github.com/huggingface/lerobot",
    kind: "code",
  },
  diffusionPolicy: {
    label: "Diffusion Policy: Visuomotor Policy Learning via Action Diffusion",
    url: "https://arxiv.org/abs/2303.04137",
    kind: "paper",
  },
  vlaSurvey: {
    label: "Vision-Language-Action Models: Concepts, Progress, Challenges",
    url: "https://arxiv.org/abs/2505.04769",
    kind: "paper",
  },
  groot: {
    label: "NVIDIA Isaac GR00T — generalist humanoid foundation model",
    url: "https://developer.nvidia.com/isaac/gr00t",
    kind: "docs",
  },
  isaac: {
    label: "NVIDIA Isaac robot development platform",
    url: "https://developer.nvidia.com/isaac",
    kind: "docs",
  },
  cosmos: {
    label: "NVIDIA Cosmos — world foundation models for physical AI",
    url: "https://www.nvidia.com/en-us/ai/cosmos/",
    kind: "docs",
  },
  cosmosPaper: {
    label: "Cosmos World Foundation Model Platform for Physical AI",
    url: "https://arxiv.org/html/2501.03575v1",
    kind: "paper",
  },
  mitImitation: {
    label: "MIT Underactuated Ch. 21 — Imitation Learning",
    url: "https://underactuated.csail.mit.edu/imitation.html",
    kind: "course",
  },
  mitRl: {
    label: "MIT Manipulation Ch. 11 — Reinforcement Learning",
    url: "https://manipulation.csail.mit.edu/rl.html",
    kind: "course",
  },
  mitPose: {
    label: "MIT Manipulation Ch. 4 — Geometric Pose Estimation",
    url: "https://manipulation.csail.mit.edu/pose.html",
    kind: "course",
  },
  mitClutter: {
    label: "MIT Manipulation Ch. 5 — Bin Picking",
    url: "https://manipulation.csail.mit.edu/clutter.html",
    kind: "course",
  },
  mitForce: {
    label: "MIT Manipulation Ch. 8 — Manipulator Control",
    url: "https://manipulation.csail.mit.edu/force.html",
    kind: "course",
  },
  mitTactile: {
    label: "MIT Manipulation Ch. 12 — Soft Robots and Tactile Sensing",
    url: "https://manipulation.csail.mit.edu/tactile.html",
    kind: "course",
  },
  mitTraj: {
    label: "MIT Manipulation Ch. 6 — Motion Planning",
    url: "https://manipulation.csail.mit.edu/trajectories.html",
    kind: "course",
  },
  mitMobile: {
    label: "MIT Manipulation Ch. 7 — Mobile Manipulation",
    url: "https://manipulation.csail.mit.edu/mobile.html",
    kind: "course",
  },
  mitLqr: {
    label: "MIT Underactuated Ch. 8 — Linear Quadratic Regulators",
    url: "https://underactuated.csail.mit.edu/lqr.html",
    kind: "course",
  },
  mitDp: {
    label: "MIT Underactuated Ch. 7 — Dynamic Programming",
    url: "https://underactuated.csail.mit.edu/dp.html",
    kind: "course",
  },
  mitPlanning: {
    label: "MIT Underactuated Ch. 12 — Sampling-based Motion Planning",
    url: "https://underactuated.csail.mit.edu/planning.html",
    kind: "course",
  },
  mitSysid: {
    label: "MIT Underactuated Ch. 18 — System Identification",
    url: "https://underactuated.csail.mit.edu/sysid.html",
    kind: "course",
  },
  mitStateEst: {
    label: "MIT Underactuated Ch. 19 — State Estimation",
    url: "https://underactuated.csail.mit.edu/state_estimation.html",
    kind: "course",
  },
  mitSimpleLegs: {
    label: "MIT Underactuated — Simple Models of Walking and Running",
    url: "https://underactuated.csail.mit.edu/simple_legs.html",
    kind: "course",
  },
  mitHumanoids: {
    label: "MIT Underactuated — Highly-articulated Legged Robots",
    url: "https://underactuated.csail.mit.edu/humanoids.html",
    kind: "course",
  },
  mitLyapunov: {
    label: "MIT Underactuated — Lyapunov Analysis",
    url: "https://underactuated.csail.mit.edu/lyapunov.html",
    kind: "course",
  },
  mitLimitCycles: {
    label: "MIT Underactuated — Limit Cycles",
    url: "https://underactuated.csail.mit.edu/limit_cycles.html",
    kind: "course",
  },
  mitContact: {
    label: "MIT Underactuated — Contact Dynamics",
    url: "https://underactuated.csail.mit.edu/contact.html",
    kind: "course",
  },

  // Mathematical background
  strang: {
    label: "MIT 18.06 — Linear Algebra (Strang)",
    url: "https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/",
    kind: "course",
  },
  boyd: {
    label: "Convex Optimization — Boyd & Vandenberghe",
    url: "https://web.stanford.edu/~boyd/cvxbook/",
    kind: "book",
  },
  deepLearningBook: {
    label: "Deep Learning — Goodfellow, Bengio & Courville",
    url: "https://www.deeplearningbook.org/",
    kind: "book",
  },

  // Vision and geometry
  cs231a: {
    label: "Stanford CS231A — Computer Vision, From 3D Reconstruction to Recognition",
    url: "https://web.stanford.edu/class/cs231a/",
    kind: "course",
  },
  szeliski: {
    label: "Computer Vision: Algorithms and Applications — Szeliski",
    url: "https://szeliski.org/Book/",
    kind: "book",
  },
  hartleyZisserman: {
    label: "Multiple View Geometry in Computer Vision — Hartley & Zisserman",
    url: "https://www.robots.ox.ac.uk/~vgg/hzbook/",
    kind: "book",
  },

  // Planning, multi-robot, verification
  lavalle: {
    label: "Planning Algorithms — LaValle",
    url: "http://lavalle.pl/planning/",
    kind: "book",
  },
  tampSurvey: {
    label: "Integrated Task and Motion Planning (Garrett et al.)",
    url: "https://arxiv.org/abs/2010.01083",
    kind: "paper",
  },
  multiRobotSurvey: {
    label: "Coordinated Control of Multi-Robot Systems — Cortés & Egerstedt",
    url: "http://terrano.ucsd.edu/jorge/publications/data/2017_CoEg-jcmsi.pdf",
    kind: "paper",
  },
  robotarium: {
    label: "Georgia Tech Robotarium — remotely accessible multi-robot testbed",
    url: "https://www.robotarium.gatech.edu/",
    kind: "docs",
  },
  formalSurvey: {
    label: "Formal Methods in Robot Policy Learning and Verification: A Survey",
    url: "https://arxiv.org/html/2602.06971v1",
    kind: "paper",
  },

  // Human-robot interaction and safety
  hriCourse: {
    label: "Human-Robot Interaction (Bajcsy, CMU)",
    url: "https://abajcsy.github.io/human-robot-interaction/",
    kind: "course",
  },
  osha: {
    label: "OSHA — Robotics safety",
    url: "https://www.osha.gov/robotics",
    kind: "docs",
  },
  cobotStandards: {
    label: "Collaborative robot safety standards: ISO 10218 and ISO/TS 15066",
    url: "https://www.inmotion.global/resources/cobot-safety/collaborative-robot-safety-standards/",
    kind: "docs",
  },

  // Current robot foundation models and frontier work
  pi05: {
    label: "π0.5: a VLA with Open-World Generalization (Physical Intelligence)",
    url: "https://arxiv.org/abs/2504.16054",
    kind: "paper",
  },
  pi05Blog: {
    label: "Physical Intelligence — π0.5 write-up",
    url: "https://www.pi.website/blog/pi05",
    kind: "docs",
  },
  openpi: {
    label: "openpi — Physical Intelligence's open model weights and code",
    url: "https://github.com/Physical-Intelligence/openpi",
    kind: "code",
  },
  geminiRobotics: {
    label: "Google DeepMind — Gemini Robotics",
    url: "https://deepmind.google/models/gemini-robotics/",
    kind: "docs",
  },
  geminiRobotics15: {
    label: "Gemini Robotics 1.5 — agents that plan and act in the physical world",
    url: "https://deepmind.google/blog/gemini-robotics-15-brings-ai-agents-into-the-physical-world/",
    kind: "docs",
  },
  grootPaper: {
    label: "GR00T N1: An Open Foundation Model for Generalist Humanoid Robots",
    url: "https://arxiv.org/abs/2503.14734",
    kind: "paper",
  },
  helix: {
    label: "Figure — Helix 02, full-body humanoid autonomy",
    url: "https://www.figure.ai/news/helix-02",
    kind: "docs",
  },
  lbm: {
    label: "A Careful Examination of Large Behavior Models (Toyota Research Institute)",
    url: "https://arxiv.org/abs/2507.05331",
    kind: "paper",
  },
  lbmSite: {
    label: "TRI — Large Behavior Models, results and evaluation protocol",
    url: "https://toyotaresearchinstitute.github.io/lbm1/",
    kind: "docs",
  },
  openX: {
    label: "Open X-Embodiment: Robotic Learning Datasets and RT-X Models",
    url: "https://arxiv.org/abs/2310.08864",
    kind: "paper",
  },
  openXSite: {
    label: "Open X-Embodiment — pooled dataset across many robot types",
    url: "https://robotics-transformer-x.github.io/",
    kind: "docs",
  },
  genie3: {
    label: "DeepMind Genie 3 — interactive generated worlds",
    url: "https://deepmind.google/blog/genie-3-a-new-frontier-for-world-models/",
    kind: "docs",
  },
  splatSurvey: {
    label: "3D Gaussian Splatting in Robotics: A Survey",
    url: "https://arxiv.org/html/2410.12262v2",
    kind: "paper",
  },
  visualDexterity: {
    label: "Visual Dexterity: In-Hand Reorientation of Novel Objects",
    url: "https://taochenshh.github.io/projects/visual-dexterity",
    kind: "paper",
  },
  egoVla: {
    label: "EgoVLA: learning robot policies from egocentric human video",
    url: "https://rchalyang.github.io/EgoVLA/",
    kind: "paper",
  },

  // Research practice
  howToRead: {
    label: "How to Read a Paper — Keshav",
    url: "https://web.stanford.edu/class/ee384m/Handouts/HowtoReadPaper.pdf",
    kind: "paper",
  },

  // Hands-on references the pathways build against. Lessons cite courses and
  // papers; build steps cite the tools and designs you actually put on a bench.
  katzActuator: {
    label: "A Low Cost Modular Actuator for Dynamic Robots — Katz (MIT thesis)",
    url: "https://dspace.mit.edu/handle/1721.1/118671",
    kind: "paper",
  },
  simpleFoc: {
    label: "SimpleFOC — open-source field-oriented control library",
    url: "https://simplefoc.com/",
    kind: "code",
  },
  odrive: {
    label: "ODrive — brushless servo drive documentation",
    url: "https://docs.odriverobotics.com/",
    kind: "docs",
  },
  moteus: {
    label: "mjbots moteus — open brushless servo controller",
    url: "https://github.com/mjbots/moteus",
    kind: "code",
  },
  so101: {
    label: "SO-101 — LeRobot's open-source arm, build guide",
    url: "https://huggingface.co/docs/lerobot/so101",
    kind: "docs",
  },
  freecad: {
    label: "FreeCAD — open-source parametric CAD",
    url: "https://www.freecad.org/",
    kind: "docs",
  },
  ros2: {
    label: "ROS 2 documentation",
    url: "https://docs.ros.org/",
    kind: "docs",
  },
  nav2: {
    label: "Nav2 — the ROS 2 navigation stack",
    url: "https://docs.nav2.org/",
    kind: "docs",
  },
  slamToolbox: {
    label: "slam_toolbox — 2D SLAM for ROS 2",
    url: "https://github.com/SteveMacenski/slam_toolbox",
    kind: "code",
  },
  probRobotics: {
    label: "Probabilistic Robotics — Thrun, Burgard & Fox",
    url: "https://mitpress.mit.edu/9780262201629/probabilistic-robotics/",
    kind: "book",
  },
  orbSlam3: {
    label: "ORB-SLAM3 — visual, visual-inertial and multi-map SLAM",
    url: "https://github.com/UZ-SLAMLab/ORB_SLAM3",
    kind: "code",
  },
  opencvCalib: {
    label: "OpenCV — camera calibration tutorial",
    url: "https://docs.opencv.org/4.x/dc/dbb/tutorial_py_calibration.html",
    kind: "docs",
  },
  colmap: {
    label: "COLMAP — structure-from-motion and multi-view stereo",
    url: "https://colmap.github.io/",
    kind: "docs",
  },
  nerfstudio: {
    label: "Nerfstudio — train and view neural scene representations",
    url: "https://docs.nerf.studio/",
    kind: "docs",
  },
  mujoco: {
    label: "MuJoCo — physics simulator documentation",
    url: "https://mujoco.readthedocs.io/",
    kind: "docs",
  },
  isaacLab: {
    label: "NVIDIA Isaac Lab — GPU-parallel robot learning framework",
    url: "https://isaac-sim.github.io/IsaacLab/",
    kind: "docs",
  },
  drake: {
    label: "Drake — model-based design for robotics (Toyota Research Institute)",
    url: "https://drake.mit.edu/",
    kind: "docs",
  },
  walkInMinutes: {
    label: "Learning to Walk in Minutes Using Massively Parallel Deep RL",
    url: "https://arxiv.org/abs/2109.11978",
    kind: "paper",
  },
  gymnasium: {
    label: "Gymnasium — standard API for reinforcement learning environments",
    url: "https://gymnasium.farama.org/",
    kind: "docs",
  },
  spinningUp: {
    label: "Spinning Up in Deep RL — OpenAI",
    url: "https://spinningup.openai.com/",
    kind: "course",
  },
  cleanRl: {
    label: "CleanRL — single-file reference implementations of RL algorithms",
    url: "https://github.com/vwxyzjn/cleanrl",
    kind: "code",
  },
  aloha: {
    label: "ALOHA — Learning Fine-Grained Bimanual Manipulation (ACT)",
    url: "https://tonyzhaozh.github.io/aloha/",
    kind: "paper",
  },
} satisfies Record<string, Source>;
