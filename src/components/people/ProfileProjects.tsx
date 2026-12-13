"use client";

export interface ProfileProject {
  slug: string;
  title: string;
  role: "lead" | "contributor";
}

interface ProfileProjectsProps {
  projects: ProfileProject[];
  onSelect: (slug: string) => void;
}

export function ProfileProjects({ projects, onSelect }: ProfileProjectsProps) {
  if (projects.length === 0) {
    return <p className="text-sm text-fg3">No projects added yet.</p>;
  }

  return (
    <div className="grid gap-2 sm:grid-cols-2">
      {projects.map((project) => (
        <button
          key={project.slug}
          type="button"
          onClick={() => onSelect(project.slug)}
          className="flex min-h-16 items-center justify-between gap-3 rounded-lg border border-line px-4 py-3 text-left transition-colors hover:border-line-strong hover:bg-card-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fg"
        >
          <span className="min-w-0 break-words font-medium text-fg">
            {project.title}
          </span>
          <span className="shrink-0 rounded-full border border-line px-2 py-0.5 font-mono text-xs text-fg2">
            {project.role === "lead" ? "Lead" : "Contributor"}
          </span>
        </button>
      ))}
    </div>
  );
}
