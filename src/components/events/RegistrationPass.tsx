
"use client";

import QRCode from "react-qr-code";
import type { EventSummary } from "@/types/events";

export interface RegistrationPassData {
  id: string;
  passCode: string;
  eventSlug: string;
  memberName: string;
}

interface RegistrationPassProps {
  event: Pick<EventSummary, "title" | "startsAt" | "venue">;
  registration: RegistrationPassData;
}

export function RegistrationPass({
  event,
  registration,
}: RegistrationPassProps) {
  const eventDate = new Date(event.startsAt);

  const formattedDate = new Intl.DateTimeFormat("en-IN", {
    dateStyle: "long",
  }).format(eventDate);

  const formattedTime = new Intl.DateTimeFormat("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  }).format(eventDate);

  return (
    <section
      aria-labelledby="registration-pass-heading"
      className="mx-auto w-full max-w-md rounded-2xl border border-line bg-card p-5 sm:p-6"
    >
      <div className="text-center">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-fg3">
          Registration confirmed
        </p>

        <h2
          id="registration-pass-heading"
          tabIndex={-1}
          className="mt-2 text-2xl font-semibold text-fg"
        >
          Your event pass
        </h2>
      </div>

      <div className="my-6 flex justify-center rounded-xl bg-white p-5">
        <QRCode
          value={registration.passCode}
          size={192}
          level="H"
          bgColor="#FFFFFF"
          fgColor="#000000"
          title="Event registration QR code"
        />
      </div>

      <div className="space-y-4">
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-fg3">
            Event
          </p>
          <p className="mt-1 font-semibold text-fg">
            {event.title}
          </p>
        </div>

        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-fg3">
            Registered member
          </p>
          <p className="mt-1 text-fg">
            {registration.memberName}
          </p>
        </div>

        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-fg3">
            Date and time
          </p>
          <p className="mt-1 font-mono text-sm text-fg">
            {formattedDate} · {formattedTime}
          </p>
        </div>

        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-fg3">
            Venue
          </p>
          <p className="mt-1 text-fg">
            {event.venue || "Venue to be announced"}
          </p>
        </div>
      </div>

      <div className="mt-6 rounded-lg border border-line p-3 text-center">
        <p className="text-sm text-fg2">
          Save a screenshot of this pass. You will need it at the venue.
        </p>
      </div>
    </section>
  );
}
