"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { ArrowUpRight, FileText } from "lucide-react";

import {
  ContributorList,
  type ProjectMember,
} from "@/components/projects/ContributorList";
import { Button } from "@/components/ui/button";
import { ErrorState } from "@/components/ui/ErrorState";
import { Modal } from "@/components/ui/Modal";
import { PhotoSlot } from "@/components/ui/PhotoSlot";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { TechChip } from "@/components/ui/TechChip";

export interface ProjectDetail {
  slug: string;
  title: string;
  summary: string;
  description?: string;
  coverUrl?: string;
  domain: string;
  status: "in_progress" | "completed" | "archived" | "idea" | "deployed";
  technologies: string[];
  liveUrl?: string;
  repoUrl?: string;
  specsUrl?: string;
  lead?: ProjectMember;
  contributors: ProjectMember[];
}

type PreviewState = "loading" | "not-found" | "error";
type RequestState = PreviewState | "loaded";

export interface ProjectModalProps {
  slug: string | null;
  onClose: () => void;
  previewDetail?: ProjectDetail;
  previewState?: PreviewState;
}

interface ApiProject {
  slug: string;
  title: string;
  shortDescription: string;
  fullDescription?: string | null;
  category?: string | null;
  status: string;
  technologies: Array<{ name: string }>;
  contributors: Array<{
    id: string;
    displayName: string;
    avatarUrl?: string | null;
    isLead: boolean;
  }>;
  bannerUrl?: string | null;
  deploymentUrl?: string | null;
  githubUrl?: string | null;
  specsUrl?: string | null;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isOptionalString(value: unknown): boolean {
  return value === undefined || value === null || typeof value === "string";
}

function isApiProject(value: unknown): value is ApiProject {
  if (!isRecord(value)) return false;

  return (
    typeof value.slug === "string" &&
    typeof value.title === "string" &&
    typeof value.shortDescription === "string" &&
    typeof value.status === "string" &&
    isOptionalString(value.fullDescription) &&
    isOptionalString(value.category) &&
    isOptionalString(value.bannerUrl) &&
    isOptionalString(value.deploymentUrl) &&
    isOptionalString(value.githubUrl) &&
    isOptionalString(value.specsUrl) &&
    Array.isArray(value.technologies) &&
    value.technologies.every(
      (technology) => isRecord(technology) && typeof technology.name === "string",
    ) &&
    Array.isArray(value.contributors) &&
    value.contributors.every(
      (contributor) =>
        isRecord(contributor) &&
        typeof contributor.id === "string" &&
        typeof contributor.displayName === "string" &&
        typeof contributor.isLead === "boolean" &&
        isOptionalString(contributor.avatarUrl),
    )
  );
}

function toProjectDetail(project: ApiProject): ProjectDetail {
  const contributors = project.contributors.map((contributor) => ({
    id: contributor.id,
    name: contributor.displayName,
    avatarUrl: contributor.avatarUrl ?? undefined,
  }));
  const leadContributor = project.contributors.find(
    (contributor) => contributor.isLead,
  );
  const lead = leadContributor
    ? {
        id: leadContributor.id,
        name: leadContributor.displayName,
        avatarUrl: leadContributor.avatarUrl ?? undefined,
      }
    : undefined;
  const status = project.status.toLowerCase();

  if (
    status !== "in_progress" &&
    status !== "completed" &&
    status !== "archived" &&
    status !== "idea" &&
    status !== "deployed"
  ) {
    throw new Error(`Unsupported project status: ${project.status}`);
  }

  return {
    slug: project.slug,
    title: project.title,
    summary: project.shortDescription,
    description: project.fullDescription ?? undefined,
    coverUrl: project.bannerUrl ?? undefined,
    domain: project.category || "Other",
    status,
    technologies: project.technologies.map((technology) => technology.name),
    liveUrl: project.deploymentUrl ?? undefined,
    repoUrl: project.githubUrl ?? undefined,
    specsUrl: project.specsUrl ?? undefined,
    lead,
    contributors:
      lead && !contributors.some((contributor) => contributor.id === lead.id)
        ? [...contributors, lead]
        : contributors,
  };
}

function getStatusLabel(status: ProjectDetail["status"]): string {
  if (status === "in_progress") return "Active";
  return status.charAt(0).toUpperCase() + status.slice(1).replace("_", " ");
}

function getStatusVariant(status: ProjectDetail["status"]): "filled" | "outline" {
  return status === "in_progress" ? "filled" : "outline";
}

function ProjectModalSkeleton() {
  return (
    <div
      className="space-y-5"
      aria-label="Loading project details"
      aria-busy="true"
    >
      <Skeleton className="aspect-video w-full" />
      <Skeleton className="h-7 w-2/3" />
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-5/6" />
      <div className="flex gap-2">
        <Skeleton className="h-7 w-20 rounded-full" />
        <Skeleton className="h-7 w-24 rounded-full" />
        <Skeleton className="h-7 w-16 rounded-full" />
      </div>
    </div>
  );
}

export function ProjectModal({
  slug,
  onClose,
  previewDetail,
  previewState,
}: ProjectModalProps) {
  const router = useRouter();
  const [project, setProject] = React.useState<ProjectDetail | null>(null);
  const [requestState, setRequestState] =
    React.useState<RequestState>("loading");
  const [attempt, setAttempt] = React.useState(0);

  React.useEffect(() => {
    if (!slug || previewDetail || previewState) {
      setProject(null);
      setRequestState("loading");
      return;
    }

    const controller = new AbortController();
    setProject(null);
    setRequestState("loading");

    fetch(`/api/projects/${encodeURIComponent(slug)}`, {
      signal: controller.signal,
    })
      .then(async (response) => {
        if (response.status === 404) {
          setRequestState("not-found");
          return;
        }

        const result: unknown = await response.json();
        if (
          !response.ok ||
          !isRecord(result) ||
          result.ok !== true ||
          !isApiProject(result.data)
        ) {
          throw new Error("Unable to load project details");
        }

        setProject(toProjectDetail(result.data));
        setRequestState("loaded");
      })
      .catch((fetchError: unknown) => {
        if (controller.signal.aborted) return;
        console.error("[ProjectModal] Error fetching project:", fetchError);
        setRequestState("error");
      });

    return () => controller.abort();
  }, [attempt, previewDetail, previewState, slug]);

  const displayedProject = previewDetail ?? project;
  const displayedState: RequestState =
    previewState ?? (previewDetail ? "loaded" : requestState);
  const selectMember = (id: string) => {
    router.push(`/people?member=${encodeURIComponent(id)}`);
  };

  return (
    <Modal
      open={Boolean(slug)}
      onClose={onClose}
      title={displayedProject?.title ?? "Project details"}
      description={displayedProject?.domain}
      size="lg"
    >
      {displayedState === "loading" ? (
        <ProjectModalSkeleton />
      ) : displayedState === "not-found" ? (
        <div className="flex flex-col items-center gap-4 py-8 text-center">
          <p className="text-lg font-semibold text-fg">Project not found</p>
          <p className="text-sm text-fg2">
            This project may have been removed or is no longer public.
          </p>
          <Button variant="secondary" onClick={onClose}>
            Close
          </Button>
        </div>
      ) : displayedState === "error" ? (
        <ErrorState
          title="Unable to load project"
          description="The project details could not be loaded. Please try again."
          onRetry={() => setAttempt((current) => current + 1)}
        />
      ) : displayedProject ? (
        <div className="space-y-6">
          <PhotoSlot
            aspect="16:9"
            src={displayedProject.coverUrl}
            alt={`${displayedProject.title} project cover`}
            placeholder="Project cover"
          />

          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <Badge variant={getStatusVariant(displayedProject.status)}>
                {getStatusLabel(displayedProject.status)}
              </Badge>
              <span className="text-sm text-fg3">
                {displayedProject.domain}
              </span>
            </div>

            <p className="text-base leading-7 text-fg2">
              {displayedProject.summary}
            </p>
            {displayedProject.description && (
              <section className="space-y-2">
                <h3 className="text-sm font-semibold uppercase tracking-wide text-fg">
                  About this project
                </h3>
                <p className="whitespace-pre-wrap text-sm leading-6 text-fg2">
                  {displayedProject.description}
                </p>
              </section>
            )}
          </div>

          {displayedProject.technologies.length > 0 && (
            <section className="space-y-3">
              <h3 className="text-sm font-semibold uppercase tracking-wide text-fg">
                Technology
              </h3>
              <div className="flex flex-wrap gap-2">
                {displayedProject.technologies.map((technology) => (
                  <TechChip key={technology} name={technology} />
                ))}
              </div>
            </section>
          )}

          {displayedProject.contributors.length > 0 && (
            <section className="space-y-3">
              <h3 className="text-sm font-semibold uppercase tracking-wide text-fg">
                Project team
              </h3>
              <ContributorList
                contributors={displayedProject.contributors}
                leadId={displayedProject.lead?.id}
                onSelectMember={selectMember}
              />
            </section>
          )}

          {(displayedProject.liveUrl ||
            displayedProject.repoUrl ||
            displayedProject.specsUrl) && (
            <div className="flex flex-wrap gap-3 border-t border-line pt-5">
              {displayedProject.liveUrl && (
                <Button asChild leftIcon={<ArrowUpRight size={16} aria-hidden="true" />}>
                  <a
                    href={displayedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Open Live
                  </a>
                </Button>
              )}
              {displayedProject.repoUrl && (
                <Button asChild variant="secondary">
                  <a
                    href={displayedProject.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    GitHub
                  </a>
                </Button>
              )}
              {displayedProject.specsUrl && (
                <Button
                  asChild
                  variant="secondary"
                  leftIcon={<FileText size={16} aria-hidden="true" />}
                >
                  <a
                    href={displayedProject.specsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Specs
                  </a>
                </Button>
              )}
            </div>
          )}
        </div>
      ) : null}
    </Modal>
  );
}
