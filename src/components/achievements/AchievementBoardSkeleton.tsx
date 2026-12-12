import { SectionHeader } from "@/components/ui/SectionHeader";
import { AchievementCardSkeleton } from "@/components/achievements/AchievementCardSkeleton";
import { Skeleton } from "@/components/ui/skeleton";

export function AchievementBoardSkeleton() {
  return (
    <section
      aria-label="Loading achievements"
      className="mx-auto w-full max-w-7xl min-w-0 space-y-8 px-4 py-10 sm:px-6 lg:px-8"
    >
      <SectionHeader
        keyword="RECOGNITION"
        descriptor="Achievements earned by CoRE"
        description="Verified awards, publications, and milestones from our community."
        as="h1"
      />
      <div className="flex gap-2 overflow-hidden" aria-hidden="true">
        {Array.from({ length: 4 }, (_, index) => (
          <Skeleton key={index} className="h-11 w-24 shrink-0 rounded-full" />
        ))}
      </div>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: 6 }, (_, index) => (
          <AchievementCardSkeleton key={index} />
        ))}
      </div>
    </section>
  );
}
