export interface HomeMetrics {
  projects: number;
  events: number;
  members: number;
  achievements: number;
}

export interface MetricsBarProps {
  metrics: HomeMetrics;
}

const METRIC_ITEMS = [
  { key: "projects", label: "Projects" },
  { key: "events", label: "Events" },
  { key: "members", label: "Members" },
  { key: "achievements", label: "Achievements" },
] as const;

export function MetricsBar({ metrics }: MetricsBarProps) {
  return (
    <section
      aria-label="CoRE community statistics"
      className="grid grid-cols-2 md:grid-cols-4"
    >
      {METRIC_ITEMS.map((item, index) => (
        <div
          key={item.key}
          className={[
            "min-w-0 px-3 py-4 sm:px-5",
            index === 1 || index === 3 ? "border-l border-div" : "",
            index === 2 ? "border-t border-div md:border-t-0 md:border-l" : "",
            index === 3 ? "border-t border-div md:border-t-0" : "",
          ].join(" ")}
        >
          <p className="break-all font-mono text-2xl font-bold leading-tight text-fg">
            {new Intl.NumberFormat("en-IN").format(metrics[item.key])}
          </p>
          <p className="mt-1 break-words text-xs font-medium text-fg3">
            {item.label}
          </p>
        </div>
      ))}
    </section>
  );
}
