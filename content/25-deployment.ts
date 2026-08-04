import type { Module } from "@/lib/types";
import { ref } from "./refs";

export const deployment: Module = {
  key: "deployment",
  title: "Deployment",
  job: "Making it work outside the lab",
  level: "frontier",
  prereqs: ["imitation", "vla", "hri"],
  lessons: [
    {
      slug: "policies-on-hardware",
      title: "Running learned policies on hardware",
      minutes: 18,
      summary:
        "Putting a model inside a control loop that has physical consequences.",
      body: [
        "A policy that outputs actions at 10 Hz cannot drive joints that need commands at 1 kHz. The standard structure is a slow policy producing targets and a fast controller tracking them — which means the policy's real behaviour depends on the controller underneath it, and swapping that controller changes performance even though the weights never moved. This coupling surprises people repeatedly, so record the low-level controller configuration alongside the checkpoint.",
        "The other hazard is silent degradation. A policy does not throw an exception when the scene drifts out of distribution; it just gets worse. Deployed systems therefore need monitoring on inputs as well as outputs — detecting when observations no longer resemble training data, and falling back to a conservative behaviour rather than continuing confidently.",
      ],
      keyIdeas: [
        "Slow policy, fast controller. The interface between them is a design decision.",
        "Changing the low-level controller changes policy behaviour without retraining.",
        "Version the controller config with the checkpoint; they are one artefact.",
        "Monitor for [[distribution shift]]. Degradation is silent by default.",
      ],
      practice:
        "Change your low-level gains without retraining and measure the change in task success.",
      sources: [ref.lerobot, ref.robotLearningTutorial, ref.vlaSurvey],
    },
    {
      slug: "evaluation",
      title: "Evaluating on real hardware",
      minutes: 18,
      summary:
        "The most underestimated part of robot learning, and the easiest to do badly.",
      body: [
        "Hardware evaluation is slow, noisy, and expensive, and success rates swing with lighting, object placement, operator habits, and mechanical wear. A twenty-trial comparison between two checkpoints routinely produces a difference that is entirely noise. Fix the protocol before you run it: identical scene resets, a stated trial count, an unambiguous success criterion written down in advance, and randomized ordering between the conditions you are comparing.",
        "Report results with their uncertainty. “70% versus 60%” across twenty trials each is not a result; the [[confidence-interval|confidence intervals]] overlap heavily. This matters practically, not just academically. Teams routinely ship a worse checkpoint because a small-sample evaluation favoured it, then spend weeks debugging a regression that was a measurement error all along. Toyota Research Institute's examination of large behaviour models is worth reading precisely because it treats evaluation as the research contribution: blind A/B testing, many trials, and statistical significance applied to claims the field usually makes on far weaker evidence.",
      ],
      keyIdeas: [
        "Fix resets, trial count, and success criteria before running the comparison.",
        "Randomize condition order; operator and wear effects drift over a session.",
        "Report [[confidence-interval|confidence intervals]]. Twenty trials cannot resolve ten points.",
        "Keep a fixed regression suite so results stay comparable across months.",
      ],
      practice:
        "Compute the confidence interval on 14 successes out of 20 and see how wide it is.",
      sources: [ref.lbm, ref.lbmSite, ref.robotLearningTutorial],
    },
    {
      slug: "onboard-compute",
      title: "Onboard compute, latency, and power",
      minutes: 16,
      summary:
        "The physical budget that decides which model you can actually run.",
      body: [
        "Everything has to run on the robot, on a power budget that comes out of the same battery driving the motors. That constrains model size directly, and the constraint is harder than cloud inference intuitions suggest: a model that is comfortable on a workstation GPU may not fit thermally or electrically on a mobile platform, and [[thermal throttling]] turns a working policy into an intermittently working one.",
        "Latency is a whole-loop property, not a model property. Sensor exposure, transfer, preprocessing, inference, postprocessing, and actuation command transmission all add up, and it is the total that determines whether the robot can react to something that moves. Measure the full loop end to end. Offloading to a server trades onboard compute for network latency and a new failure mode — a robot mid-motion when connectivity drops needs a defined safe behaviour, decided in advance.",
      ],
      keyIdeas: [
        "Compute and motors share one power and thermal budget.",
        "Thermal throttling degrades policies intermittently and confusingly.",
        "Measure end-to-end loop latency, not model inference time.",
        "Offloading adds network failure modes. Define the disconnect behaviour.",
      ],
      practice:
        "Time every stage of your perception-to-action loop and find which dominates.",
      sources: [ref.groot, ref.isaac, ref.lerobot],
    },
    {
      slug: "safety-envelopes",
      title: "Safety envelopes and e-stops",
      minutes: 14,
      summary:
        "The layer that has to work when everything above it is wrong.",
      body: [
        "Every layer above this one — planner, controller, learned policy — can be wrong, and on a machine with enough torque to break a wrist that is not acceptable. Safety is a separate, simple, independently verified layer: joint and velocity limits enforced below the controller, a monitored workspace boundary, and a torque threshold that halts motion on unexpected contact. It must not share code, or a process, with the thing it is protecting against.",
        "The [[e-stop|emergency stop]] is hardware. It cuts power to the drives through a physical circuit no software fault can bypass, and its job is not “the program exits” but “the motors stop making torque.” This matters more, not less, as policies become learned: a model whose behaviour you cannot verify makes an independently verifiable safety layer the only thing you can actually make guarantees about. Test the stop on the real machine, know where every button is before powering up, and never let a person stand inside the workspace of a moving arm that has not earned that trust.",
      ],
      keyIdeas: [
        "Safety limits live below the controller and are verified separately.",
        "Simpler is safer. This layer should be readable in one sitting.",
        "The e-stop is a hardware circuit, not a software path.",
        "Unverifiable learned policies make the independent safety layer more important.",
      ],
      practice:
        "Locate every e-stop on your setup and confirm each one cuts drive power.",
      sources: [ref.vlaSurvey, ref.isaac, ref.mitManip],
    },
  ],
};
