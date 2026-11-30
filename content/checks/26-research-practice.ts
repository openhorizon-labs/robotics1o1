import type { ModuleChecks } from "@/lib/types";

export const researchPractice: ModuleChecks = {
  "reading-papers": [
    {
      prompt: "You have twenty new papers and one afternoon. What does the three-pass method suggest?",
      options: [
        "Do a full third pass on each paper, working through them in order",
        "Give each a five-minute first pass, then choose the few that deserve a deeper read",
        "Read only the proofs, since they decide whether a paper is right",
      ],
      answer: 1,
      why: "The first pass is a five-minute triage. Most papers deserve only that; few deserve the third.",
    },
    {
      prompt: "After a second pass through a paper, what should you be able to do?",
      options: [
        "Reconstruct every derivation and question each assumption",
        "Decide only whether the paper is worth more of your time",
        "Summarise its contribution to someone else",
      ],
      answer: 2,
      why: "The second pass reads figures, tables and results carefully but skips proofs, which is enough to explain the contribution. Reconstruction is the third pass.",
    },
    {
      prompt: "A robotics paper claims a large gain over a baseline that was not tuned, using twenty trials per condition. How should you read it?",
      options: [
        "Sceptically: it is likely noise against a weak baseline",
        "As strong evidence, since twenty trials per condition is standard",
        "As sound, as long as the paper also reports its failures",
      ],
      answer: 0,
      why: "A large improvement from twenty trials per condition is reporting noise, and an untuned baseline invalidates a comparison as surely as a bad method.",
    },
  ],
  reproducibility: [
    {
      prompt: "Two labs run identical code on the same robot model and get clearly different success rates. What does the lesson say is the usual explanation?",
      options: [
        "A hidden bug in one lab's copy of the shared code",
        "Unreported physical set-up, from lighting to gripper wear",
        "Random seeds, which always outweigh the hardware differences",
      ],
      answer: 1,
      why: "Lighting, object instances, table height, gripper wear and controller gains all move the numbers, and none of them fit in a methods section.",
    },
    {
      prompt: "What is the trade-off of a simulation benchmark?",
      options: [
        "It is more convincing about the real world but hard to reproduce",
        "It removes the need for any hardware evaluation",
        "It reproduces perfectly but says less about the physical world",
      ],
      answer: 2,
      why: "Simulation benchmarks are fully reproducible and correspondingly less convincing about reality.",
    },
    {
      prompt: "As an author, what is the most valuable thing you can do for reproducibility?",
      options: [
        "Over-specify everything, down to controller settings and set-up photos",
        "Report only your best run, so the headline result is clear",
        "Keep the set-up description brief, to leave more room for the results section",
      ],
      answer: 0,
      why: "Release code, configs, checkpoints, exact controller settings and photographs of the set-up, because so much depends on things a paper cannot say.",
    },
  ],
  "experimental-design": [
    {
      prompt: "You stop running trials as soon as your new method pulls ahead. What is wrong with that?",
      options: [
        "Stopping when the numbers look good is a way of guaranteeing they look good",
        "Nothing, since it saves expensive robot time",
        "It is a multiple comparisons problem across trials",
      ],
      answer: 0,
      why: "This is optional stopping. Stopping when the numbers look good guarantees they look good, so fix the trial count in advance.",
    },
    {
      prompt: "A new method changes the architecture, the training data and the controller at once, and success improves. What is the main problem with this comparison?",
      options: [
        "Three changes are too few to produce a visible effect",
        "It cannot show which of the three changes mattered",
        "Success rates cannot be compared across different controllers",
      ],
      answer: 1,
      why: "Changing several things together hides which one mattered. Change one thing at a time, or use ablations to recover it.",
    },
    {
      prompt: "Why write down the hypothesis, and what would falsify it, before running anything?",
      options: [
        "Reviewers require the hypothesis to appear in the abstract of the paper",
        "It lets you run fewer trials",
        "A hypothesis built after seeing the data has no evidence behind it",
      ],
      answer: 2,
      why: "Finding a pattern and then constructing the hypothesis is the most common failure in applied research. The data are real but they do not support the claim.",
    },
  ],
  "statistics-for-claims": [
    {
      prompt: "A method succeeds on 14 of 20 trials. Using the worked example's approach, roughly what is the 95% interval on its success rate?",
      options: [
        "0.68 to 0.72",
        "0.60 to 0.80",
        "0.50 to 0.90",
        "0.20 to 1.00",
      ],
      answer: 2,
      why: "The standard error is √(0.70 × 0.30 / 20) ≈ 0.10, and about two of those either side of 0.70 gives roughly 0.50 to 0.90. That is wide enough to contain most competing methods.",
    },
    {
      prompt: "You train twenty variants, test each, and report the one that looks best at the 5% level. What does the lesson say you still need?",
      options: [
        "A larger learning rate for the winner",
        "Held-out confirmation of the chosen winner",
        "A single training seed per variant, to keep things fair",
      ],
      answer: 1,
      why: "This is multiple comparisons: with twenty candidates, you should expect one to look good by chance at the 5% level.",
    },
    {
      prompt: "Methods A and B were each trained once, and A beats B by a few points. Why is that weak evidence?",
      options: [
        "Seed variance is often larger than the gap, so one run measures the seed rather than the method",
        "One training run always overstates success",
        "B was probably tested first, when the hardware was less worn",
      ],
      answer: 0,
      why: "Seed variance often exceeds the difference between methods, so a single run per condition measures the seed rather than the method.",
    },
  ],
  "writing-and-review": [
    {
      prompt: "How should a paper be structured?",
      options: [
        "Around its contribution, not the order you did the work",
        "In the order the work was done, so readers can follow the process",
        "Around the related work, before your own method",
      ],
      answer: 0,
      why: "A paper's job is to change what a reader can do, so it should lead with the claim and what is genuinely new.",
    },
    {
      prompt: "Reviewing a paper, you would have chosen a different baseline network, but theirs is reasonable. How should this appear in your review?",
      options: [
        "As a fatal flaw, since the baseline choice decides the whole result",
        "As a preference, kept clearly apart from any fatal flaws",
        "Not at all, since reviews should only praise",
      ],
      answer: 1,
      why: "Good reviewing separates fatal flaws from things you would have done differently, and makes criticism specific enough to act on.",
    },
    {
      prompt: "Why might a well-documented dataset contribute more than another paper with a small accuracy gain?",
      options: [
        "Datasets are easier to publish than papers in the main venues",
        "Datasets are not reviewed",
        "Datasets replace the need for evaluation",
        "It changes what everyone else can attempt",
      ],
      answer: 3,
      why: "Datasets, benchmarks and maintained libraries change what the whole field can try, which a marginal improvement does not.",
    },
  ],
};
