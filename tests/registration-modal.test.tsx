
 // @vitest-environment jsdom

import { beforeEach, describe, expect, it, vi } from "vitest";
import { act, render, screen, fireEvent, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

const mocks = vi.hoisted(() => ({
  getSession: vi.fn(),
  registerForEvent: vi.fn(),
  toast: vi.fn(),
}));

vi.mock("next-auth/react", () => ({
  getSession: mocks.getSession,
}));

vi.mock("@/components/ui/ToastProvider", () => ({
  useToast: () => ({ toast: mocks.toast }),
}));

vi.mock("@/lib/api/registrations", () => {
  class RegistrationApiError extends Error {
    constructor(
      message: string,
      public readonly status: number,
      public readonly details?: unknown,
    ) {
      super(message);
      this.name = "RegistrationApiError";
    }
  }

  return {
    RegistrationApiError,
    registerForEvent: mocks.registerForEvent,
  };
});

vi.mock("@/components/ui/Modal", async () => {
  const React = await import("react");

  return {
    Modal: ({ open, title, description, children }: any) =>
      open
        ? React.createElement(
            "div",
            { role: "dialog", "aria-label": title },
            React.createElement("h2", null, title),
            React.createElement("p", null, description),
            children,
          )
        : null,
  };
});

vi.mock("@/components/ui/button", async () => {
  const React = await import("react");

  return {
    Button: ({
      children,
      onClick,
      type = "button",
      disabled,
      isLoading,
    }: any) =>
      React.createElement(
        "button",
        {
          type,
          onClick,
          disabled: disabled || isLoading,
        },
        children,
      ),
  };
});

vi.mock("@/components/events/RegistrationPass", async () => {
  const React = await import("react");

  return {
    RegistrationPass: () =>
      React.createElement("div", null, "Demo QR Pass"),
  };
});

import { RegistrationModal } from "@/components/events/RegistrationModal";
import { RegistrationApiError } from "@/lib/api/registrations";

const testEvent = {
  slug: "core-tech-fest",
  title: "CoRE Tech Fest 2026",
  startsAt: "2026-12-20T09:30:00+05:30",
  venue: "Main Auditorium",
  status: "open",
  capacity: 100,
  registeredCount: 42,
} as const;

function renderModal(previewState?: any) {
  return render(
    <RegistrationModal
      event={testEvent}
      open
      onClose={vi.fn()}
      previewState={previewState}
    />,
  );
}

describe("RegistrationModal", () => {
  beforeEach(() => {
    vi.clearAllMocks();

    // Keep session loading idle unless a test explicitly needs a signed-in user.
    mocks.getSession.mockReturnValue(new Promise(() => {}));

    mocks.registerForEvent.mockResolvedValue({
      registrationId: "registration-123",
      status: "confirmed",
    });
  });

  it("renders the registration form", async () => {
    mocks.getSession.mockResolvedValue({
      user: {
        name: "Test Member",
        email: "test@example.com",
      },
    });

    renderModal();

    expect(
      screen.getByRole("heading", { name: "CoRE Tech Fest 2026" }),
    ).not.toBeNull();

    expect(
      screen.getByRole("button", { name: "Individual" }),
    ).not.toBeNull();

    expect(
      screen.getByRole("button", { name: "Team" }),
    ).not.toBeNull();

    expect(
      screen.getByRole("button", { name: "Confirm registration" }),
    ).not.toBeNull();

    await waitFor(() => {
      expect(screen.getByText("Test Member")).not.toBeNull();
    });
  });

  it("shows validation errors for an empty team name", async () => {
    const user = userEvent.setup();

    renderModal();

    await user.click(screen.getByRole("button", { name: "Team" }));

    await user.click(
      screen.getByRole("button", { name: "Confirm registration" }),
    );

    expect(
      screen.getByText("Team name must be at least 2 characters"),
    ).not.toBeNull();

    expect(mocks.registerForEvent).not.toHaveBeenCalled();
  });

  it("shows the success message after registration", async () => {
    const user = userEvent.setup();

    renderModal();

    await user.click(
      screen.getByRole("button", { name: "Confirm registration" }),
    );

    expect(
      await screen.findByText("Your registration was successful!"),
    ).not.toBeNull();

    expect(mocks.registerForEvent).toHaveBeenCalledTimes(1);

    expect(mocks.toast).toHaveBeenCalledWith(
      expect.objectContaining({
        type: "success",
        title: "Registration confirmed",
      }),
    );
  });

  it("shows the already registered state for a 409 response", async () => {
    const user = userEvent.setup();

    mocks.registerForEvent.mockRejectedValue(
      new RegistrationApiError("You are already registered", 409),
    );

    renderModal();

    await user.click(
      screen.getByRole("button", { name: "Confirm registration" }),
    );

    expect(
      await screen.findByText(/Your existing registration was found/i),
    ).not.toBeNull();
  });

  it("shows the closed state for a closed registration response", async () => {
    const user = userEvent.setup();

    mocks.registerForEvent.mockRejectedValue(
      new RegistrationApiError("REGISTRATION_CLOSED", 409),
    );

    renderModal();

    await user.click(
      screen.getByRole("button", { name: "Confirm registration" }),
    );

    expect(
      await screen.findByText(
        "Registration is currently closed for this event.",
      ),
    ).not.toBeNull();
  });

  it("shows the full state for a capacity error", async () => {
    const user = userEvent.setup();

    mocks.registerForEvent.mockRejectedValue(
      new RegistrationApiError("Event capacity is full", 409),
    );

    renderModal();

    await user.click(
      screen.getByRole("button", { name: "Confirm registration" }),
    );

    expect(
      await screen.findByText(
        "This event has reached its registration capacity.",
      ),
    ).not.toBeNull();
  });

  it("shows a sign-in notification for a 401 response", async () => {
    const user = userEvent.setup();

    mocks.registerForEvent.mockRejectedValue(
      new RegistrationApiError("Unauthorized", 401),
    );

    renderModal();

    await user.click(
      screen.getByRole("button", { name: "Confirm registration" }),
    );

    await waitFor(() => {
      expect(mocks.toast).toHaveBeenCalledWith(
        expect.objectContaining({
          type: "info",
          title: "Sign in required",
        }),
      );
    });

    expect(
      screen.getByRole("button", { name: "Confirm registration" }),
    ).not.toBeNull();
  });

  it("shows a server error notification for a 500 response", async () => {
    const user = userEvent.setup();

    mocks.registerForEvent.mockRejectedValue(
      new RegistrationApiError("Internal server error", 500),
    );

    renderModal();

    await user.click(
      screen.getByRole("button", { name: "Confirm registration" }),
    );

    await waitFor(() => {
      expect(mocks.toast).toHaveBeenCalledWith(
        expect.objectContaining({
          type: "error",
          title: "Registration failed",
        }),
      );
    });
  });

  it("shows a network error notification", async () => {
    const user = userEvent.setup();

    mocks.registerForEvent.mockRejectedValue(
      new Error("Network unavailable"),
    );

    renderModal();

    await user.click(
      screen.getByRole("button", { name: "Confirm registration" }),
    );

    await waitFor(() => {
      expect(mocks.toast).toHaveBeenCalledWith(
        expect.objectContaining({
          type: "error",
          title: "Network error",
        }),
      );
    });
  });

  it("prevents duplicate submissions", async () => {
    let resolveRequest!: (value: any) => void;

    mocks.registerForEvent.mockReturnValue(
      new Promise((resolve) => {
        resolveRequest = resolve;
      }),
    );

    renderModal();

    const submitButton = screen.getByRole("button", {
      name: "Confirm registration",
    });

    fireEvent.submit(submitButton.closest("form")!);
    fireEvent.submit(submitButton.closest("form")!);

    expect(mocks.registerForEvent).toHaveBeenCalledTimes(1);

    await act(async () => {
      resolveRequest({
        registrationId: "registration-123",
        status: "confirmed",
      });
    });
  });

  it("shows the demo QR pass in success preview mode", () => {
    renderModal("success");

    expect(
      screen.getByText(
        "Demo preview only. This QR pass is not valid for event entry.",
      ),
    ).not.toBeNull();

    expect(screen.getByText("Demo QR Pass")).not.toBeNull();
  });

  it("shows the full and closed preview states", () => {
    const { unmount } = renderModal("full");

    expect(
      screen.getByText("This event has reached its registration capacity."),
    ).not.toBeNull();

    unmount();

    renderModal("closed");

    expect(
      screen.getByText("Registration is currently closed for this event."),
    ).not.toBeNull();
  });
});
