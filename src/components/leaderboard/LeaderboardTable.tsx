import type { LeaderboardEntry } from "@/content/leaderboard.fixtures";
import { Skeleton } from "@/components/ui/skeleton";
import { ErrorState } from "@/components/ui/ErrorState";

interface LeaderboardTableProps {
  entries: LeaderboardEntry[];
  loading?: boolean;
  error?: boolean;
  onRetry?: () => void;
}

export function LeaderboardTable({
  entries,
  loading = false,
  error = false,
  onRetry,
}: LeaderboardTableProps) {
  if (error) {
    return (
      <ErrorState
        title="Unable to load leaderboard"
        description="The leaderboard table could not be displayed."
        onRetry={onRetry}
      />
    );
  }

  return (
    <div className="w-full overflow-x-auto rounded-xl border border-div">
      <table className="w-full min-w-[640px] border-collapse text-left">
        <caption className="sr-only">
          Community leaderboard showing member ranks, categories, points,
          and contributions.
        </caption>

        <thead className="bg-card">
          <tr className="border-b border-div">
            <th
              scope="col"
              className="px-5 py-4 text-xs font-semibold uppercase tracking-wide text-text2"
            >
              Rank
            </th>
            <th
              scope="col"
              className="px-5 py-4 text-xs font-semibold uppercase tracking-wide text-text2"
            >
              Member
            </th>
            <th
              scope="col"
              className="px-5 py-4 text-xs font-semibold uppercase tracking-wide text-text2"
            >
              Category
            </th>
            <th
              scope="col"
              className="px-5 py-4 text-right text-xs font-semibold uppercase tracking-wide text-text2"
            >
              Points
            </th>
            <th
              scope="col"
              className="px-5 py-4 text-right text-xs font-semibold uppercase tracking-wide text-text2"
            >
              Contributions
            </th>
          </tr>
        </thead>

        <tbody>
          {loading ? (
            Array.from({ length: 5 }).map((_, index) => (
              <tr key={index} className="border-b border-div">
                <td className="px-5 py-4">
                  <Skeleton className="h-4 w-8" />
                </td>
                <td className="px-5 py-4">
                  <Skeleton className="h-4 w-32" />
                </td>
                <td className="px-5 py-4">
                  <Skeleton className="h-4 w-28" />
                </td>
                <td className="px-5 py-4">
                  <Skeleton className="ml-auto h-4 w-16" />
                </td>
                <td className="px-5 py-4">
                  <Skeleton className="ml-auto h-4 w-12" />
                </td>
              </tr>
            ))
          ) : entries.length === 0 ? (
            <tr>
              <td
                colSpan={5}
                className="px-5 py-10 text-center text-sm text-text2"
              >
                No entries for this filter.
              </td>
            </tr>
          ) : (
            [...entries]
              .sort((a, b) => b.points - a.points)
              .map((entry, index) => (
                <tr
                  key={entry.memberName}
                  className="border-b border-div transition-colors last:border-b-0 hover:bg-card-hover"
                >
                  <td className="px-5 py-4 font-mono text-sm tabular-nums text-text2">
                    #{index + 1}
                  </td>
                  <th
                    scope="row"
                    className="px-5 py-4 text-sm font-medium text-fg"
                  >
                    {entry.memberName}
                  </th>
                  <td className="px-5 py-4 text-sm text-text2">
                    {entry.category}
                  </td>
                  <td className="px-5 py-4 text-right font-mono text-sm tabular-nums text-fg">
                    {entry.points.toLocaleString("en-IN")}
                  </td>
                  <td className="px-5 py-4 text-right font-mono text-sm tabular-nums text-text2">
                    {entry.contributions}
                  </td>
                </tr>
              ))
          )}
        </tbody>
      </table>
    </div>
  );
}
