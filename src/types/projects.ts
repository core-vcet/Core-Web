export interface ProjectSummary {
  slug: string;
  title: string;
  summary: string;
  coverUrl?: string;
  domain: string;
  status: "idea" | "in_progress" | "completed" | "deployed" | "archived";
  technologies: string[];
  lead?: { name: string; avatarUrl?: string };
  liveUrl?: string;
  repoUrl?: string;
  hasSpecs?: boolean;
}

export interface ProjectCardProps {
  project: ProjectSummary;
  onOpenSpecs: (slug: string) => void;
}
