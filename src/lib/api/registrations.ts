import type { RegisterEventInput } from "@/types/event-registration.schema";

export interface RegistrationResponse {
  registrationId: string;
  status: string;
}

export interface MyRegistrationItem {
  id: string;
  passCode: string;
  status: string;
  registeredAt: string;
  event: {
    id: string;
    slug: string;
    title: string;
    category: string | null;
    status: string;
    startAt: string;
    endAt: string;
    venue: string | null;
  };
  team: {
    id: string;
    name: string;
  } | null;
}

export class RegistrationApiError extends Error {
  constructor(
    message: string,
    public readonly status: number,
    public readonly details?: unknown,
  ) {
    super(message);
    this.name = "RegistrationApiError";
  }
}

async function readResponse<T>(response: Response): Promise<T> {
  const body: unknown = await response.json().catch(() => null);

  if (!response.ok) {
    const errorBody = body as {
      error?: string;
      details?: unknown;
    } | null;

    throw new RegistrationApiError(
      errorBody?.error ?? "Something went wrong. Please try again.",
      response.status,
      errorBody?.details,
    );
  }

  return body as T;
}

export async function registerForEvent(
  slug: string,
  input: RegisterEventInput,
): Promise<RegistrationResponse> {
  const response = await fetch(
    `/api/events/${encodeURIComponent(slug)}/register`,
    {
      method: "POST",
      credentials: "same-origin",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(input),
    },
  );

  const result = await readResponse<{
    ok: boolean;
    data: RegistrationResponse;
  }>(response);

  return result.data;
}

export async function getMyRegistrations(): Promise<MyRegistrationItem[]> {
  const response = await fetch("/api/me/registrations", {
    method: "GET",
    credentials: "same-origin",
    cache: "no-store",
  });

  return readResponse<MyRegistrationItem[]>(response);
}