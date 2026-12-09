"use client";

import * as React from "react";

import { EventModal } from "@/components/events/EventModal";
import type { EventSummary, ScheduleItem } from "@/types/events";

type DemoVariant =
  | "open"
  | "full"
  | "closed"
  | "completed"
  | "no-schedule"
  | "no-rules";

const demoSchedule: ScheduleItem[] = [
  {
    id: "demo-welcome",
    startsAt: "2026-12-15T10:00:00+05:30",
    endsAt: "2026-12-15T10:30:00+05:30",
    title: "Welcome and introductions",
    location: "Main Seminar Hall",
  },
  {
    id: "demo-session",
    startsAt: "2026-12-15T10:30:00+05:30",
    endsAt: "2026-12-15T12:00:00+05:30",
    title: "Hands-on session",
    description: "An interactive session led by the organising team.",
  },
];

const demoRules = [
  "Arrive at the venue before the event begins.",
  "Follow the instructions shared by the organisers.",
];

const variants: Array<{ id: DemoVariant; label: string }> = [
  { id: "open", label: "Open" },
  { id: "full", label: "Full" },
  { id: "closed", label: "Closed" },
  { id: "completed", label: "Completed" },
  { id: "no-schedule", label: "No schedule" },
  { id: "no-rules", label: "No rules" },
];

export function EventModalSection() {
  const [selected, setSelected] = React.useState<DemoVariant>("open");
  const [open, setOpen] = React.useState(false);
  const status: EventSummary["status"] =
    selected === "completed"
      ? "completed"
      : selected === "closed"
        ? "closed"
        : "open";
  const summary: EventSummary = {
    slug: `demo-${selected}`,
    title:
      "A Practical Community Workshop on Building Accessible Web Experiences",
    series: "Workshop",
    audience: "vcet_only",
    startsAt: "2026-12-15T10:00:00+05:30",
    venue: "Main Seminar Hall",
    team: "CoRE Design Systems",
    capacity: selected === "full" ? 24 : 80,
    registeredCount: selected === "full" ? 24 : 18,
    status,
  };
  const previewDetail = {
    ...summary,
    description:
      "Join the community for a practical workshop covering accessible design patterns and inclusive user experiences.",
    schedule: selected === "no-schedule" ? [] : demoSchedule,
    rules: selected === "no-rules" ? [] : demoRules,
  };

  return (
    <section className="space-y-6" id="event-modal">
      <div>
        <h2 className="text-xl font-semibold text-fg">EventModal</h2>
        <p className="mt-1 text-sm text-fg3">
          Preview open, full, closed, completed, and empty schedule or rules states.
        </p>
      </div>
      <div className="flex flex-wrap gap-2">
        {variants.map((variant) => (
          <button
            key={variant.id}
            type="button"
            aria-pressed={selected === variant.id}
            onClick={() => {
              setSelected(variant.id);
              setOpen(true);
            }}
            className="min-h-11 rounded-lg border border-line-strong px-4 text-sm text-fg hover:bg-card-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fg"
          >
            {variant.label}
          </button>
        ))}
      </div>
      <EventModal
        slug={open ? summary.slug : null}
        summary={summary}
        previewDetail={previewDetail}
        previewState={selected === "full" || selected === "no-schedule" || selected === "no-rules" ? selected : undefined}
        onClose={() => setOpen(false)}
        onRegister={() => setOpen(false)}
      />
    </section>
  );
}
