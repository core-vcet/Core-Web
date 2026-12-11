import { Podium } from "@/components/leaderboard/Podium";
import { leaderboardFixtures } from "@/content/leaderboard.fixtures";

const topThree = leaderboardFixtures.slice(0, 3);

export function PodiumSection() {
  return (
    <section id="leaderboard-podium" className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold text-fg">Leaderboard Podium</h2>
        <p className="mt-1 text-sm text-fg3">
          Monochrome top-three contributor cards, including loading and empty
          states.
        </p>
      </div>

      <div className="space-y-6 rounded-xl border border-line-strong bg-card p-5">
        <div className="space-y-3">
          <h3 className="text-lg font-medium text-fg">Three contributors</h3>
          <Podium entries={topThree} />
        </div>

        <div className="space-y-3">
          <h3 className="text-lg font-medium text-fg">Loading state</h3>
          <Podium entries={[]} loading />
        </div>

        <div className="space-y-3">
          <h3 className="text-lg font-medium text-fg">Empty state</h3>
          <Podium entries={[]} />
        </div>

        <div className="space-y-3">
          <h3 className="text-lg font-medium text-fg">Error state</h3>
          <Podium entries={[]} error onRetry={() => console.info("Retry podium demo")} />
        </div>
      </div>
    </section>
  );
}

export default PodiumSection;
