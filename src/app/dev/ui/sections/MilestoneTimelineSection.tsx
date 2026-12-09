import { MilestoneTimeline } from "@/components/about/MilestoneTimeline";
import { milestones } from "@/content/about";

export default function MilestoneTimelineSection() {
  return (
    <section id="milestone-timeline" className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold">MilestoneTimeline</h2>
        <p className="mt-1 text-sm text-fg3">
          Vertical year timeline with a filled dot and div connector.
        </p>
      </div>
      <div className="rounded-xl border border-line-strong bg-card p-5">
        <MilestoneTimeline milestones={milestones} />
      </div>
    </section>
  );
}
