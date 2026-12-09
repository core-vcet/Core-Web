import type { Milestone } from "@/content/about";

export function MilestoneTimeline({
  milestones,
}: {
  milestones: Milestone[];
}) {
  return (
    <ol className="border-l border-div">
      {milestones.map((milestone) => (
        <li
          key={`${milestone.year}-${milestone.label}-${milestone.title}`}
          className="relative pb-8 pl-7 last:pb-0"
        >
          <span
            className="absolute left-[-5px] top-1 h-[9px] w-[9px] rounded-full bg-text"
            aria-hidden="true"
          />
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <time className="font-mono text-sm font-semibold text-fg">
              {milestone.year}
            </time>
            <span className="font-mono text-xs uppercase tracking-wider text-fg3">
              {milestone.label}
            </span>
          </div>
          <h3 className="mt-2 text-lg font-semibold text-fg">
            {milestone.title}
          </h3>
          {milestone.description && (
            <p className="mt-1 max-w-xl text-sm leading-relaxed text-fg2">
              {milestone.description}
            </p>
          )}
        </li>
      ))}
    </ol>
  );
}
