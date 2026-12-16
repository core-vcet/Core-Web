import type { LucideIcon } from "lucide-react";
import { Code, Lightbulb, Users, Wrench } from "lucide-react";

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
    title: "Technical Workshops",
    description:
      "Build robots, design circuits, and practice engineering skills in hands-on workshops led by experts.",
    icon: Wrench,
  },
  {
    title: "Coding Competitions",
    description:
      "Sharpen your programming skills by competing to find creative solutions to coding challenges.",
    icon: Code,
  },
  {
    title: "Hackathons",
    description:
      "Work in a team to solve real-world problems with resources and support from CoRE.",
    icon: Lightbulb,
  },
  {
    title: "Networking Opportunities",
    description:
      "Meet industry professionals, alumni, and fellow students from across the country.",
    icon: Users,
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
