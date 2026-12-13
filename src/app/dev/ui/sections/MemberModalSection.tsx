"use client";

import * as React from "react";
import { MemberModal } from "@/components/people/MemberModal";
import type { PublicMember } from "@/lib/api/members";

type MemberModalVariant =
  | "lead"
  | "regular"
  | "email-present"
  | "email-absent"
  | "no-projects"
  | "alumni"
  | "loading"
  | "not-found"
  | "error";

const fullMember: PublicMember = {
  id: "demo-member",
  name: "Ananya Rao",
  avatarUrl:
    "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&q=80",
  role: "Community Lead",
  isLead: true,
  batch: "2026",
  department: "Computer Science",
  bio: "Building thoughtful tools for the student community and mentoring the next generation of makers.",
  email: "ananya@example.com",
  skills: ["Next.js", "TypeScript", "PostgreSQL"],
  githubHandle: "core-vcet",
  links: [
    { type: "github", url: "https://github.com/core-vcet" },
    { type: "linkedin", url: "https://linkedin.com/in/ananya-rao" },
    { type: "website", url: "https://example.com" },
  ],
  projects: [
    { slug: "community-research-hub", title: "Community Research Hub", role: "lead" },
    { slug: "campus-events", title: "Campus Events", role: "contributor" },
  ],
  events: [
    { slug: "core-summit", title: "CoRE Summit", startsAt: "2026-02-14T09:00:00.000Z" },
  ],
  achievements: [
    { id: "achievement-1", title: "Open Source Contributor", awardedAt: "2025-11-10T00:00:00.000Z" },
  ],
};

const variants: Array<{
  id: MemberModalVariant;
  label: string;
  member?: PublicMember;
  state?: "loading" | "not-found" | "error";
}> = [
  { id: "lead", label: "Community Lead", member: fullMember },
  {
    id: "regular",
    label: "Regular member",
    member: {
      ...fullMember,
      id: "demo-member-regular",
      name: "Arjun Bhat",
      role: "Member",
      isLead: false,
      email: undefined,
    },
  },
  { id: "email-present", label: "Email present", member: fullMember },
  { id: "email-absent", label: "Email absent", member: { ...fullMember, email: undefined } },
  {
    id: "no-projects",
    label: "No projects",
    member: { ...fullMember, projects: [], events: [], achievements: [] },
  },
  {
    id: "alumni",
    label: "Alumni",
    member: { ...fullMember, name: "Sneha Bhat", role: "Alumni", isLead: false },
  },
  { id: "loading", label: "Loading", state: "loading" },
  { id: "not-found", label: "Member not found", state: "not-found" },
  { id: "error", label: "Error", state: "error" },
];

export function MemberModalSection() {
  const [selected, setSelected] =
    React.useState<MemberModalVariant>("lead");
  const [open, setOpen] = React.useState(false);
  const selectedVariant =
    variants.find((variant) => variant.id === selected) ?? variants[0];

  return (
    <section className="space-y-6" id="member-modal">
      <div>
        <h2 className="text-xl font-semibold text-fg">MemberModal</h2>
        <p className="mt-1 text-sm text-fg3">
          Preview public member profiles and every loading and request state.
        </p>
      </div>
      <div className="flex flex-wrap gap-2">
        {variants.map((variant) => (
          <button
            key={variant.id}
            type="button"
            aria-pressed={selected === variant.id}
            onClick={() => {
              setSelected(variant.id);
              setOpen(true);
            }}
            className="min-h-11 rounded-lg border border-line-strong px-4 text-sm text-fg hover:bg-card-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fg"
          >
            {variant.label}
          </button>
        ))}
      </div>
      <MemberModal
        memberId={open ? "demo-member" : null}
        previewMember={selectedVariant.member}
        previewState={selectedVariant.state}
        onClose={() => setOpen(false)}
      />
    </section>
  );
}
