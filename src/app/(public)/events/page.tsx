import type { Metadata } from "next";
import { Suspense } from "react";

import { EventsBoard } from "@/components/events/EventsBoard";
import { EventsBoardSkeleton } from "@/components/events/EventsBoardSkeleton";

export const metadata: Metadata = {
  title: "Events",
  description: "Explore events hosted by the CoRE community.",
};

export default function EventsPage() {
  return (
    <Suspense fallback={<EventsBoardSkeleton />}>
      <EventsBoard />
    </Suspense>
  );
}
