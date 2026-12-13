"use client";

import { useRef, useState } from "react";
import { CheckCircle2, Send } from "lucide-react";

import { Button } from "@/components/ui/button";
import { FormField, Input, Textarea } from "@/components/ui/input";
import { useToast } from "@/components/ui/ToastProvider";
import { useZodForm } from "@/lib/forms/useZodForm";
import { contactSchema, type ContactInput } from "@/types/forms";

type ContactFieldErrors = Partial<Record<keyof ContactInput, string>>;
const contactFields = new Set<keyof ContactInput>([
  "name",
  "email",
  "subject",
  "message",
]);

function getServerErrors(payload: unknown): ContactFieldErrors {
  if (typeof payload !== "object" || payload === null) return {};

  const root = payload as Record<string, unknown>;
  const error =
    typeof root.error === "object" && root.error !== null
      ? (root.error as Record<string, unknown>)
      : undefined;
  const errors = root.errors ?? error?.details;
  const fieldErrors: ContactFieldErrors = {};

  if (Array.isArray(errors)) {
    for (const item of errors) {
      if (typeof item !== "object" || item === null) continue;
      const detail = item as Record<string, unknown>;
      const field = typeof detail.path === "string" ? detail.path : "";
      if (
        contactFields.has(field as keyof ContactInput) &&
        typeof detail.message === "string"
      ) {
        fieldErrors[field as keyof ContactInput] = detail.message;
      }
    }
    return fieldErrors;
  }

  if (typeof errors !== "object" || errors === null) return {};
  for (const [field, message] of Object.entries(errors)) {
    if (
      contactFields.has(field as keyof ContactInput) &&
      typeof message === "string"
    ) {
      fieldErrors[field as keyof ContactInput] = message;
    }
  }

  return fieldErrors;
}

export function ContactForm() {
  const { toast } = useToast();
  const honeypotRef = useRef<HTMLInputElement>(null);
  const [messageSent, setMessageSent] = useState(false);

  const {
    values,
    errors,
    submitting,
    handleChange,
    handleBlur,
    handleSubmit,
    setServerErrors,
    reset,
  } = useZodForm(contactSchema, async (formValues) => {
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formValues,
          website: honeypotRef.current?.value ?? "",
        }),
      });

      if (response.status === 429) {
        toast({
          type: "error",
          title: "Too many messages. Please try again in a few minutes.",
        });
        return;
      }

      if (response.status === 400) {
        const fieldErrors = getServerErrors(await response.json());
        if (Object.keys(fieldErrors).length > 0) {
          setServerErrors(fieldErrors);
        } else {
          toast({
            type: "error",
            title: "We couldn't send your message.",
            description: "Please review your details and try again.",
          });
        }
        return;
      }

      if (!response.ok) {
        toast({
          type: "error",
          title: "We couldn't send your message.",
          description: "Please try again later.",
        });
        return;
      }

      const result: unknown = await response.json();
      if (
        typeof result !== "object" ||
        result === null ||
        !("ok" in result) ||
        result.ok !== true
      ) {
        toast({
          type: "error",
          title: "We couldn't send your message.",
          description: "Please try again later.",
        });
        return;
      }

      reset();
      setMessageSent(true);
      toast({ type: "success", title: "Message sent" });
    } catch {
      toast({
        type: "error",
        title: "We couldn't send your message.",
        description: "Check your connection and try again.",
      });
    }
  });

  function handleFieldChange(event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setMessageSent(false);
    handleChange(event);
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="order-1 rounded-xl border border-line bg-card p-4 sm:p-6 lg:order-2"
    >
      <div
        className="absolute left-[-10000px] top-auto h-px w-px overflow-hidden"
        aria-hidden="true"
      >
        <label htmlFor="website">Website</label>
        <input
          ref={honeypotRef}
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      {messageSent && (
        <div
          className="mb-6 flex items-start gap-3 rounded-lg border border-line bg-bg p-4"
          role="status"
          aria-live="polite"
        >
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-fg" aria-hidden="true" />
          <div>
            <p className="font-semibold text-fg">Message sent</p>
            <p className="mt-1 text-sm text-fg2">
              Thanks for reaching out. We&apos;ll be in touch.
            </p>
          </div>
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <FormField label="Name" htmlFor="name" required error={errors.name}>
          <Input
            id="name"
            name="name"
            autoComplete="name"
            value={values.name ?? ""}
            onChange={handleFieldChange}
            onBlur={handleBlur}
            invalid={Boolean(errors.name)}
            placeholder="Your name"
          />
        </FormField>

        <FormField label="Email" htmlFor="email" required error={errors.email}>
          <Input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            value={values.email ?? ""}
            onChange={handleFieldChange}
            onBlur={handleBlur}
            invalid={Boolean(errors.email)}
            placeholder="you@example.com"
          />
        </FormField>
      </div>

      <div className="mt-5">
        <FormField label="Subject" htmlFor="subject" required error={errors.subject}>
          <Input
            id="subject"
            name="subject"
            value={values.subject ?? ""}
            onChange={handleFieldChange}
            onBlur={handleBlur}
            invalid={Boolean(errors.subject)}
            placeholder="What would you like to discuss?"
          />
        </FormField>
      </div>

      <div className="mt-5">
        <FormField label="Message" htmlFor="message" required error={errors.message}>
          <Textarea
            id="message"
            name="message"
            value={values.message ?? ""}
            onChange={handleFieldChange}
            onBlur={handleBlur}
            invalid={Boolean(errors.message)}
            placeholder="Tell us how we can help..."
            maxLength={2000}
            rows={6}
            className="scroll-mb-20"
          />
          <p className="text-right text-sm text-fg3" aria-live="polite">
            {(values.message ?? "").length} / 2000
          </p>
        </FormField>
      </div>

      <div className="sticky bottom-0 -mx-4 mt-6 border-t border-line bg-card px-4 py-3 sm:static sm:mx-0 sm:border-0 sm:bg-transparent sm:p-0">
        <Button
          type="submit"
          size="lg"
          className="w-full sm:w-auto"
          isLoading={submitting}
          disabled={submitting}
          leftIcon={<Send />}
        >
          {submitting ? "Sending..." : "Send message"}
        </Button>
      </div>
    </form>
  );
}
