import type { Metadata } from "next";
import { Footer } from "@/components/footer";
import { LearnerDashboard } from "@/components/learner-dashboard";
import { SiteHeader } from "@/components/site-header";
import { stats } from "@/lib/course";
import { learnOutline } from "@/lib/learn";

export const metadata: Metadata = {
  title: "My learning",
  description:
    "Your progress through Robotics 1O1: where to pick up, check scores, streak, review queue, notes, and your exportable record.",
  // Personal and empty for crawlers: nothing here is worth indexing.
  robots: { index: false, follow: true },
  alternates: { canonical: "/learn" },
};

export default function LearnPage() {
  return (
    <div className="mx-auto max-w-5xl px-5 sm:px-8">
      <SiteHeader />
      <main>
        <LearnerDashboard outline={learnOutline()} />
      </main>
      <Footer stats={stats} />
    </div>
  );
}
