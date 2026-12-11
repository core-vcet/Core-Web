import type { LeaderboardEntry } from "@/content/leaderboard.fixtures";
import { Skeleton } from "@/components/ui/skeleton";
import { ErrorState } from "@/components/ui/ErrorState";

interface PodiumProps {
  entries: LeaderboardEntry[];
  loading?: boolean;
  error?: boolean;
  onRetry?: () => void;
}

export function Podium({
  entries,
  loading = false,
  error = false,
  onRetry,
}: PodiumProps) {
  if (error) {
    return (
      <ErrorState
        title="Unable to load leaderboard"
        description="The leaderboard could not be displayed."
        onRetry={onRetry}
      />
    );
  }

  if (loading) {
    return (
      <section
        aria-label="Top contributors loading"
        className="grid grid-cols-1 gap-4 sm:grid-cols-3"
      >
        {[1, 2, 3].map((item) => (
          <div
            key={item}
            className="space-y-3 rounded-xl border border-div bg-card p-5"
          >
            <Skeleton className="h-8 w-12" />
            <Skeleton className="h-5 w-32" />
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-8 w-20" />
          </div>
        ))}
      </section>
    );
  }

  const topThree = [...entries]
    .sort((a, b) => b.points - a.points)
    .slice(0, 3);

  if (topThree.length === 0) {
    return (
      <p className="rounded-xl border border-div bg-card p-6 text-center text-sm text-text2">
        No entries for this filter.
      </p>
    );
  }

  return (
    <section aria-label="Top three contributors">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {topThree.map((entry, index) => (
          <article
            key={entry.memberName}
            className="flex min-w-0 flex-col gap-3 rounded-xl border border-div bg-card p-5"
          >
            <p className="font-display text-2xl text-fg">
              #{index + 1}
            </p>

            <div className="min-w-0">
              <h3 className="truncate text-lg font-semibold text-fg">
                {entry.memberName}
              </h3>
              <p className="mt-1 text-sm text-text2">
                {entry.category}
              </p>
              <p className="text-sm text-text3">
                {entry.semester}
              </p>
            </div>

            <div className="mt-auto flex items-baseline gap-2">
              <span className="font-mono text-2xl font-semibold tabular-nums text-fg">
                {entry.points.toLocaleString("en-IN")}
              </span>
              <span className="text-xs text-text2">points</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
