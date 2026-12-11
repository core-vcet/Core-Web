export function PeopleScrollerSkeleton() {
  return (
    <div
      aria-label="Loading community leads"
      aria-busy="true"
      className="flex gap-4 overflow-hidden"
    >
      {Array.from({ length: 3 }, (_, index) => (
        <div
          key={index}
          aria-hidden="true"
          className="w-[min(58vw,18rem)] shrink-0 border border-line bg-card p-3"
        >
          <div className="aspect-[4/5] animate-pulse bg-elev" />
          <div className="mt-4 h-7 w-3/4 animate-pulse bg-elev" />
          <div className="mt-3 h-4 w-1/2 animate-pulse bg-elev" />
          <div className="mt-2 h-4 w-1/3 animate-pulse bg-elev" />
        </div>
      ))}
    </div>
  );
}
