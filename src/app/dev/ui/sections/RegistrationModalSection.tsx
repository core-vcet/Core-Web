
"use client";

import { useState } from "react";
import { RegistrationModal } from "@/components/events/RegistrationModal";
import { RegistrationPass } from "@/components/events/RegistrationPass";
import type { EventSummary } from "@/types/events";

const openEvent: EventSummary = {
  slug: "registration-demo",
  title: "CoRE Tech Fest 2026",
  series: "CoRE",
  audience: "vcet_only",
  startsAt: "2026-12-20T09:30:00+05:30",
  venue: "Main Auditorium",
  capacity: 100,
  registeredCount: 42,
  status: "open",
};

const sampleRegistration = {
  id: "demo-registration-001",
  passCode: "DEMO-CORE-2026-001",
  eventSlug: openEvent.slug,
  memberName: "Sample Member",
};

type PreviewState =
  | "form"
  | "success"
  | "already-registered"
  | "full"
  | "closed"
  | "error";

const previews: {
  state: PreviewState;
  label: string;
}[] = [
  { state: "form", label: "Registration form" },
  { state: "success", label: "Success" },
  { state: "already-registered", label: "Already registered" },
  { state: "full", label: "Full event" },
  { state: "closed", label: "Closed event" },
  { state: "error", label: "Error state" },
];

export default function RegistrationModalSection() {
  const [activePreview, setActivePreview] =
    useState<PreviewState | null>(null);

  return (
    <section id="registration-modal" className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold text-fg">
          Registration Modal
        </h2>

        <p className="mt-1 text-sm text-fg3">
          Preview the registration form, response states, and sample QR pass.
        </p>
      </div>

      <div className="rounded-xl border border-line-strong bg-card p-5">
        <h3 className="font-semibold text-fg">
          Modal state previews
        </h3>

        <p className="mt-1 text-sm text-fg3">
          Select a state to preview its appearance. These previews do not
          submit real registrations.
        </p>

        <div className="mt-4 flex flex-wrap gap-3">
          {previews.map((preview) => (
            <button
              key={preview.state}
              type="button"
              onClick={() => setActivePreview(preview.state)}
              className={
                preview.state === "form"
                  ? "min-h-11 rounded-lg bg-btn px-4 py-2 text-sm font-medium text-btn-text"
                  : "min-h-11 rounded-lg border border-line-strong px-4 py-2 text-sm font-medium text-fg"
              }
            >
              {preview.label}
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-xl border border-line-strong bg-card p-5">
        <h3 className="font-semibold text-fg">
          Sample registration pass
        </h3>

        <p className="mt-1 text-sm text-fg3">
          Demo data only. This is not a real registration or a valid venue pass.
        </p>

        <div className="mt-5">
          <RegistrationPass
            event={openEvent}
            registration={sampleRegistration}
          />
        </div>
      </div>

      {activePreview !== null && (
        <RegistrationModal
          event={openEvent}
          open
          previewState={activePreview}
          onClose={() => setActivePreview(null)}
        />
      )}
    </section>
  );
}

