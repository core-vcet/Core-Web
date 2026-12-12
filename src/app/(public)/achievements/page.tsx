import type { Metadata } from "next";
import { Suspense } from "react";

import { AchievementsBoard } from "@/components/achievements/AchievementsBoard";
import { AchievementBoardSkeleton } from "@/components/achievements/AchievementBoardSkeleton";

export const metadata: Metadata = {
  title: "Achievements",
  description: "Verified awards, publications, and milestones earned by CoRE.",
};

export default function AchievementsPage() {
  return (
    <Suspense fallback={<AchievementBoardSkeleton />}>
      <AchievementsBoard />
    </Suspense>
  );
}
