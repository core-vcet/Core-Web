"use client";

import * as React from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

import { EventPosterCard } from "@/components/events/EventPosterCard";
import { EventModal } from "@/components/events/EventModal";
import { EventsBoardSkeleton } from "@/components/events/EventsBoardSkeleton";
import { RegistrationModal } from "@/components/events/RegistrationModal";
import { ErrorState } from "@/components/ui/ErrorState";
import { SectionHeader } from "@/components/ui/SectionHeader";
import {
  getMyRegistrations,
  RegistrationApiError,
} from "@/lib/api/registrations";
import { useModalParam } from "@/lib/hooks/useModalParam";
import type { EventSummary } from "@/types/events";
import type { MyRegistrationItem } from "@/lib/api/registrations";

interface ApiEvent {
  slug: string;
  title: string;
  description: string;
  location: string | null;
  isOnline: boolean;
  startAt: string;
  capacity: number | null;
  registeredCount: number;
  bannerUrl: string | null;
  status: string;
  eligibility: string | null;
  series: { name: string; slug: string } | null;
}

interface EventsResponse {
  items: ApiEvent[];
  pagination: { totalPages: number };
}

const REGISTRATION_OPEN = "REGISTRATION_OPEN";
const COMPLETED_STATUSES = new Set(["COMPLETED", "ARCHIVED"]);

function mapStatus(status: string): EventSummary["status"] {
  if (status === REGISTRATION_OPEN) return "open";
  if (COMPLETED_STATUSES.has(status)) return "completed";
  return "closed";
}

function toEventSummary(event: ApiEvent): EventSummary {
  const eligibility = event.eligibility?.toLowerCase() ?? "";
  const audience =
    eligibility.includes("outside vcet") ||
    eligibility.includes("public") ||
    eligibility.includes("non-vcet")
      ? "open_to_all"
      : "vcet_only";

  return {
    slug: event.slug,
    title: event.title,
    series: event.series?.name ?? "Other",
    audience,
    startsAt: event.startAt,
    venue: event.location ?? (event.isOnline ? "Online" : "To be announced"),
    posterUrl: event.bannerUrl ?? undefined,
    capacity: event.capacity ?? 0,
    registeredCount: event.registeredCount,
    status: mapStatus(event.status),
  };
}

async function requestEvents(signal: AbortSignal): Promise<EventSummary[]> {
  const allEvents: EventSummary[] = [];
  let page = 1;
  let totalPages = 1;

  while (page <= totalPages) {
    const response = await fetch(
      `/api/events?timeframe=all&page=${page}&limit=50`,
      { signal },
    );
    const result = await response.json();
    if (
      !response.ok ||
      !result?.ok ||
      !Array.isArray(result.data?.items) ||
      !Number.isInteger(result.data?.pagination?.totalPages)
    ) {
      throw new Error("Unable to load events");
    }

    const data = result.data as EventsResponse;
    allEvents.push(...data.items.map(toEventSummary));
    totalPages = data.pagination.totalPages;
    page += 1;
  }

  return allEvents;
}

function sortEvents(events: EventSummary[]) {
  const statusOrder: Record<EventSummary["status"], number> = {
    open: 0,
    closed: 1,
    completed: 2,
  };
  return [...events].sort(
    (first, second) =>
      statusOrder[first.status] - statusOrder[second.status] ||
      new Date(first.startsAt).getTime() - new Date(second.startsAt).getTime(),
  );
}

export function EventsBoard() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [eventSlug, openEvent, closeEvent] = useModalParam("event");
  const [events, setEvents] = React.useState<EventSummary[]>([]);
  const [registrations, setRegistrations] = React.useState<MyRegistrationItem[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState(false);
  const [registrationsError, setRegistrationsError] = React.useState(false);
  const [retry, setRetry] = React.useState(0);
  const [registrationEvent, setRegistrationEvent] =
    React.useState<EventSummary | null>(null);
  const seriesParam = searchParams.get("series") ?? "";
  const series = React.useMemo(
    () => Array.from(new Set(events.map((event) => event.series))).sort(),
    [events],
  );
  const selectedSeries = series.includes(seriesParam) ? seriesParam : "";
  const filteredEvents = sortEvents(
    selectedSeries
      ? events.filter((event) => event.series === selectedSeries)
      : events,
  );
  const registration = registrations.find(
    (item) => item.event.slug === eventSlug,
  );

  React.useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError(false);
    requestEvents(controller.signal)
      .then(setEvents)
      .catch((fetchError: unknown) => {
        if (controller.signal.aborted) return;
        console.error("[EventsBoard] Error fetching events:", fetchError);
        setError(true);
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, [retry]);

  const loadRegistrations = React.useCallback(async () => {
    setRegistrationsError(false);
    try {
      const result = await getMyRegistrations();
      setRegistrations(result);
    } catch (fetchError) {
      if (fetchError instanceof RegistrationApiError && fetchError.status === 401) {
        setRegistrations([]);
        return;
      }
      console.error("[EventsBoard] Error fetching registrations:", fetchError);
      setRegistrationsError(true);
    }
  }, []);

  React.useEffect(() => {
    void loadRegistrations();
  }, [loadRegistrations]);

  function selectSeries(nextSeries: string) {
    const params = new URLSearchParams(searchParams.toString());
    if (nextSeries) params.set("series", nextSeries);
    else params.delete("series");
    const query = params.toString();
    router.replace(query ? `${pathname}?${query}` : pathname, {
      scroll: false,
    });
  }

  function handleTabKeyDown(
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) {
    const tabs = ["", ...series];
    let nextIndex: number | undefined;
    if (event.key === "ArrowRight") nextIndex = (index + 1) % tabs.length;
    if (event.key === "ArrowLeft")
      nextIndex = (index - 1 + tabs.length) % tabs.length;
    if (event.key === "Home") nextIndex = 0;
    if (event.key === "End") nextIndex = tabs.length - 1;
    if (nextIndex === undefined) return;
    event.preventDefault();
    document.getElementById(`event-series-tab-${nextIndex}`)?.focus();
    selectSeries(tabs[nextIndex]);
  }

  if (loading) {
    return <EventsBoardSkeleton />;
  }

  return (
    <section className="mx-auto w-full max-w-7xl min-w-0 space-y-8 px-4 py-10 sm:px-6 lg:px-8">
      <SectionHeader
        keyword="EVENTS"
        descriptor="made for the community"
        description="Discover upcoming events, workshops, and talks."
        as="h1"
      />

      {error ? (
        <ErrorState
          title="Unable to load events"
          description="Events could not be loaded. Please try again."
          onRetry={() => setRetry((current) => current + 1)}
        />
      ) : (
        <div className="space-y-6">
          <div
            role="tablist"
            aria-label="Filter events by series"
            className="flex max-w-full gap-2 overflow-x-auto overscroll-x-contain pb-2"
          >
            {["", ...series].map((tab, index) => {
              const selected = selectedSeries === tab;
              return (
                <button
                  key={tab || "all"}
                  id={`event-series-tab-${index}`}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls="events-grid"
                  tabIndex={selected ? 0 : -1}
                  onClick={() => selectSeries(tab)}
                  onKeyDown={(event) => handleTabKeyDown(event, index)}
                  className={[
                    "min-h-11 shrink-0 rounded-full border px-4 text-sm font-medium transition-colors",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fg",
                    selected
                      ? "border-btn bg-btn text-btn-text"
                      : "border-line-strong bg-transparent text-fg hover:bg-card-hover",
                  ].join(" ")}
                >
                  {tab || "All"}
                </button>
              );
            })}
          </div>

          {registrationsError && (
            <div
              role="alert"
              className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-line p-4 text-sm text-fg2"
            >
              <span>Your registration status could not be loaded.</span>
              <button
                type="button"
                onClick={() => void loadRegistrations()}
                className="min-h-11 font-medium text-fg underline"
              >
                Retry
              </button>
            </div>
          )}

          {filteredEvents.length === 0 ? (
            <div className="rounded-xl border border-line p-8 text-center">
              <p className="font-semibold text-fg">
                No events in this series yet. Browse another series or check
                back soon.
              </p>
            </div>
          ) : (
            <div
              id="events-grid"
              role="tabpanel"
              aria-labelledby={`event-series-tab-${["", ...series].indexOf(
                selectedSeries,
              )}`}
              className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3"
            >
              {filteredEvents.map((event) => (
                <EventPosterCard
                  key={event.slug}
                  event={event}
                  registered={registrations.some(
                    (item) => item.event.slug === event.slug,
                  )}
                  onOpen={openEvent}
                  onRegister={() => setRegistrationEvent(event)}
                />
              ))}
            </div>
          )}
        </div>
      )}

      <EventModal
        slug={eventSlug}
        summary={events.find((event) => event.slug === eventSlug)}
        registration={
          registration
            ? { id: registration.id, passCode: registration.passCode }
            : undefined
        }
        onClose={closeEvent}
        onRegister={(event) => {
          setRegistrationEvent(event);
          closeEvent();
        }}
      />
      {registrationEvent && (
        <RegistrationModal
          event={registrationEvent}
          open={Boolean(registrationEvent)}
          onClose={() => setRegistrationEvent(null)}
          onRegistered={() => void loadRegistrations()}
        />
      )}
    </section>
  );
}
