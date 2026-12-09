"use client";

import * as React from "react";
import Image from "next/image";

import { EventRules } from "@/components/events/EventRules";
import { EventStatusBadge } from "@/components/events/EventStatusBadge";
import { RegistrationPass } from "@/components/events/RegistrationPass";
import { ScheduleTimeline } from "@/components/events/ScheduleTimeline";
import { ErrorState } from "@/components/ui/ErrorState";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/button";
import { formatEventDate } from "@/lib/date";
import type { EventSummary, ScheduleItem } from "@/types/events";

interface EventDetail extends EventSummary {
  description: string;
  schedule: ScheduleItem[];
  rules: string[];
}

interface EventModalProps {
  slug: string | null;
  summary?: EventSummary;
  registration?: { id: string; passCode: string };
  onClose: () => void;
  onRegister: (event: EventSummary) => void;
  previewDetail?: EventDetail;
  previewState?: "full" | "no-schedule" | "no-rules";
}

interface ApiEventDetail {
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
  schedule: Array<{
    id: string;
    title: string;
    description?: string | null;
    startTime: string;
    endTime?: string | null;
    room?: string | null;
  }>;
  rules: Array<{ rule: string }>;
}

function summaryFromApi(event: ApiEventDetail): EventSummary {
  const eligibility = event.eligibility?.toLowerCase() ?? "";
  const audience =
    eligibility.includes("outside vcet") ||
    eligibility.includes("public") ||
    eligibility.includes("non-vcet")
      ? "open_to_all"
      : "vcet_only";
  const status =
    event.status === "REGISTRATION_OPEN"
      ? "open"
      : event.status === "COMPLETED" || event.status === "ARCHIVED"
        ? "completed"
        : "closed";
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
    status,
  };
}

export function EventModal({
  slug,
  summary,
  registration,
  onClose,
  onRegister,
  previewDetail,
  previewState,
}: EventModalProps) {
  const [detail, setDetail] = React.useState<EventDetail | null>(
    previewDetail ?? null,
  );
  const [error, setError] = React.useState(false);
  const [retry, setRetry] = React.useState(0);
  const [showPass, setShowPass] = React.useState(false);

  React.useEffect(() => {
    if (!slug || previewDetail) {
      setDetail(previewDetail ?? null);
      setError(false);
      return;
    }

    const controller = new AbortController();
    setDetail(null);
    setError(false);
    setShowPass(false);
    fetch(`/api/events/${encodeURIComponent(slug)}`, {
      signal: controller.signal,
    })
      .then(async (response) => {
        const result = await response.json();
        if (!response.ok || !result?.ok || !result.data) {
          throw new Error("Unable to load event details");
        }
        const event = result.data as ApiEventDetail;
        const eventSummary = summary ?? summaryFromApi(event);
        setDetail({
          ...eventSummary,
          description: event.description,
          schedule: event.schedule.map((item) => ({
            id: item.id,
            title: item.title,
            description: item.description ?? undefined,
            startsAt: item.startTime,
            endsAt: item.endTime ?? undefined,
            location: item.room ?? undefined,
          })),
          rules: event.rules.map((item) => item.rule),
        });
      })
      .catch((fetchError: unknown) => {
        if (controller.signal.aborted) return;
        console.error("[EventModal] Error fetching event:", fetchError);
        setError(true);
      });

    return () => controller.abort();
  }, [previewDetail, retry, slug, summary]);

  React.useEffect(() => {
    setShowPass(false);
  }, [registration?.id]);

  const event = detail ?? summary;
  const date = event ? formatEventDate(event.startsAt) : null;
  const isFull =
    previewState === "full" ||
    Boolean(event && event.capacity > 0 && event.registeredCount >= event.capacity);
  const canRegister =
    event?.status === "open" && !isFull && !registration;

  return (
    <Modal
      open={Boolean(slug)}
      onClose={onClose}
      title={event?.title ?? "Event details"}
      description={event ? `${event.series} · ${event.status}` : undefined}
      size="lg"
    >
      {error ? (
        <ErrorState
          title="Unable to load event details"
          description="The event details could not be loaded. Please try again."
          onRetry={() => setRetry((current) => current + 1)}
        />
      ) : !event ? (
        <div className="space-y-4" aria-label="Loading event details">
          <div className="aspect-video animate-pulse rounded-lg bg-bg2" />
          <div className="h-5 w-2/3 animate-pulse rounded bg-bg2" />
          <div className="h-24 animate-pulse rounded bg-bg2" />
        </div>
      ) : showPass && registration ? (
        <div className="space-y-4">
          <button
            type="button"
            onClick={() => setShowPass(false)}
            className="min-h-11 text-sm font-medium text-fg underline"
          >
            Back to event details
          </button>
          <RegistrationPass
            event={event}
            registration={{
              id: registration.id,
              passCode: registration.passCode,
              eventSlug: event.slug,
              memberName: "Registered member",
            }}
          />
        </div>
      ) : (
        <div className="space-y-7">
          {event.posterUrl ? (
            <div className="relative aspect-video overflow-hidden rounded-lg bg-bg2">
              <Image
                src={event.posterUrl}
                alt={`${event.title} poster`}
                fill
                sizes="(min-width: 1024px) 768px, 100vw"
                className="object-cover"
              />
            </div>
          ) : (
            <div className="flex aspect-video items-center justify-center rounded-lg border border-line bg-bg2 text-sm text-fg3">
              Event poster
            </div>
          )}

          <div className="flex flex-wrap items-center gap-3">
            <EventStatusBadge
              status={
                event.status === "open"
                  ? "registration_open"
                  : event.status === "completed"
                    ? "completed"
                    : "registration_closed"
              }
            />
            <span className="text-sm text-fg2">
              {date?.month} {date?.day} · {date?.time}
            </span>
          </div>

          <dl className="grid grid-cols-1 gap-3 text-sm sm:grid-cols-2">
            <div>
              <dt className="font-medium text-fg">Venue</dt>
              <dd className="mt-1 break-words text-fg2">{event.venue}</dd>
            </div>
            <div>
              <dt className="font-medium text-fg">Audience</dt>
              <dd className="mt-1 text-fg2">
                {event.audience === "vcet_only" ? "VCET only" : "Open to all"}
              </dd>
            </div>
            {event.team && (
              <div>
                <dt className="font-medium text-fg">Organising team</dt>
                <dd className="mt-1 text-fg2">{event.team}</dd>
              </div>
            )}
            <div>
              <dt className="font-medium text-fg">Seats</dt>
              <dd className="mt-1 text-fg2">
                {event.capacity > 0
                  ? `${event.registeredCount} / ${event.capacity}`
                  : `${event.registeredCount} registered · no capacity limit`}
              </dd>
            </div>
          </dl>

          <section className="space-y-2">
            <h3 className="text-base font-semibold text-fg">About this event</h3>
            <p className="whitespace-pre-wrap break-words text-sm leading-6 text-fg2">
              {detail?.description ?? "Event details will be announced soon."}
            </p>
          </section>

          <section className="space-y-4">
            <h3 className="text-base font-semibold text-fg">Schedule</h3>
            {previewState === "no-schedule" ? (
              <p className="text-sm text-fg2">Schedule will be announced soon.</p>
            ) : (
              <ScheduleTimeline items={detail?.schedule ?? []} />
            )}
          </section>

          {previewState === "no-rules" ? (
            <p className="text-sm text-fg2">Rules will be announced soon.</p>
          ) : detail?.rules.length ? (
            <EventRules rules={detail.rules} />
          ) : (
            <p className="text-sm text-fg2">No additional rules for this event.</p>
          )}

          <div className="flex flex-wrap items-center gap-3 border-t border-line pt-5">
            {registration ? (
              <>
                <span className="rounded-full border border-line-strong px-3 py-2 text-sm font-medium text-fg">
                  Registered
                </span>
                <a
                  href="#event-pass"
                  onClick={(clickEvent) => {
                    clickEvent.preventDefault();
                    setShowPass(true);
                  }}
                  className="min-h-11 inline-flex items-center text-sm font-medium text-fg underline"
                >
                  View pass
                </a>
              </>
            ) : canRegister ? (
              <Button onClick={() => onRegister(event)}>Register</Button>
            ) : (
              <Button variant="secondary" disabled>
                {isFull && event.status === "open"
                  ? "Event Full"
                  : "Registration Closed"}
              </Button>
            )}
          </div>
        </div>
      )}
    </Modal>
  );
}
