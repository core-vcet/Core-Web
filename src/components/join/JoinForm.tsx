"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { CheckCircle2, Send } from "lucide-react";

import { joinSchema, type JoinInput } from "@/types/forms";
import { MembershipApiError, submitApplication } from "@/lib/api/membership";
import { Button } from "@/components/ui/button";
import { FormField, Input, Select, Textarea } from "@/components/ui/input";

const departments = [
  "Computer Science and Engineering",
  "Artificial Intelligence and Machine Learning",
  "Information Science and Engineering",
  "Electronics and Communication Engineering",
  "Mechanical Engineering",
  "Civil Engineering",
  "Electrical and Electronics Engineering",
  "Other",
];

const interests = [
  "Web Development",
  "App Development",
  "UI/UX Design",
  "AI/ML",
  "Competitive Programming",
  "Open Source",
  "Cybersecurity",
  "Other",
];

type FieldErrors = Partial<Record<keyof JoinInput, string>>;

export function JoinForm() {
  const [values, setValues] = useState<JoinInput>({
    name: "",
    email: "",
    department: "",
    year: "1",
    interests: [],
    githubUrl: "",
    motivation: "",
  });
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [submissionError, setSubmissionError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  function updateField<K extends keyof JoinInput>(field: K, value: JoinInput[K]) {
    setValues((current) => ({ ...current, [field]: value }));
    setFieldErrors((current) => ({ ...current, [field]: undefined }));
    setSubmissionError("");
  }

  function toggleInterest(interest: string) {
    const next = values.interests.includes(interest)
      ? values.interests.filter((item) => item !== interest)
      : [...values.interests, interest];
    updateField("interests", next);
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSubmitting) return;

    const parsed = joinSchema.safeParse(values);
    if (!parsed.success) {
      const errors: FieldErrors = {};
      for (const issue of parsed.error.issues) {
        const field = issue.path[0] as keyof JoinInput;
        if (!errors[field]) errors[field] = issue.message;
      }
      setFieldErrors(errors);
      setSubmissionError("");

      requestAnimationFrame(() => {
        const interestsInvalid = Boolean(errors.interests);
        const firstField = Object.keys(errors)[0];
        const firstError = interestsInvalid
          ? formRef.current?.querySelector<HTMLElement>("#interests")
          : formRef.current?.querySelector<HTMLElement>(
              `[aria-invalid="true"]:not([aria-pressed]), #${firstField}`,
            );
        firstError?.focus();
      });
      return;
    }

    setIsSubmitting(true);
    setSubmissionError("");
    try {
      await submitApplication(parsed.data);
      setSubmitted(true);
    } catch (error) {
      if (error instanceof MembershipApiError) {
        setSubmissionError(
          error.status === 409
            ? "An application has already been submitted."
            : error.message,
        );
      } else {
        setSubmissionError(
          "We couldn't submit your application. Check your connection and try again.",
        );
      }
    } finally {
      setIsSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <section
        className="rounded-xl border border-line bg-card p-5 text-center sm:p-8"
        role="status"
        aria-live="polite"
      >
        <CheckCircle2 className="mx-auto h-10 w-10 text-fg" aria-hidden="true" />
        <h2 className="mt-4 font-display text-3xl text-fg">Application received</h2>
        <p className="mt-3 text-base text-fg2">
          Application received. We&apos;ll review it and get back to you by email.
        </p>
        <Button asChild variant="secondary" size="lg" className="mt-6">
          <Link href="/projects">View Projects</Link>
        </Button>
      </section>
    );
  }

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      noValidate
      className="rounded-xl border border-line bg-card p-4 sm:p-6"
    >
      <div className="grid gap-5 md:grid-cols-2">
        <FormField label="Full name" htmlFor="name" required error={fieldErrors.name}>
          <Input
            id="name"
            name="name"
            autoComplete="name"
            value={values.name}
            onChange={(event) => updateField("name", event.target.value)}
            invalid={Boolean(fieldErrors.name)}
            placeholder="Your full name"
          />
        </FormField>

        <FormField label="Email address" htmlFor="email" required error={fieldErrors.email}>
          <Input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={(event) => updateField("email", event.target.value)}
            invalid={Boolean(fieldErrors.email)}
            placeholder="you@vcet.edu.in"
          />
        </FormField>

        <FormField
          label="Department"
          htmlFor="department"
          required
          error={fieldErrors.department}
        >
          <Select
            id="department"
            name="department"
            value={values.department}
            onChange={(event) => updateField("department", event.target.value)}
            invalid={Boolean(fieldErrors.department)}
          >
            <option value="">Select your department</option>
            {departments.map((department) => (
              <option key={department} value={department}>
                {department}
              </option>
            ))}
          </Select>
        </FormField>

        <FormField label="Year of study" htmlFor="year" required error={fieldErrors.year}>
          <Select
            id="year"
            name="year"
            value={values.year}
            onChange={(event) =>
              updateField("year", event.target.value as JoinInput["year"])
            }
            invalid={Boolean(fieldErrors.year)}
          >
            <option value="1">1st year</option>
            <option value="2">2nd year</option>
            <option value="3">3rd year</option>
            <option value="4">4th year</option>
          </Select>
        </FormField>
      </div>

      <fieldset
        className="mt-5"
        aria-describedby={fieldErrors.interests ? "interests-error" : undefined}
      >
        <legend className="text-sm font-medium text-fg">
          Areas of interest <span className="ml-1" aria-hidden="true">*</span>
        </legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {interests.map((interest, index) => {
            const selected = values.interests.includes(interest);
            return (
              <button
                id={index === 0 ? "interests" : `interest-${index}`}
                key={interest}
                type="button"
                aria-pressed={selected}
                aria-invalid={
                  index === 0 && Boolean(fieldErrors.interests) ? "true" : undefined
                }
                onClick={() => toggleInterest(interest)}
                className={[
                  "min-h-[44px] rounded-full border px-4 py-2 text-sm font-medium transition-colors",
                  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2",
                  selected
                    ? "border-fg bg-fg text-bg"
                    : "border-line-strong bg-bg text-fg hover:bg-card-hover",
                ].join(" ")}
              >
                {interest}
              </button>
            );
          })}
        </div>
        {fieldErrors.interests && (
          <p id="interests-error" className="mt-2 text-sm font-semibold text-fg" role="alert">
            {fieldErrors.interests}
          </p>
        )}
      </fieldset>

      <div className="mt-5 grid gap-5">
        <FormField
          label="GitHub profile URL"
          htmlFor="githubUrl"
          hint="Optional"
          error={fieldErrors.githubUrl}
        >
          <Input
            id="githubUrl"
            name="githubUrl"
            type="url"
            autoComplete="url"
            value={values.githubUrl}
            onChange={(event) => updateField("githubUrl", event.target.value)}
            invalid={Boolean(fieldErrors.githubUrl)}
            placeholder="https://github.com/username"
          />
        </FormField>

        <FormField
          label="Why do you want to join CoRE?"
          htmlFor="motivation"
          required
          hint="20–1000 characters"
          error={fieldErrors.motivation}
        >
          <Textarea
            id="motivation"
            name="motivation"
            value={values.motivation}
            onChange={(event) => updateField("motivation", event.target.value)}
            invalid={Boolean(fieldErrors.motivation)}
            placeholder="Tell us what you want to learn, build, or contribute..."
            maxLength={1000}
          />
        </FormField>
      </div>

      {submissionError && (
        <div className="mt-5 rounded-lg border border-line-strong bg-bg p-3" role="alert">
          <p className="text-sm font-medium text-fg">{submissionError}</p>
        </div>
      )}

      <div className="sticky bottom-0 -mx-4 mt-6 border-t border-line bg-card px-4 py-3 sm:static sm:mx-0 sm:border-0 sm:bg-transparent sm:p-0">
        <Button
          type="submit"
          variant="primary"
          size="lg"
          className="w-full sm:w-auto"
          isLoading={isSubmitting}
          disabled={isSubmitting}
          leftIcon={<Send />}
        >
          {isSubmitting ? "Submitting..." : "Submit application"}
        </Button>
      </div>
    </form>
  );
}
