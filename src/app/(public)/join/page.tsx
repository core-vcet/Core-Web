"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CheckCircle2, Clock3, LogIn } from "lucide-react";

import { SectionHeader } from "@/components/ui/SectionHeader";
import { Button } from "@/components/ui/button";
import { JoinClosed } from "@/components/join/JoinClosed";
import { WhatYouCanDo } from "@/components/join/WhatYouCanDo";
import { JoinForm } from "@/components/join/JoinForm";
import {
  getJoinStatus,
  MembershipApiError,
  type JoinApplication,
} from "@/lib/api/membership";

type PageState =
  | { kind: "loading" }
  | { kind: "error"; message: string }
  | { kind: "closed" }
  | { kind: "unauthenticated" }
  | { kind: "existing"; application: JoinApplication }
  | { kind: "open" };

function ExistingApplication({ application }: { application: JoinApplication }) {
  const approved = application.status === "APPROVED";
  const rejected = application.status === "REJECTED";
  const Icon = approved ? CheckCircle2 : Clock3;
  const heading = approved
    ? "Application approved"
    : rejected
      ? "Application status"
      : "Application under review";
  const message = approved
    ? "Your application has been approved. Follow the email or club instructions for your next steps."
    : rejected
      ? "Your application was not approved. There is no need to submit it again for this recruitment cycle."
      : "Your application has been submitted and is under review. We'll get back to you by email.";
  return (
    <section
      className="mx-auto mt-10 max-w-2xl rounded-xl border border-line bg-card p-5 text-center sm:p-8"
      role="status"
      aria-live="polite"
    >
      <Icon className="mx-auto h-10 w-10 text-fg" aria-hidden="true" />
      <h2 className="mt-5 font-display text-3xl text-fg">
        {heading}
      </h2>
      <p className="mt-3 text-base text-fg2">
        {message}
      </p>
      <Button asChild variant="secondary" size="lg" className="mt-6">
        <Link href="/projects">View Projects</Link>
      </Button>
    </section>
  );
}

export default function JoinPage() {
  const [state, setState] = useState<PageState>({ kind: "loading" });

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        const status = await getJoinStatus();
        if (!active) return;
        if (!status.joinOpen) {
          setState({ kind: "closed" });
        } else if (!status.authenticated) {
          setState({ kind: "unauthenticated" });
        } else if (status.applications.length > 0) {
          setState({
            kind: "existing",
            application: status.applications[0],
          });
        } else {
          setState({ kind: "open" });
        }
      } catch (error) {
        if (!active) return;
        setState({
          kind: "error",
          message:
            error instanceof MembershipApiError
              ? error.message
              : "We couldn't load the Join page. Please try again.",
        });
      }
    }
    load();
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 md:py-14 lg:px-8">
      <SectionHeader
        keyword="JOIN"
        descriptor="CoRE"
        description="Apply to build, learn, and collaborate with the CoRE community."
        as="h1"
      />

      {state.kind === "loading" && (
        <div
          className="mt-10 flex min-h-48 items-center justify-center"
          role="status"
          aria-live="polite"
        >
          <p className="text-sm text-fg2">Loading recruitment status...</p>
        </div>
      )}

      {state.kind === "error" && (
        <div className="mt-10 rounded-xl border border-line-strong bg-card p-5" role="alert">
          <p className="text-base text-fg">{state.message}</p>
          <Button
            type="button"
            variant="secondary"
            size="lg"
            className="mt-4"
            onClick={() => window.location.reload()}
          >
            Try again
          </Button>
        </div>
      )}

      {state.kind === "closed" && <JoinClosed />}

      {state.kind === "unauthenticated" && (
        <section className="mx-auto mt-10 max-w-2xl rounded-xl border border-line bg-card p-5 text-center sm:p-8">
          <LogIn className="mx-auto h-10 w-10 text-fg" aria-hidden="true" />
          <h2 className="mt-5 font-display text-3xl text-fg">
            Sign in to apply
          </h2>
          <p className="mt-3 text-base text-fg2">
            Applications are available to signed-in CoRE students.
          </p>
          <Button
            asChild
            variant="primary"
            size="lg"
            className="mt-6"
            leftIcon={<LogIn />}
          >
            <Link href="/login">Sign in</Link>
          </Button>
        </section>
      )}

      {state.kind === "existing" && (
        <ExistingApplication application={state.application} />
      )}

      {state.kind === "open" && (
        <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,1fr)_280px] lg:items-start">
          <JoinForm />
          <div className="lg:sticky lg:top-24">
            <WhatYouCanDo />
          </div>
        </div>
      )}
    </div>
  );
}
