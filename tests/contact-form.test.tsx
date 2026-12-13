// @vitest-environment jsdom

import { act, fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  fetch: vi.fn(),
  toast: vi.fn(),
}));

vi.mock("@/components/ui/ToastProvider", () => ({
  useToast: () => ({ toast: mocks.toast }),
}));

import { ContactForm } from "@/components/contact/ContactForm";
import { contactInquirySchema } from "@/types/contact.schema";

function response(status: number, body: unknown): Response {
  return {
    status,
    ok: status >= 200 && status < 300,
    json: vi.fn().mockResolvedValue(body),
  } as unknown as Response;
}

async function fillValidForm() {
  const user = userEvent.setup();
  await user.type(screen.getByLabelText(/Name/), "Asha Rao");
  await user.type(screen.getByLabelText(/Email/), "asha@example.com");
  await user.type(screen.getByLabelText(/Subject/), "Project collaboration");
  await user.type(
    screen.getByLabelText(/Message/),
    "I would like to discuss a project collaboration.",
  );
  return user;
}

describe("ContactForm", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.stubGlobal("fetch", mocks.fetch);
  });

  it("shows field errors and focuses the first invalid field", async () => {
    const user = userEvent.setup();
    render(<ContactForm />);

    await user.click(screen.getByRole("button", { name: "Send message" }));

    expect(await screen.findByText("Please enter your name")).toBeTruthy();
    expect(screen.getByText("Enter a valid email address")).toBeTruthy();
    expect(screen.getByText("Subject is too short")).toBeTruthy();
    expect(
      screen.getByText("Message must be at least 10 characters"),
    ).toBeTruthy();
    expect(document.activeElement).toBe(screen.getByLabelText(/Name/));
    expect(mocks.fetch).not.toHaveBeenCalled();
  });

  it("posts the form and shows success, then resets the fields", async () => {
    mocks.fetch.mockResolvedValue(
      response(200, { ok: true }),
    );
    render(<ContactForm />);
    const user = await fillValidForm();

    await user.click(screen.getByRole("button", { name: "Send message" }));

    expect(await screen.findByRole("status")).toBeTruthy();
    expect(mocks.fetch).toHaveBeenCalledTimes(1);
    expect(mocks.fetch).toHaveBeenCalledWith(
      "/api/contact",
      expect.objectContaining({
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: "Asha Rao",
          email: "asha@example.com",
          subject: "Project collaboration",
          message: "I would like to discuss a project collaboration.",
          website: "",
        }),
      }),
    );
    const requestBody = JSON.parse(mocks.fetch.mock.calls[0][1].body);
    expect(contactInquirySchema.safeParse(requestBody).success).toBe(true);
    expect((screen.getByLabelText(/Name/) as HTMLInputElement).value).toBe("");
    expect(mocks.toast).toHaveBeenCalledWith({
      type: "success",
      title: "Message sent",
    });
  });

  it.each([
    {
      ok: false,
      error: {
        details: [{ path: "email", message: "This email is not accepted." }],
      },
    },
    { errors: { email: "This email is not accepted." } },
  ])("maps validation errors returned by the API to fields", async (body) => {
    mocks.fetch.mockResolvedValue(
      response(400, body),
    );
    render(<ContactForm />);
    const user = await fillValidForm();

    await user.click(screen.getByRole("button", { name: "Send message" }));

    expect(await screen.findByText("This email is not accepted.")).toBeTruthy();
    expect((screen.getByLabelText(/Name/) as HTMLInputElement).value).toBe("Asha Rao");
    expect(mocks.toast).not.toHaveBeenCalled();
  });

  it("shows the rate-limit message", async () => {
    mocks.fetch.mockResolvedValue(response(429, { ok: false }));
    render(<ContactForm />);
    const user = await fillValidForm();

    await user.click(screen.getByRole("button", { name: "Send message" }));

    await waitFor(() => {
      expect(mocks.toast).toHaveBeenCalledWith({
        type: "error",
        title: "Too many messages. Please try again in a few minutes.",
      });
    });
    expect((screen.getByLabelText(/Name/) as HTMLInputElement).value).toBe("Asha Rao");
  });

  it("shows a server error toast and keeps values after a 5xx", async () => {
    mocks.fetch.mockResolvedValue(response(500, { ok: false }));
    render(<ContactForm />);
    const user = await fillValidForm();

    await user.click(screen.getByRole("button", { name: "Send message" }));

    await waitFor(() => {
      expect(mocks.toast).toHaveBeenCalledWith(
        expect.objectContaining({
          type: "error",
          title: "We couldn't send your message.",
        }),
      );
    });
    expect((screen.getByLabelText(/Name/) as HTMLInputElement).value).toBe("Asha Rao");
  });

  it("shows a network error toast and keeps values", async () => {
    mocks.fetch.mockRejectedValue(new Error("network failure"));
    render(<ContactForm />);
    const user = await fillValidForm();

    await user.click(screen.getByRole("button", { name: "Send message" }));

    await waitFor(() => {
      expect(mocks.toast).toHaveBeenCalledWith(
        expect.objectContaining({
          type: "error",
          title: "We couldn't send your message.",
        }),
      );
    });
    expect((screen.getByLabelText(/Name/) as HTMLInputElement).value).toBe("Asha Rao");
  });

  it("does not send duplicate requests for repeated submits", async () => {
    let resolveRequest!: (value: Response) => void;
    mocks.fetch.mockReturnValue(
      new Promise<Response>((resolve) => {
        resolveRequest = resolve;
      }),
    );
    render(<ContactForm />);
    const user = await fillValidForm();
    const form = screen.getByRole("button", { name: "Send message" }).closest("form");

    await act(async () => {
      fireEvent.submit(form!);
      fireEvent.submit(form!);
    });

    expect(mocks.fetch).toHaveBeenCalledTimes(1);
    await act(async () => {
      resolveRequest(response(200, { ok: true }));
    });
  });
});
