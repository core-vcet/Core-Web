import { AchievementCard } from "@/components/achievements/AchievementCard";
import { AchievementCardSkeleton } from "@/components/achievements/AchievementCardSkeleton";
import type { AchievementCardData } from "@/components/achievements/types";

const demoAchievements: AchievementCardData[] = [
  {
    id: "verified-no-certificate",
    title: "Smart India Hackathon National Finalist",
    description:
      "A CoRE team was selected as a national finalist after presenting its solution to the judging panel.",
    issuer: "Smart India Hackathon",
    awardedAt: "2025-12-10T00:00:00.000Z",
    category: "competition",
    team: [
      { id: "member-1", name: "Aarav Rao" },
      { id: "member-2", name: "Maya Shetty" },
    ],
  },
  {
    id: "long-title",
    title:
      "Outstanding Research Publication for a Low-Cost, Energy-Efficient Smart Agriculture Monitoring System",
    description:
      "A student research paper documenting a practical sensor network and its field evaluation.",
    issuer: "Journal of Emerging Engineering Research",
    awardedAt: "2024-08-15T00:00:00.000Z",
    category: "publication",
    certificateUrl:
      "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=1200&q=80",
    team: [
      { id: "member-3", name: "Nisha Bhat" },
      { id: "member-4", name: "Rohan Kini" },
      { id: "member-5", name: "Isha Pai" },
      { id: "member-6", name: "Dev Shetty" },
      { id: "member-7", name: "Ananya Rao" },
      { id: "member-8", name: "Kiran Poojary" },
    ],
    project: { slug: "smart-agriculture-demo", title: "Smart Agriculture" },
  },
];

export function AchievementCardSection() {
  return (
    <section id="achievement-card" className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold text-fg">AchievementCard</h2>
        <p className="mt-1 text-sm text-fg3">
          Verified cards, missing certificates, long titles, large teams, and loading.
        </p>
      </div>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
        {demoAchievements.map((achievement) => (
          <AchievementCard key={achievement.id} achievement={achievement} />
        ))}
        <div className="space-y-2">
          <p className="text-sm text-fg3">Loading state</p>
          <AchievementCardSkeleton />
        </div>
      </div>
    </section>
  );
}
