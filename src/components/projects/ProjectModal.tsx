"use client";

import * as React from "react";

import { ErrorState } from "@/components/ui/ErrorState";
import { Modal } from "@/components/ui/Modal";
import { Skeleton } from "@/components/ui/skeleton";

interface ProjectDetails {
  title: string;
  shortDescription: string;
  fullDescription?: string | null;
  category?: string | null;
  status: string;
  technologies: Array<{ name: string }>;
  contributors: Array<{
    displayName: string;
    role?: string | null;
    isLead: boolean;
  }>;
  githubUrl?: string | null;
  deploymentUrl?: string | null;
}

interface ProjectModalProps {
  slug: string | null;
  onClose: () => void;
}

export function ProjectModal({ slug, onClose }: ProjectModalProps) {
  const [project, setProject] = React.useState<ProjectDetails | null>(null);
  const [error, setError] = React.useState(false);
  const [attempt, setAttempt] = React.useState(0);

  React.useEffect(() => {
    if (!slug) {
      setProject(null);
      setError(false);
      return;
    }

    const controller = new AbortController();
    setProject(null);
    setError(false);

    fetch(`/api/projects/${encodeURIComponent(slug)}`, {
      signal: controller.signal,
    })
      .then(async (response) => {
        const result = await response.json();
        if (!response.ok || !result?.ok || !result.data) {
          throw new Error("Unable to load project specifications");
        }
        setProject(result.data as ProjectDetails);
      })
      .catch((fetchError: unknown) => {
        if (controller.signal.aborted) return;
        console.error("[ProjectModal] Error fetching project:", fetchError);
        setError(true);
      });

    return () => controller.abort();
  }, [attempt, slug]);

  return (
    <Modal
      open={Boolean(slug)}
      onClose={onClose}
      title={project?.title ?? "Project specifications"}
      description={project?.category ?? undefined}
      size="lg"
    >
      {error ? (
        <ErrorState
          title="Unable to load specifications"
          description="The project details could not be loaded. Please try again."
          onRetry={() => setAttempt((current) => current + 1)}
        />
      ) : !project ? (
        <div className="space-y-4" aria-label="Loading project specifications">
          <Skeleton className="h-5 w-2/3" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-5/6" />
          <Skeleton className="h-24 w-full" />
        </div>
      ) : (
        <div className="space-y-6">
          <section>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-fg">
              Overview
            </h3>
            <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-fg2">
              {project.fullDescription || project.shortDescription}
            </p>
          </section>

          {project.technologies.length > 0 && (
            <section>
              <h3 className="text-sm font-semibold uppercase tracking-wide text-fg">
                Technology
              </h3>
              <p className="mt-2 text-sm text-fg2">
                {project.technologies.map((technology) => technology.name).join(", ")}
              </p>
            </section>
          )}

          {project.contributors.length > 0 && (
            <section>
              <h3 className="text-sm font-semibold uppercase tracking-wide text-fg">
                Contributors
              </h3>
              <ul className="mt-2 space-y-1 text-sm text-fg2">
                {project.contributors.map((contributor, index) => (
                  <li key={`${contributor.displayName}-${index}`}>
                    {contributor.displayName}
                    {contributor.isLead ? " · Lead" : ""}
                    {contributor.role ? ` · ${contributor.role}` : ""}
                  </li>
                ))}
              </ul>
            </section>
          )}

          <div className="flex flex-wrap gap-3">
            {project.deploymentUrl && (
              <a
                href={project.deploymentUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium text-fg underline"
              >
                Open live project
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium text-fg underline"
              >
                View repository
              </a>
            )}
          </div>
        </div>
      )}
    </Modal>
  );
}
