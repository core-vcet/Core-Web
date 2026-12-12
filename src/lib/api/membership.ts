import type { JoinInput } from "@/types/forms";

export interface JoinApplication {
  id: string;
  status: "PENDING" | "APPROVED" | "REJECTED" | "MORE_INFO";
  statement?: string | null;
  whyJoin?: string | null;
  portfolioUrl?: string | null;
  adminNotes?: string | null;
  reviewedAt?: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface JoinStatus {
  joinOpen: boolean;
  applications: JoinApplication[];
  authenticated: boolean;
}

export class MembershipApiError extends Error {
  constructor(
    message: string,
    public readonly status: number,
    public readonly code?: string,
    public readonly details?: unknown,
  ) {
    super(message);
    this.name = "MembershipApiError";
  }
}

async function readJson(response: Response): Promise<unknown> {
  return response.json().catch(() => null);
}

function getErrorBody(body: unknown): {
  message: string;
  code?: string;
  details?: unknown;
} {
  if (!body || typeof body !== "object") {
    return { message: "Something went wrong. Please try again." };
  }
  const record = body as Record<string, unknown>;
  const error = record.error;
  if (error && typeof error === "object") {
    const errorRecord = error as Record<string, unknown>;
    return {
      message:
        typeof errorRecord.message === "string"
          ? errorRecord.message
          : "Something went wrong. Please try again.",
      code: typeof errorRecord.code === "string" ? errorRecord.code : undefined,
      details: errorRecord.details,
    };
  }
  return {
    message:
      typeof record.error === "string"
        ? record.error
        : typeof record.message === "string"
          ? record.message
          : "Something went wrong. Please try again.",
  };
}

export async function getJoinStatus(): Promise<JoinStatus> {
  const settingsResponse = await fetch("/api/settings", {
    method: "GET",
    credentials: "same-origin",
    cache: "no-store",
  });
  const settingsBody = await readJson(settingsResponse);
  if (!settingsResponse.ok) {
    const error = getErrorBody(settingsBody);
    throw new MembershipApiError(
      "Unable to load recruitment status.",
      settingsResponse.status,
      error.code,
    );
  }

  const settingsRecord =
    settingsBody && typeof settingsBody === "object"
      ? (settingsBody as Record<string, unknown>).data
      : null;
  const joinOpen =
    settingsRecord &&
    typeof settingsRecord === "object" &&
    typeof (settingsRecord as Record<string, unknown>).joinOpen === "boolean"
      ? (settingsRecord as Record<string, unknown>).joinOpen as boolean
      : null;

  if (joinOpen === null) {
    throw new MembershipApiError(
      "Recruitment settings returned an unexpected response.",
      500,
    );
  }

  const joinResponse = await fetch("/api/join", {
    method: "GET",
    credentials: "same-origin",
    cache: "no-store",
  });
  if (joinResponse.status === 401) {
    return { joinOpen, applications: [], authenticated: false };
  }

  const joinBody = await readJson(joinResponse);
  if (!joinResponse.ok) {
    const error = getErrorBody(joinBody);
    throw new MembershipApiError(
      "Unable to load your application status.",
      joinResponse.status,
      error.code,
      error.details,
    );
  }

  const data =
    joinBody && typeof joinBody === "object"
      ? (joinBody as Record<string, unknown>).data
      : null;
  if (!Array.isArray(data)) {
    throw new MembershipApiError(
      "Application status returned an unexpected response.",
      500,
    );
  }

  return {
    joinOpen,
    applications: data as JoinApplication[],
    authenticated: true,
  };
}

export async function submitApplication(
  input: JoinInput,
): Promise<JoinApplication> {
  if (process.env.NEXT_PUBLIC_USE_MOCKS === "true") {
    await new Promise((resolve) => window.setTimeout(resolve, 500));
    return {
      id: "mock-application",
      status: "PENDING",
      statement: `Department: ${input.department} | Year: ${input.year} | Interests: ${input.interests.join(", ")}`,
      whyJoin: input.motivation,
      portfolioUrl: input.githubUrl || null,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
  }

  const statement = [
    `Applicant: ${input.name}`,
    `Email: ${input.email}`,
    `Department: ${input.department}`,
    `Year: ${input.year}`,
    `Interests: ${input.interests.join(", ")}`,
  ].join(" | ");

  const response = await fetch("/api/join", {
    method: "POST",
    credentials: "same-origin",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      statement,
      whyJoin: input.motivation,
      portfolioUrl: input.githubUrl || "",
    }),
  });
  const body = await readJson(response);
  if (!response.ok) {
    const error = getErrorBody(body);
    throw new MembershipApiError(
      response.status === 409
        ? "An application has already been submitted."
        : response.status === 401
          ? "Please sign in before submitting your application."
          : error.code === "RECRUITMENT_CLOSED"
            ? "Recruitment is currently closed."
            : response.status === 400
              ? "Please check the application details and try again."
              : "We couldn't submit your application. Please try again.",
      response.status,
      error.code,
      error.details,
    );
  }

  const data =
    body && typeof body === "object"
      ? (body as Record<string, unknown>).data
      : null;
  if (!data || typeof data !== "object") {
    throw new MembershipApiError(
      "Application submission returned an unexpected response.",
      500,
    );
  }
  return data as JoinApplication;
}
