"use client";

import * as React from "react";

import {
  ProjectModal,
  type ProjectDetail,
} from "@/components/projects/ProjectModal";

type ProjectModalVariant =
  | "full"
  | "no-live"
  | "no-cover"
  | "one-contributor"
  | "twelve-contributors"
  | "completed"
  | "archived"
  | "no-links"
  | "loading"
  | "not-found"
  | "error";

const contributorNames = [
  "Ananya Rao",
  "Aarav Rao",
  "Diya Shetty",
  "Ishan Hegde",
  "Kavya Bhat",
  "Neel Kamath",
  "Priya Acharya",
  "Rahul Pai",
  "Sahana Nayak",
  "Tanvi Rai",
  "Varun Shetty",
  "Yash Kulal",
];

const contributors = contributorNames.map((name, index) => ({
  id: `demo-member-${index + 1}`,
  name,
  avatarUrl:
    index === 0
      ? "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=128&q=80"
      : undefined,
}));

const lead = contributors[0];

const fullProject: ProjectDetail = {
  slug: "community-research-hub",
  title: "Community Research Hub",
  summary:
    "A shared workspace for documenting research, collaborating across teams, and turning ideas into useful tools.",
  description:
    "The hub brings project notes, experiments, and resources into one accessible space for the CoRE community.",
  coverUrl:
    "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200&q=80",
  domain: "Research & Collaboration",
  status: "in_progress",
  technologies: ["Next.js", "TypeScript", "PostgreSQL", "Tailwind CSS"],
  liveUrl: "https://example.com",
  repoUrl: "https://github.com/core-vcet",
  specsUrl: "https://example.com/specs",
  lead,
  contributors: contributors.slice(0, 4),
};

const twelveContributorsProject: ProjectDetail = {
  ...fullProject,
  title: "Community Research Hub — Extended Team",
  contributors,
};

const variants: Array<{
  id: ProjectModalVariant;
  label: string;
  detail?: ProjectDetail;
  state?: "loading" | "not-found" | "error";
}> = [
  { id: "full", label: "Full data", detail: fullProject },
  {
    id: "no-live",
    label: "No live URL",
    detail: { ...fullProject, liveUrl: undefined },
  },
  {
    id: "no-cover",
    label: "No cover",
    detail: { ...fullProject, coverUrl: undefined },
  },
  {
    id: "one-contributor",
    label: "1 contributor",
    detail: { ...fullProject, contributors: contributors.slice(0, 1) },
  },
  {
    id: "twelve-contributors",
    label: "12 contributors",
    detail: twelveContributorsProject,
  },
  {
    id: "completed",
    label: "Completed",
    detail: { ...fullProject, status: "completed" },
  },
  {
    id: "archived",
    label: "Archived",
    detail: { ...fullProject, status: "archived" },
  },
  {
    id: "no-links",
    label: "No external links",
    detail: {
      ...fullProject,
      liveUrl: undefined,
      repoUrl: undefined,
      specsUrl: undefined,
    },
  },
  { id: "loading", label: "Loading", state: "loading" },
  { id: "not-found", label: "Not found", state: "not-found" },
  { id: "error", label: "Error", state: "error" },
];

export function ProjectModalSection() {
  const [selected, setSelected] =
    React.useState<ProjectModalVariant>("full");
  const [open, setOpen] = React.useState(false);
  const selectedVariant =
    variants.find((variant) => variant.id === selected) ?? variants[0];

  return (
    <section className="space-y-6" id="project-modal">
      <div>
        <h2 className="text-xl font-semibold text-fg">ProjectModal</h2>
        <p className="mt-1 text-sm text-fg3">
          Preview project content, optional actions, team overflow, status
          badges, and all loading and request states.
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
      <ProjectModal
        slug={open ? "demo-project" : null}
        previewDetail={selectedVariant.detail}
        previewState={selectedVariant.state}
        onClose={() => setOpen(false)}
      />
    </section>
  );
}
