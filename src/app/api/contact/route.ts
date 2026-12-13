
import { randomUUID } from "crypto";
import { NextResponse } from "next/server";

import {
  badRequest,
  ok,
  zodErrorToDetails,
} from "@/lib/api-response";
import { createContactInquiry } from "@/services/contact.service";
import { contactInquirySchema } from "@/types/contact.schema";

// TEMPORARY in-memory rate limiter.
// This is not shared across server instances and will reset on restart.
// Replace with a shared store in a future issue.
const RATE_LIMIT = 5;
const WINDOW_MS = 10 * 60 * 1000;

const requestsByIp = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const windowStart = now - WINDOW_MS;

  // Remove expired timestamps.
  const recentRequests = (requestsByIp.get(ip) ?? []).filter(
    (timestamp) => timestamp > windowStart,
  );

  if (recentRequests.length >= RATE_LIMIT) {
    requestsByIp.set(ip, recentRequests);
    return true;
  }

  recentRequests.push(now);
  requestsByIp.set(ip, recentRequests);

  return false;
}

function getClientIp(request: Request): string {
  const forwardedFor = request.headers.get("x-forwarded-for");

  if (forwardedFor) {
    return forwardedFor.split(",")[0].trim();
  }

  return request.headers.get("x-real-ip") ?? "unknown";
}

function rateLimitedResponse() {
  return NextResponse.json(
    {
      ok: false,
      error: {
        code: "RATE_LIMITED",
        message: "Too many requests. Please try again later.",
      },
    },
    { status: 429 },
  );
}

export async function POST(request: Request) {
  // Apply the temporary per-IP rate limit.
  const clientIp = getClientIp(request);

  if (isRateLimited(clientIp)) {
    return rateLimitedResponse();
  }

  // Read and parse the JSON body.
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return badRequest("Invalid JSON");
  }

  // Honeypot: silently drop bot submissions before validation.
  // Return a success-looking response without processing or logging them.
  if (
    typeof body === "object" &&
    body !== null &&
    "website" in body &&
    typeof body.website === "string" &&
    body.website.trim().length > 0
  ) {
    return ok({
      inquiryId: randomUUID(),
      message: "Thanks! We'll get back to you soon.",
    });
  }

  // Validate the submitted contact information.
  const result = contactInquirySchema.safeParse(body);

  if (!result.success) {
    return badRequest(
      "Validation failed",
      zodErrorToDetails(result.error),
    );
  }

  try {
    const inquiry = await createContactInquiry(result.data);

    return ok({
      inquiryId: inquiry.inquiryId,
      message: "Thanks! We'll get back to you soon.",
    });
  } catch {
    // Do not expose internal errors or personal information.
    return NextResponse.json(
      {
        ok: false,
        error: {
          code: "INTERNAL_ERROR",
          message: "An unexpected error occurred",
        },
      },
      { status: 500 },
    );
  }
}
