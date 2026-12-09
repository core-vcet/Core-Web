import { Skeleton } from "@/components/ui/skeleton";

const SKELETON_ITEMS = ["projects", "events", "members", "achievements"];

export function MetricsBarSkeleton() {
  return (
    <section
      aria-label="Loading community statistics"
      aria-busy="true"
      className="grid grid-cols-2 md:grid-cols-4"
    >
      {SKELETON_ITEMS.map((item, index) => (
        <div
          key={item}
          className={[
            "min-w-0 px-3 py-4 sm:px-5",
            index === 1 || index === 3 ? "border-l border-div" : "",
            index === 2 ? "border-t border-div md:border-t-0 md:border-l" : "",
            index === 3 ? "border-t border-div md:border-t-0" : "",
          ].join(" ")}
        >
          <Skeleton className="h-8 w-24 max-w-full" />
          <Skeleton className="mt-2 h-4 w-20 max-w-full" />
        </div>
      ))}
    </section>
  );
}
