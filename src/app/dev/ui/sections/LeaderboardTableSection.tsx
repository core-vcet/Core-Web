import { LeaderboardTable } from "@/components/leaderboard/LeaderboardTable";
import { leaderboardFixtures } from "@/content/leaderboard.fixtures";

export function LeaderboardTableSection() {
  return (
    <section id="leaderboard-table" className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold text-fg">Leaderboard Table</h2>
        <p className="mt-1 text-sm text-fg3">
          Responsive semantic table with 20 entries and loading, empty, and
          error states.
        </p>
      </div>

      <div className="space-y-6 rounded-xl border border-line-strong bg-card p-5">
        <div className="space-y-3">
          <h3 className="text-lg font-medium text-fg">20 contributors</h3>
          <LeaderboardTable entries={leaderboardFixtures} />
        </div>

        <div className="space-y-3">
          <h3 className="text-lg font-medium text-fg">Loading state</h3>
          <LeaderboardTable entries={[]} loading />
        </div>

        <div className="space-y-3">
          <h3 className="text-lg font-medium text-fg">Empty state</h3>
          <LeaderboardTable entries={[]} />
        </div>

        <div className="space-y-3">
          <h3 className="text-lg font-medium text-fg">Error state</h3>
          <LeaderboardTable
            entries={[]}
            error
            onRetry={() => console.info("Retry table demo")}
          />
        </div>
      </div>
    </section>
  );
}

export default LeaderboardTableSection;
