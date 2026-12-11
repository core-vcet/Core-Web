// @vitest-environment jsdom

import * as React from "react";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  push: vi.fn(),
}));

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: mocks.push }),
}));

vi.mock("@/components/ui/Modal", async () => {
  const React = await import("react");

  return {
    Modal: ({
      open,
      title,
      description,
      children,
    }: {
      open: boolean;
      title: string;
      description?: string;
      children: React.ReactNode;
    }) =>
      open
        ? React.createElement(
            "div",
            { role: "dialog", "aria-label": title },
            React.createElement("h2", null, title),
            description ? React.createElement("p", null, description) : null,
            children,
          )
        : null,
  };
});

import { ProjectModal } from "@/components/projects/ProjectModal";

const fetchMock = vi.fn<typeof fetch>();

function projectResponse(overrides: Record<string, unknown> = {}) {
  return new Response(
    JSON.stringify({
      ok: true,
      data: {
        slug: "demo-project",
        title: "Demo Project",
        shortDescription: "A public project summary.",
        fullDescription: "More about this project.",
        category: "Research",
        status: "IN_PROGRESS",
        technologies: [{ name: "TypeScript" }],
        bannerUrl: null,
        deploymentUrl: null,
        githubUrl: "https://github.com/core-vcet/demo",
        specsUrl: "https://example.com/specs",
        contributors: Array.from({ length: 12 }, (_, index) => ({
          id: `member-${index + 1}`,
          displayName: `Member ${index + 1}`,
          avatarUrl: null,
          isLead: index === 0,
          usn: `USN-${index + 1}`,
          phone: `555-${index + 1}`,
        })),
        ...overrides,
      },
    }),
    { status: 200, headers: { "Content-Type": "application/json" } },
  );
}

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  vi.clearAllMocks();
});

describe("ProjectModal", () => {
  it("shows optional links and caps the public contributor list at eight", async () => {
    fetchMock.mockResolvedValueOnce(projectResponse());
    vi.stubGlobal("fetch", fetchMock);
    render(<ProjectModal slug="demo-project" onClose={vi.fn()} />);

    expect(await screen.findByText("A public project summary.")).toBeTruthy();
    expect(screen.getByText("Active")).toBeTruthy();
    expect(screen.queryByRole("link", { name: "Open Live" })).toBeNull();
    expect(screen.getByRole("link", { name: "GitHub" }).getAttribute("target")).toBe(
      "_blank",
    );
    expect(
      screen.getByRole("link", { name: "Specs" }).getAttribute("rel"),
    ).toBe("noopener noreferrer");
    expect(
      screen.getAllByRole("button", { name: /View .*'s profile/ }),
    ).toHaveLength(8);
    expect(screen.getByText("+4 more")).toBeTruthy();
    expect(screen.queryByText(/USN-|555-/)).toBeNull();

    fireEvent.click(screen.getByRole("button", { name: "View Member 2's profile" }));
    expect(mocks.push).toHaveBeenCalledWith("/people?member=member-2");
  });

  it("shows a close action when the project slug is not found", async () => {
    const onClose = vi.fn();
    fetchMock.mockResolvedValueOnce(new Response(null, { status: 404 }));
    vi.stubGlobal("fetch", fetchMock);
    render(<ProjectModal slug="missing-project" onClose={onClose} />);

    expect(await screen.findByText("Project not found")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Close" }));
    expect(onClose).toHaveBeenCalledOnce();
  });

  it("retries a failed project request", async () => {
    const consoleError = vi.spyOn(console, "error").mockImplementation(() => {});
    fetchMock
      .mockRejectedValueOnce(new Error("Network unavailable"))
      .mockResolvedValueOnce(projectResponse());
    vi.stubGlobal("fetch", fetchMock);
    render(<ProjectModal slug="demo-project" onClose={vi.fn()} />);

    fireEvent.click(await screen.findByRole("button", { name: "Retry" }));
    expect(await screen.findByText("A public project summary.")).toBeTruthy();
    await waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(2));
    consoleError.mockRestore();
  });
});
