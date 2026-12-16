import { PillarGrid } from "@/components/about/PillarGrid";
import { pillars } from "@/content/about";

export default function PillarGridSection() {
  return (
    <section id="pillar-grid" className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold">PillarGrid</h2>
        <p className="mt-1 text-sm text-fg3">
          The responsive grid used for Our Offerings on the home page.
        </p>
      </div>
      <div className="rounded-xl border border-line-strong bg-card p-5">
        <PillarGrid pillars={pillars} />
      </div>
    </section>
  );
}
