import { SectionHeader } from "@/components/ui/SectionHeader";
import { EventPosterCardSkeleton } from "@/components/events/EventPosterCardSkeleton";

export function EventsBoardSkeleton() {
  return (
    <section
      className="mx-auto w-full max-w-7xl min-w-0 space-y-8 px-4 py-10 sm:px-6 lg:px-8"
      aria-label="Loading events"
    >
      <SectionHeader
        keyword="EVENTS"
        descriptor="made for the community"
        description="Discover upcoming events, workshops, and talks."
        as="h1"
      />
      <div className="flex gap-2 overflow-hidden" aria-hidden="true">
        {Array.from({ length: 4 }, (_, index) => (
          <div
            key={index}
            className="h-11 w-24 shrink-0 animate-pulse rounded-full bg-bg2"
          />
        ))}
      </div>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: 6 }, (_, index) => (
          <EventPosterCardSkeleton key={index} />
        ))}
      </div>
    </section>
  );
}
