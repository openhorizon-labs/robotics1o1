import type { ModuleChecks } from "@/lib/types";

export const locomotion: ModuleChecks = {
  underactuation: [
    {
      prompt: "Why is a bolted-down arm fully actuated while a walking robot is not?",
      options: [
        "The arm is light enough for its motors to overpower gravity",
        "Only the arm has a motor for every degree of freedom",
        "The walker has more motors than it has degrees of freedom",
        "The arm's dynamic model is always more accurate",
      ],
      answer: 1,
      why: "Fully actuated means a motor per degree of freedom, so any acceleration is achievable. A walker has no motor between its feet and the ground.",
    },
    {
      prompt: "A standing legged robot is pushed sideways. Why must it step rather than simply push back?",
      options: [
        "It cannot accelerate its centre of mass at will",
        "Its motors are too weak to resist a push of any size",
        "Stepping always uses less energy than pushing back",
      ],
      answer: 0,
      why: "It can only push where it is touching, and only in directions friction allows. Recovery from a disturbance may require several steps.",
    },
    {
      prompt: "What does the lesson treat as the real control input for a legged robot?",
      options: [
        "The instantaneous torque at each joint",
        "The force between the foot and the ground",
        "Where the next foot is placed",
        "The speed of the swing leg",
      ],
      answer: 2,
      why: "You cannot cancel the dynamics and track a trajectory, so you plan where to place the next foot rather than what force to apply now.",
    },
  ],
  "simple-models": [
    {
      prompt: "Why is a thirty-degree-of-freedom humanoid planned as a point mass on a stick?",
      options: [
        "Its full dynamics are too complex to plan with at control rates",
        "A point mass on a stick is an exact model of a humanoid",
        "Humanoids carry most of their mass in their feet",
        "Joint-level dynamics cannot be written down for a humanoid",
      ],
      answer: 0,
      why: "Full humanoid dynamics are too complex to plan with directly at control rates. Templates are wrong in detail but right about how the centre of mass moves.",
    },
    {
      prompt: "You need a template model that captures running and hopping. Which one fits?",
      options: [
        "The linear inverted pendulum",
        "A rigid point mass with no leg",
        "A fully actuated arm model",
        "The spring-loaded inverted pendulum",
      ],
      answer: 3,
      why: "The spring-loaded inverted pendulum adds a compliant leg to the point mass, which is what captures running and hopping.",
    },
    {
      prompt: "In the standard layered structure for a legged robot, which job belongs to the template model?",
      options: [
        "Solving for the joint torques on the real machine",
        "Enforcing contact constraints and joint limits",
        "Planning the centre-of-mass path and the footstep locations",
        "Modelling every link's inertia exactly",
      ],
      answer: 2,
      why: "The template plans the centre-of-mass trajectory and footsteps at low dimension. A whole-body controller then finds joint torques that realize the plan while respecting contact and limits.",
    },
  ],
  "balance-and-footsteps": [
    {
      prompt: "A robot stands still on both feet. What is the condition for static balance?",
      options: [
        "The centre of mass is held as low as it can go",
        "The capture point lies outside the support polygon",
        "The centre of mass projects inside the support polygon",
        "Every joint torque is zero",
      ],
      answer: 2,
      why: "Static balance means keeping the ground projection of the centre of mass inside the support polygon formed by the feet.",
    },
    {
      prompt: "What is the zero-moment point?",
      options: [
        "The geometric centre of the support polygon formed by the feet",
        "Where the net ground reaction produces no horizontal moment",
        "The place a foot must go to bring the robot to a stop",
        "The point where the centre of mass reaches its highest",
      ],
      answer: 1,
      why: "The zero-moment point is where the net ground reaction produces no horizontal moment. It generalizes static balance to walking.",
    },
    {
      prompt: "A standing robot is shoved. Its controller computes a capture point from the centre of mass position and velocity. What is that point used for?",
      options: [
        "As the target for the next footstep, to bring the robot to a stop",
        "As a check that the zero-moment point is still inside the feet",
        "As an estimate of where on the body the shove was applied",
      ],
      answer: 0,
      why: "The capture point is where you must place a foot to come to a stop. It turns a stability question into a target location for the footstep planner.",
    },
  ],
  "whole-body-control": [
    {
      prompt: "In a stack with MPC running above a whole-body QP, what does the MPC layer do?",
      options: [
        "Solves for every joint torque in each control cycle",
        "Plans the whole walk once, before the robot starts moving",
        "Replaces the whole-body QP on modern robots",
        "Re-plans contacts and centre-of-mass path over about a second",
      ],
      answer: 3,
      why: "MPC sits above the whole-body QP, re-planning contacts and the centre-of-mass trajectory over roughly a second. The QP below it solves for joint torques each cycle.",
    },
    {
      prompt: "In a whole-body QP, how do friction cones and torque limits enter the problem?",
      options: [
        "As weights in the objective",
        "As constraints",
        "As checks run after the solve",
        "They are left out to keep it fast",
      ],
      answer: 1,
      why: "The equations of motion, friction cones, torque limits and contact constraints all enter as constraints, not afterthoughts.",
    },
    {
      prompt: "A humanoid carrying a tray is nudged. The QP cannot both keep balance and hold the tray perfectly level. Which usually wins?",
      options: [
        "Keeping the tray level",
        "Whichever needs the larger torque",
        "Balance",
      ],
      answer: 2,
      why: "Competing objectives are resolved by weights or a strict priority order, and balance usually outranks the task.",
    },
  ],
};
