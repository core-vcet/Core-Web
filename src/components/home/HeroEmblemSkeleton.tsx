
import { Skeleton } from "@/components/ui/skeleton";

interface HeroEmblemSkeletonProps {
  showNextEvent?: boolean;
}

export function HeroEmblemSkeleton({
  showNextEvent = true,
}: HeroEmblemSkeletonProps) {
  return (
    <section
      aria-label="Loading CoRE community section"
      aria-busy="true"
      className="mx-auto flex w-full max-w-md flex-col items-center gap-8"
    >
      <div className="relative flex aspect-square w-full max-w-[22rem] items-center justify-center">
        <div
          className="absolute inset-[5%] rounded-full border-2 border-dashed border-line"
          aria-hidden="true"
        />
        <Skeleton className="h-[65%] w-[65%] rounded-full" />
      </div>

      <div className="w-full">
        <Skeleton className="aspect-[4/3] w-full rounded-sm" />

        {showNextEvent && (
          <div className="flex items-center gap-4 border border-t-0 border-line bg-card px-4 py-3">
            <Skeleton className="h-4 w-12 shrink-0" />
            <Skeleton className="h-4 min-w-0 flex-1" />
            <Skeleton className="h-4 w-4 shrink-0" />
          </div>
        )}
      </div>
    </section>
  );
}
