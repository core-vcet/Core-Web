
import {
  afterEach,
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from "vitest";

import {
  getMyRegistrations,
  registerForEvent,
  RegistrationApiError,
} from "@/lib/api/registrations";

function jsonResponse(
  body: unknown,
  status = 200,
): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json",
    },
  });
}

describe("Registration API", () => {
  beforeEach(() => {
    vi.stubGlobal("fetch", vi.fn());
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  describe("registerForEvent", () => {
    const input = {
      answers: {
        tShirtSize: "L",
      },
    };

    it("registers successfully and returns registration data", async () => {
      vi.mocked(fetch).mockResolvedValue(
        jsonResponse({
          ok: true,
          data: {
            registrationId: "registration-123",
            status: "REGISTERED",
          },
        }, 201),
      );

      const result = await registerForEvent("tech-fest", input);

      expect(result).toEqual({
        registrationId: "registration-123",
        status: "REGISTERED",
      });

      expect(fetch).toHaveBeenCalledWith(
        "/api/events/tech-fest/register",
        expect.objectContaining({
          method: "POST",
          credentials: "same-origin",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(input),
        }),
      );
    });

    it("encodes the event slug in the request URL", async () => {
      vi.mocked(fetch).mockResolvedValue(
        jsonResponse({
          ok: true,
          data: {
            registrationId: "registration-456",
            status: "REGISTERED",
          },
        }, 201),
      );

      await registerForEvent("tech fest 2026", input);

      expect(fetch).toHaveBeenCalledWith(
        "/api/events/tech%20fest%202026/register",
        expect.any(Object),
      );
    });

    it("throws RegistrationApiError for duplicate registration (409)", async () => {
      vi.mocked(fetch).mockResolvedValue(
        jsonResponse(
          {
            error: "Already registered for this event",
          },
          409,
        ),
      );

      await expect(
        registerForEvent("tech-fest", input),
      ).rejects.toMatchObject({
        name: "RegistrationApiError",
        status: 409,
        message: "Already registered for this event",
      });
    });

    it("throws RegistrationApiError for validation errors (400)", async () => {
      vi.mocked(fetch).mockResolvedValue(
        jsonResponse(
          {
            error: "Invalid registration details",
            details: {
              team: ["Team name is required"],
            },
          },
          400,
        ),
      );

      await expect(
        registerForEvent("tech-fest", input),
      ).rejects.toMatchObject({
        status: 400,
        message: "Invalid registration details",
        details: {
          team: ["Team name is required"],
        },
      });
    });

    it("throws RegistrationApiError when authentication is required (401)", async () => {
      vi.mocked(fetch).mockResolvedValue(
        jsonResponse(
          {
            error: "Unauthorized",
          },
          401,
        ),
      );

      await expect(
        registerForEvent("tech-fest", input),
      ).rejects.toMatchObject({
        status: 401,
        message: "Unauthorized",
      });
    });

    it("throws RegistrationApiError for server errors (500)", async () => {
      vi.mocked(fetch).mockResolvedValue(
        jsonResponse(
          {
            error: "Internal server error",
          },
          500,
        ),
      );

      await expect(
        registerForEvent("tech-fest", input),
      ).rejects.toBeInstanceOf(RegistrationApiError);
    });

    it("uses a fallback message when the error response has no JSON", async () => {
      vi.mocked(fetch).mockResolvedValue(
        new Response("Invalid response", {
          status: 500,
        }),
      );

      await expect(
        registerForEvent("tech-fest", input),
      ).rejects.toMatchObject({
        status: 500,
        message: "Something went wrong. Please try again.",
      });
    });

    it("propagates network errors", async () => {
      vi.mocked(fetch).mockRejectedValue(
        new Error("Network unavailable"),
      );

      await expect(
        registerForEvent("tech-fest", input),
      ).rejects.toThrow("Network unavailable");
    });
  });

  describe("getMyRegistrations", () => {
    it("fetches and returns the signed-in user's registrations", async () => {
      const registrations = [
        {
          id: "registration-123",
          status: "REGISTERED",
          registeredAt: "2026-12-09T10:00:00.000Z",
          event: {
            id: "event-123",
            slug: "tech-fest",
            title: "CoRE Tech Fest 2026",
            category: "TECHNICAL",
            status: "REGISTRATION_OPEN",
            startAt: "2026-12-20T09:30:00.000Z",
            endAt: "2026-12-20T17:00:00.000Z",
            venue: "Main Auditorium",
          },
          team: null,
        },
      ];

      vi.mocked(fetch).mockResolvedValue(
        jsonResponse(registrations),
      );

      const result = await getMyRegistrations();

      expect(result).toEqual(registrations);

      expect(fetch).toHaveBeenCalledWith(
        "/api/me/registrations",
        {
          method: "GET",
          credentials: "same-origin",
          cache: "no-store",
        },
      );
    });

    it("throws an API error when fetching registrations fails", async () => {
      vi.mocked(fetch).mockResolvedValue(
        jsonResponse(
          {
            error: "Unauthorized",
          },
          401,
        ),
      );

      await expect(
        getMyRegistrations(),
      ).rejects.toMatchObject({
        status: 401,
        message: "Unauthorized",
      });
    });

    it("returns an empty array when the user has no registrations", async () => {
      vi.mocked(fetch).mockResolvedValue(
        jsonResponse([]),
      );

      const result = await getMyRegistrations();

      expect(result).toEqual([]);
    });
  });
});
