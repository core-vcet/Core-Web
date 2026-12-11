export function MemberRowSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="flex w-full items-start gap-3 border-b border-div px-3 py-3 sm:items-center sm:px-4"
    >
      <div className="h-10 w-10 shrink-0 animate-pulse rounded-full bg-elev" />

      <div className="flex min-w-0 flex-1 flex-col gap-2 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
        <div className="flex-1 space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <div className="h-4 w-36 animate-pulse rounded bg-elev" />
            <div className="h-3.5 w-24 animate-pulse rounded bg-elev" />
            <div className="h-3 w-12 animate-pulse rounded bg-elev" />
          </div>
          <div className="flex items-center gap-3">
            <div className="h-3 w-20 animate-pulse rounded bg-elev" />
            <div className="h-3 w-16 animate-pulse rounded bg-elev" />
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <div className="h-6 w-14 animate-pulse rounded-full bg-elev" />
          <div className="h-6 w-16 animate-pulse rounded-full bg-elev" />
          <div className="h-6 w-12 animate-pulse rounded-full bg-elev" />
        </div>
      </div>
    </div>
  );
}