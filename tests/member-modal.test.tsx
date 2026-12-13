// @vitest-environment jsdom

import * as React from "react";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  openProject: vi.fn(),
  closeProject: vi.fn(),
}));

vi.mock("@/lib/hooks/useModalParam", () => ({
  useModalParam: () => [null, mocks.openProject, mocks.closeProject],
}));

vi.mock("@/components/ui/Modal", async () => {
  const React = await import("react");
  return {
    Modal: ({
      open,
      title,
      children,
    }: {
      open: boolean;
      title: string;
      children: React.ReactNode;
    }) =>
      open
        ? React.createElement(
            "div",
            { role: "dialog", "aria-label": title },
            React.createElement("h2", null, title),
            children,
          )
        : null,
  };
});

vi.mock("@/components/projects/ProjectModal", () => ({
  ProjectModal: ({ slug }: { slug: string | null }) =>
    slug ? <div role="dialog" aria-label="Project modal" /> : null,
}));

import { MemberModal } from "@/components/people/MemberModal";
import type { PublicMember } from "@/lib/api/members";

const member: PublicMember = {
  id: "member-1",
  name: "Ananya Rao",
  avatarUrl: "https://example.com/ananya.jpg",
  role: "Community Lead",
  isLead: true,
  batch: "2026",
  department: "CSE",
  bio: "A public biography.",
  email: "ananya@example.com",
  skills: ["TypeScript", "React"],
  githubHandle: "ananya",
  links: [
    { type: "github", url: "https://github.com/ananya" },
    { type: "linkedin", url: "https://linkedin.com/in/ananya" },
  ],
  projects: [{ slug: "research-hub", title: "Research Hub", role: "lead" }],
  events: [{ slug: "core-summit", title: "CoRE Summit", startsAt: "2026-02-14T09:00:00.000Z" }],
  achievements: [{ id: "ach-1", title: "Open Source Contributor", awardedAt: "2025-11-10T00:00:00.000Z" }],
};

afterEach(() => {
  cleanup();
  vi.clearAllMocks();
});

describe("MemberModal", () => {
  it("renders lead profile content and opens project navigation", () => {
    render(<MemberModal memberId="member-1" previewMember={member} onClose={vi.fn()} />);
    expect(screen.getByText("A public biography.")).toBeTruthy();
    expect(screen.getByText("CoRE Summit")).toBeTruthy();
    expect(screen.getByText("Open Source Contributor")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: /Research Hub/ }));
    expect(mocks.openProject).toHaveBeenCalledWith("research-hub");
  });

  it("uses regular styling and hides opted-out email", () => {
    render(
      <MemberModal
        memberId="member-1"
        previewMember={{ ...member, role: "Alumni", isLead: false, email: undefined }}
        onClose={vi.fn()}
      />,
    );
    expect(screen.getByText("Alumni")).toBeTruthy();
    expect(screen.queryByRole("link", { name: "Email" })).toBeNull();
  });

  it("renders empty profile sections intentionally", () => {
    render(
      <MemberModal
        memberId="member-1"
        previewMember={{ ...member, projects: [], events: [], achievements: [] }}
        onClose={vi.fn()}
      />,
    );
    expect(screen.getByText("No projects added yet.")).toBeTruthy();
    expect(screen.getByText("No events added yet.")).toBeTruthy();
    expect(screen.getByText("No achievements added yet.")).toBeTruthy();
  });

  it("renders loading, not-found and error states", () => {
    const { rerender } = render(
      <MemberModal memberId="member-1" previewState="loading" onClose={vi.fn()} />,
    );
    expect(screen.getByLabelText("Loading member profile")).toBeTruthy();
    rerender(<MemberModal memberId="member-1" previewState="not-found" onClose={vi.fn()} />);
    expect(screen.getByText("Member not found")).toBeTruthy();
    rerender(<MemberModal memberId="member-1" previewState="error" onClose={vi.fn()} />);
    expect(screen.getByText("Unable to load member")).toBeTruthy();
  });
});
