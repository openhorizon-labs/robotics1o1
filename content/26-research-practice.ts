import type { Module } from "@/lib/types";
import { ref } from "./refs";

export const researchPractice: Module = {
  key: "research-practice",
  title: "Research practice",
  job: "Contributing, not just consuming",
  level: "frontier",
  prereqs: ["deployment"],
  lessons: [
    {
      slug: "reading-papers",
      title: "Reading papers",
      minutes: 16,
      summary:
        "A skill with a method, not a matter of reading more slowly.",
      body: [
        "Keshav's three-pass method is the standard because it works. The first pass is five minutes on title, abstract, section headings, and conclusions, answering only whether this paper is worth more of your time. The second reads the figures, tables, and results carefully but skips proofs, which is enough to summarize the contribution to someone else. The third reconstructs the work — following the derivations, questioning each assumption, and asking what you would have done differently. Most papers deserve the first pass, few the third.",
        "For robotics papers specifically, a handful of questions surface most problems. What hardware, and how many trials? Were the evaluation scenes the same as the training ones? Is the baseline tuned as carefully as the proposed method, or is it a strawman? Are failures reported at all? A paper claiming a large improvement from twenty trials per condition is reporting noise, and knowing that from the results table is a large part of reading the literature usefully.",
      ],
      keyIdeas: [
        "Three passes: triage in five minutes, grasp the contribution, then reconstruct.",
        "Most papers warrant only the first pass. Choose deliberately.",
        "Ask about hardware, trial counts, and whether eval scenes differ from training.",
        "An untuned baseline invalidates a comparison as surely as a bad method.",
      ],
      practice:
        "First-pass three papers in fifteen minutes and rank which deserves a second pass.",
      sources: [ref.howToRead, ref.robotLearningTutorial],
    },
    {
      slug: "reproducibility",
      title: "Reproducibility",
      minutes: 16,
      summary:
        "Why robotics results are unusually hard to reproduce, and what to do about it.",
      body: [
        "Robotics has a reproducibility problem beyond the usual machine-learning one, because results depend on physical setup that papers cannot fully specify. Lighting, exact object instances, table height, gripper wear, controller gains, and the specific robot unit all move numbers, and none of them fit in a methods section. Two labs running identical code on the same robot model routinely get materially different success rates.",
        "The responses are partial but real. Standardized hardware platforms and shared benchmark tasks make comparison meaningful; simulation benchmarks are fully reproducible and correspondingly less convincing about the physical world; and remotely accessible testbeds let others run your code on the same machine you did. As an author, the highest-value thing is to over-specify: release code, configs, checkpoints, the exact controller settings, and photographs of the setup. As a reader, treat any number whose setup you cannot reconstruct as an indication of direction rather than a measurement.",
      ],
      keyIdeas: [
        "Physical setup dominates results and is under-specified in nearly every paper.",
        "Standard platforms, shared benchmarks, and remote testbeds all help partially.",
        "Simulation benchmarks reproduce perfectly and prove less about reality.",
        "Over-specify as an author; discount unreconstructable numbers as a reader.",
      ],
      practice:
        "Take a recent paper and list what you would still need to reproduce it exactly.",
      sources: [ref.robotarium, ref.robotLearningTutorial, ref.lerobot],
    },
    {
      slug: "experimental-design",
      title: "Experimental design",
      minutes: 18,
      summary:
        "Designing a comparison that can actually distinguish the hypotheses.",
      body: [
        "State the hypothesis before running anything, and state what result would falsify it. That ordering matters because it prevents the most common failure in applied research — running experiments, finding a pattern, and constructing the hypothesis afterwards, which produces a claim with no evidence behind it despite the data being real. Decide the number of trials in advance too; stopping when the numbers look good is a way of guaranteeing they look good.",
        "Then isolate the variable. If the new method changes the architecture, the training data, and the controller together, a better success rate tells you nothing about which change mattered, and [[ablation|ablations]] exist to answer exactly that. Randomize the order of conditions, since operator skill and hardware wear drift within a session and will otherwise be attributed to whichever condition ran last. And define success before you look at the outcomes, because “mostly grasped it” is a judgement that will drift toward whichever method you hope wins.",
      ],
      keyIdeas: [
        "Write the hypothesis and its falsification condition before collecting data.",
        "Fix the trial count in advance; [[optional stopping]] manufactures results.",
        "Change one thing at a time, or ablate to recover what mattered.",
        "Randomize condition order and define success criteria before observing.",
      ],
      practice:
        "Write the hypothesis, trial count, and success criterion for your next experiment, in advance.",
      sources: [ref.robotLearningTutorial, ref.howToRead],
    },
    {
      slug: "statistics-for-claims",
      title: "Statistics for robotics claims",
      minutes: 18,
      summary:
        "The arithmetic that decides whether your result is real.",
      body: [
        "Robot trials are expensive, so sample sizes are small, and small binomial samples are far noisier than intuition suggests. Fourteen successes out of twenty gives a 95% [[confidence interval]] of roughly 48% to 86% by the Wilson method, or 50% to 90% by the quick approximation worked below — either way an interval wide enough to contain most competing methods. Reporting 70% without that interval implies a precision the experiment did not produce, and comparing two such numbers as though the larger is better is not a comparison at all.",
        "Two further hazards recur. Testing many variants and reporting the best is [[multiple comparisons]]: with twenty candidates you should expect one to look good by chance at the 5% level, which is why held-out confirmation of a selected winner matters. And [[seed variance]] in learned policies is often larger than the difference between methods, so a single training run per condition measures the seed rather than the method. Report the interval, report the seeds, and prefer a modest well-supported claim to a strong one that a competent reader will dismantle.",
      ],
      keyIdeas: [
        "Small binomial samples have very wide intervals — 14/20 spans roughly 48–86%.",
        "Report [[confidence-interval|confidence intervals]]; a bare percentage overstates precision.",
        "Picking the best of many variants requires held-out confirmation.",
        "[[Seed variance]] frequently exceeds the effect being claimed.",
      ],
      practice:
        "Compute the confidence intervals for 14/20 and 12/20 and check whether they overlap.",
      worked: {
        title: "How wide is a 14-out-of-20 success rate?",
        goal: "Put an honest interval on a typical hardware evaluation.",
        steps: [
          { note: "Start with the point estimate everyone reports." },
          { math: String.raw`\hat p = \frac{14}{20} = 0.70` },
          { note: "The standard error of a proportion depends on the rate and the sample size." },
          { math: String.raw`\begin{aligned} \mathrm{SE} &= \sqrt{\frac{\hat p\,(1 - \hat p)}{n}} \\ &= \sqrt{\frac{0.70 \times 0.30}{20}} \\ &= \sqrt{0.0105} = 0.102 \end{aligned}` },
          { note: "A 95% interval is roughly two standard errors either side." },
          { math: String.raw`\begin{aligned} & 0.70 \pm 1.96 \times 0.102 \\ ={} & 0.70 \pm 0.20 \\ ={} & [0.50,\ 0.90] \end{aligned}` },
          { note: "Compare against a method scoring 12/20, which reports as 60%." },
          { math: String.raw`\tfrac{12}{20} \to 0.60 \pm 0.21 = [0.39,\ 0.81]` },
          { note: "The intervals overlap almost entirely. Ten points of apparent difference is not evidence of a difference." },
        ],
        result: "Separating 70% from 60% with confidence needs roughly 350 trials per condition, not 20. Either run them, or report the interval and stop claiming an improvement.",
        symbols: [
          { tex: String.raw`\hat p`, say: "p hat", means: "The success rate you measured: 14 successes out of 20 trials." },
          { tex: String.raw`\mathrm{SE}`, say: "S E", means: String.raw`Standard error: how much $\hat p$ would wobble if you reran the whole experiment.` },
          { tex: "n", say: "n", means: "The number of trials, here 20." },
          { tex: "1.96", say: "one point nine six", means: "How many standard errors either side give a 95% interval. Often rounded to 2." },
        ],
      },
      sources: [ref.robotLearningTutorial, ref.vlaSurvey],
    },
    {
      slug: "writing-and-review",
      title: "Writing, reviewing, and contributing",
      minutes: 18,
      summary:
        "The part of research that determines whether anyone builds on your work.",
      body: [
        "A paper's job is to change what a reader can do, so structure it around the contribution rather than around your chronology. State the claim early, make clear what is genuinely new versus assembled from existing parts, and report limitations honestly — a paper that names its failure cases is more useful and, in practice, better received than one that hides them until a reviewer finds them. Every figure should answer a question the reader is already asking.",
        "Reviewing is where you learn fastest, because judging work rigorously is the same skill as producing it. Review as you would want to be reviewed: identify the contribution before criticizing, separate fatal flaws from things you would have done differently, and make criticisms specific enough to act on. And the largest contributions in robotics increasingly are not papers — a well-documented dataset, a reproducible benchmark, or a maintained library changes more of the field than a marginal accuracy improvement, because it changes what everyone else can attempt.",
      ],
      keyIdeas: [
        "Structure around the contribution, not the order you did the work.",
        "Name limitations explicitly. Hidden failure cases surface anyway, worse.",
        "Review specifically; separate fatal flaws from stylistic disagreement.",
        "Datasets, benchmarks, and libraries often contribute more than another paper.",
      ],
      practice:
        "Write your last project's contribution in two sentences, then delete every claim you cannot support.",
      sources: [ref.howToRead, ref.lerobot, ref.hfRobotics],
    },
  ],
};
