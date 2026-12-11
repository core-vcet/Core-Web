import type { Metadata } from "next";

import { LeaderboardBoard } from "@/components/leaderboard/LeaderboardBoard";

export const metadata: Metadata = {
  title: "Leaderboard",
  description: "Community contribution leaderboard concept preview.",
  robots: {
    index: false,
  },
};

export default function LeaderboardPage() {
  return <LeaderboardBoard />;
}
