import type { LucideIcon } from "lucide-react";
import { Cpu, Lightbulb, Users, Wrench } from "lucide-react";

export interface Pillar {
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface Milestone {
  year: 2024 | 2025 | 2026;
  label: string;
  title: string;
  description?: string;
}

export const aboutMission =
  "CoRE is a community of engineering students who are passionate about learning, growing, and exploring various fields of engineering.";

export const whoWeAre =
  "CoRE is a community of engineering students who are passionate about learning, growing, and exploring various fields of engineering. Our aim is to provide a platform for students to come together, share their ideas, and work on projects that challenge and inspire them.";

export const pillars: Pillar[] = [
  {
    title: "Build",
    description: "TODO: confirm copy",
    icon: Wrench,
  },
  {
    title: "Explore",
    description: "TODO: confirm copy",
    icon: Lightbulb,
  },
  {
    title: "Collaborate",
    description: "TODO: confirm copy",
    icon: Users,
  },
  {
    title: "Engineer",
    description: "TODO: confirm copy",
    icon: Cpu,
  },
];

export const milestones: Milestone[] = [
  {
    year: 2024,
    label: "Founded",
    title: "CoRE started",
    description: "Our first major community experience was UnBounded.",
  },
  {
    year: 2025,
    label: "Growing",
    title: "Community in motion",
    description: "TODO: confirm copy",
  },
  {
    year: 2026,
    label: "April",
    title: "UnLeashed",
  },
  {
    year: 2026,
    label: "December",
    title: "CoREXplore",
  },
];
