
"use client";

import { useEffect, useState } from "react";
import { getSession } from "next-auth/react";
import type { FormEvent } from "react";

import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/ToastProvider";
import { RegistrationPass } from "@/components/events/RegistrationPass";

import {
  RegistrationApiError,
  registerForEvent,
} from "@/lib/api/registrations";

import { registrationSchema } from "@/types/forms";
import type { RegistrationInput } from "@/types/forms";
import type { EventSummary } from "@/types/events";

type RegistrationMode = "individual" | "team";

type RegistrationState =
  | "form"
  | "success"
  | "already-registered"
  | "full"
  | "closed"
  | "error";

interface RegistrationModalProps {
  event: Pick<
    EventSummary,
    | "slug"
    | "title"
    | "startsAt"
    | "venue"
    | "status"
    | "capacity"
    | "registeredCount"
  >;
  open: boolean;
  onClose: () => void;
  onRegistered?: () => void;
  previewState?: RegistrationState;
}

export function RegistrationModal({
  event,
  open,
  onClose,
  onRegistered,
  previewState,
}: RegistrationModalProps) {
  const { toast } = useToast();

  const [mode, setMode] = useState<RegistrationMode>("individual");
  const [teamName, setTeamName] = useState("");
  const [memberEmails, setMemberEmails] = useState("");
  const [submitting, setSubmitting] = useState(false);

  // Signed-in member information
  const [memberName, setMemberName] = useState("");
  const [memberEmail, setMemberEmail] = useState("");
  const [memberLoading, setMemberLoading] = useState(false);

  const [registrationState, setRegistrationState] =
    useState<RegistrationState>("form");

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState("");

  useEffect(() => {
    if (!open) return;

    let cancelled = false;

    async function loadMember() {
      setMemberLoading(true);

      try {
        const session = await getSession();

        if (!cancelled) {
          setMemberName(session?.user?.name ?? "");
          setMemberEmail(session?.user?.email ?? "");
        }
      } catch {
        if (!cancelled) {
          setMemberName("");
          setMemberEmail("");
        }
      } finally {
        if (!cancelled) {
          setMemberLoading(false);
        }
      }
    }

    void loadMember();

    return () => {
      cancelled = true;
    };
  }, [open]);

  const currentState = previewState ?? registrationState;
  useEffect(() => {
  if (!open || currentState !== "success") return;

  const frame = requestAnimationFrame(() => {
    const headingId =
      previewState === "success"
        ? "registration-pass-heading"
        : "registration-success-heading";

    document.getElementById(headingId)?.focus();
  });

  return () => cancelAnimationFrame(frame);
}, [open, currentState, previewState]);

  const isFull =
    previewState === undefined &&
    event.capacity > 0 &&
    event.registeredCount >= event.capacity;

  const isClosed =
    previewState === undefined && event.status !== "open";

  function resetForm() {
    setMode("individual");
    setFormError("");
    setFieldErrors({});
    setTeamName("");
    setMemberEmails("");
    setSubmitting(false);
    setRegistrationState("form");
  }

  function handleClose() {
    if (submitting) return;

    resetForm();
    onClose();
  }

  function validateForm(): RegistrationInput | null {
    const emails = memberEmails
      .split(/[\n,]+/)
      .map((email) => email.trim())
      .filter(Boolean);

    const input = {
      answers: {},
      ...(mode === "team"
        ? {
            team: {
              name: teamName.trim(),
              memberEmails: emails,
            },
          }
        : {}),
    };

    const result = registrationSchema.safeParse(input);

    if (!result.success) {
      const errors: Record<string, string> = {};

      result.error.issues.forEach((issue) => {
        const field = issue.path.map(String).join(".");

        if (!errors[field]) {
          errors[field] = issue.message;
        }
      });

      setFieldErrors(errors);
      setFormError("");

      requestAnimationFrame(() => {
        const firstError = document.querySelector<HTMLElement>(
          '[aria-invalid="true"]'
        );

        firstError?.focus();
      });

      return null;
    }

    setFieldErrors({});
    setFormError("");

    return result.data;
  }

  async function handleSubmit(eventObject: FormEvent<HTMLFormElement>) {
    eventObject.preventDefault();

    if (submitting) return;

    const input = validateForm();

    if (!input) return;

    setSubmitting(true);

    try {
      await registerForEvent(event.slug, input);

      setRegistrationState("success");
      onRegistered?.();

      toast({
        type: "success",
        title: "Registration confirmed",
        description: "Your event registration was successful.",
      });
    } catch (error) {
      if (error instanceof RegistrationApiError) {
        if (error.status === 409) {
          const message = error.message.toLowerCase();

          if (
            error.message === "REGISTRATION_CLOSED" ||
            message.includes("closed")
          ) {
            setRegistrationState("closed");
          } else if (
            message.includes("capacity") ||
            message.includes("full")
          ) {
            setRegistrationState("full");
          } else if (message.includes("already registered")) {
            setRegistrationState("already-registered");
          } else {
            toast({
              type: "error",
              title: "Registration unavailable",
              description: error.message,
            });
          }
        } else if (error.status === 400) {
          const details = error.details as
            | Record<string, string[]>
            | undefined;

          const errors: Record<string, string> = {};

          if (details?.team?.[0]) {
            setFormError(details.team[0]);
          } else {
            setFormError(error.message);
          }

          Object.entries(details ?? {}).forEach(([key, messages]) => {
            if (key !== "team" && messages?.[0]) {
              errors[key] = messages[0];
            }
          });

          setFieldErrors(errors);

          toast({
            type: "error",
            title: "Invalid registration details",
            description: "Please check the entered information.",
          });
        } else if (error.status === 401) {
          toast({
            type: "info",
            title: "Sign in required",
            description: "Please sign in before registering.",
          });
        } else {
          toast({
            type: "error",
            title: "Registration failed",
            description: error.message,
          });
        }
      } else {
        toast({
          type: "error",
          title: "Network error",
          description:
            "Please check your connection and try again. Your entered details have been preserved.",
        });
      }
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <Modal
      open={open}
      onClose={handleClose}
      title={event.title}
      description={
        currentState === "success"
          ? "Registration confirmed"
          : "Complete your event registration"
      }
      size="md"
      variant="sheet"
    >
      {isClosed || currentState === "closed" ? (
        <div className="space-y-4 text-center">
          <p className="text-fg2">
            Registration is currently closed for this event.
          </p>

          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
        </div>
      ) : isFull || currentState === "full" ? (
        <div className="space-y-4 text-center">
          <p className="text-fg2">
            This event has reached its registration capacity.
          </p>

          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
        </div>
      ) : currentState === "already-registered" ? (
        <div className="space-y-4 text-center">
         <h3
  id="registration-success-heading"
  tabIndex={-1}
  className="text-lg font-semibold text-fg outline-none"
>
  Your registration was successful!
</h3>

          <p className="text-sm text-fg2">
            Your existing registration was found, but the backend does not
            currently provide the QR pass data needed to display it.
          </p>

          <Button onClick={handleClose}>
            Close
          </Button>
        </div>
      ) : currentState === "success" ? (
        <div className="space-y-4">
          {previewState === "success" ? (
            <>
              <div
                role="status"
                className="rounded-lg border border-amber-500/30 bg-amber-500/10 p-3 text-center text-sm text-amber-600"
              >
                Demo preview only. This QR pass is not valid for event entry.
              </div>

              <RegistrationPass
                event={{
                  title: event.title,
                  startsAt: event.startsAt,
                  venue: event.venue,
                }}
                registration={{
                  id: "demo-registration-001",
                  passCode: "DEMO-CORE-2026-001",
                  eventSlug: event.slug,
                  memberName: "Sample Member",
                }}
              />
            </>
          ) : (
            <div className="space-y-4 text-center">
              <p className="text-lg font-semibold text-fg">
                Your registration was successful!
              </p>

              <p className="text-sm text-fg2">
                Your registration is confirmed. QR pass display requires
                pass-code data from the backend, which is not currently
                available.
              </p>
            </div>
          )}

          <div className="flex justify-end">
            <Button onClick={handleClose}>Done</Button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5">
          {currentState === "error" && (
            <div
              role="alert"
              className="rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-600"
            >
              We could not complete your registration. Please check your
              connection and try again. Your entered details will be preserved.
            </div>
          )}

          {/* Signed-in member information */}
          <div className="rounded-lg border border-line bg-card p-4">
            <p className="mb-2 text-sm font-semibold text-fg">
              Registering as
            </p>

            {memberLoading ? (
              <p className="text-sm text-fg3">
                Loading account information...
              </p>
            ) : memberName || memberEmail ? (
              <div className="space-y-1">
                {memberName && (
                  <p className="text-sm font-medium text-fg">
                    {memberName}
                  </p>
                )}

                {memberEmail && (
                  <p className="text-sm text-fg2">
                    {memberEmail}
                  </p>
                )}
              </div>
            ) : (
              <p className="text-sm text-fg3">
                Sign in to register for this event.
              </p>
            )}
          </div>

          <fieldset className="space-y-3">
            <legend className="text-sm font-medium text-fg">
              Registration type
            </legend>

            <div className="grid grid-cols-2 gap-3">
              <Button
                type="button"
                variant={mode === "individual" ? "primary" : "secondary"}
                onClick={() => {
                  setMode("individual");
                  setFieldErrors({});
                  setFormError("");
                }}
              >
                Individual
              </Button>

              <Button
                type="button"
                variant={mode === "team" ? "primary" : "secondary"}
                onClick={() => {
                  setMode("team");
                  setFieldErrors({});
                  setFormError("");
                }}
              >
                Team
              </Button>
            </div>
          </fieldset>

          {mode === "team" && (
            <div className="space-y-4">
              <div>
                <label
                  htmlFor="registration-team-name"
                  className="mb-2 block text-sm font-medium text-fg"
                >
                  Team name
                </label>

                <input
                  id="registration-team-name"
                  value={teamName}
                  onChange={(event) => {
                    setTeamName(event.target.value);
                    setFormError("");
                  }}
                  placeholder="Enter team name"
                  aria-invalid={Boolean(fieldErrors["team.name"])}
                  className="min-h-[44px] w-full rounded-lg border border-line-strong bg-bg px-3 py-2 text-base text-fg placeholder:text-fg3 focus-visible:border-fg"
                />

                {fieldErrors["team.name"] && (
                  <p className="mt-1 text-sm text-red-500">
                    {fieldErrors["team.name"]}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="registration-team-emails"
                  className="mb-2 block text-sm font-medium text-fg"
                >
                  Team member emails
                </label>

                <textarea
                  id="registration-team-emails"
                  value={memberEmails}
                  onChange={(event) => {
                    setMemberEmails(event.target.value);
                    setFormError("");
                  }}
                  placeholder="member1@example.com, member2@example.com"
                  rows={4}
                  aria-invalid={Boolean(fieldErrors["team.memberEmails"])}
                  className="min-h-[100px] w-full rounded-lg border border-line-strong bg-bg px-3 py-2 text-base text-fg placeholder:text-fg3 focus-visible:border-fg"
                />

                <p className="mt-1 text-xs text-fg3">
                  Enter up to 10 existing account email addresses, separated
                  by commas or new lines. You are added automatically as
                  team leader.
                </p>

                {fieldErrors["team.memberEmails"] && (
                  <p className="mt-1 text-sm text-red-500">
                    {fieldErrors["team.memberEmails"]}
                  </p>
                )}
              </div>
            </div>
          )}

          {formError && (
            <p
              role="alert"
              className="rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-600"
            >
              {formError}
            </p>
          )}

          <div className="rounded-lg border border-line p-3 text-sm text-fg2">
            <p>
              <strong>Event:</strong> {event.title}
            </p>

            <p className="mt-1">
              <strong>Venue:</strong> {event.venue}
            </p>

            <p className="mt-1">
              <strong>Date:</strong>{" "}
              {new Intl.DateTimeFormat("en-IN", {
                dateStyle: "long",
              }).format(new Date(event.startsAt))}
            </p>
          </div>

          <div className="flex flex-col-reverse gap-3 border-t border-line pt-4 sm:flex-row sm:justify-end">
            <Button
              type="button"
              variant="secondary"
              onClick={handleClose}
              disabled={submitting}
            >
              Cancel
            </Button>

            <Button type="submit" isLoading={submitting}>
              Confirm registration
            </Button>
          </div>
        </form>
      )}
    </Modal>
  );
}
