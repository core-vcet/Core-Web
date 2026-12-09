import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { EventPosterCard } from "@/components/events/EventPosterCard";
import type { EventSummary } from "@/types/events";

const baseEvent: EventSummary = {
  slug: "community-workshop",
  title: "Community workshop",
  series: "Workshop",
  audience: "vcet_only",
  startsAt: "2026-12-15T10:00:00+05:30",
  venue: "Main Seminar Hall",
  capacity: 0,
  registeredCount: 18,
  status: "open",
};

function renderCard(event: EventSummary, registered = false) {
  return renderToStaticMarkup(
    createElement(EventPosterCard, {
      event,
      onOpen: () => undefined,
      onRegister: () => undefined,
      registered,
    }),
  );
}

describe("EventPosterCard", () => {
  it("keeps events without a capacity limit registerable", () => {
    const html = renderCard(baseEvent);

    expect(html).toContain("no capacity limit");
    expect(html).toContain(">Register</button>");
    expect(html).not.toContain('disabled=""');
  });

  it.each(["closed", "completed"] as const)(
    "does not allow registration for %s events",
    (status) => {
      const html = renderCard({ ...baseEvent, status });

      expect(html).toContain("Registration Closed");
      expect(html).toContain('disabled=""');
    },
  );

  it("shows a pass link instead of registration controls for registered members", () => {
    const html = renderCard(baseEvent, true);

    expect(html).toContain("Registered");
    expect(html).toContain("View pass");
    expect(html).not.toContain(">Register</button>");
  });
});
