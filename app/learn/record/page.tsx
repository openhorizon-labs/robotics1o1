import type { Metadata } from "next";
import { LearningRecord } from "@/components/learning-record";
import { SiteHeader } from "@/components/site-header";
import { learnOutline } from "@/lib/learn";

export const metadata: Metadata = {
  title: "Learning record",
  description: "A printable, self-reported record of your progress through Robotics 1O1.",
  robots: { index: false, follow: false },
  alternates: { canonical: "/learn/record" },
};

export default function RecordPage() {
  return (
    <div className="mx-auto max-w-5xl px-5 sm:px-8 print:max-w-none print:px-0">
      <SiteHeader />
      <main>
        <LearningRecord outline={learnOutline()} />
      </main>
    </div>
  );
}
