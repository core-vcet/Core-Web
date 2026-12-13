"use client";

import * as React from "react";
import { useSearchParams } from "next/navigation";

import { FeaturedProjectCard } from "@/components/projects/FeaturedProjectCard";
import { ProjectFilters } from "@/components/projects/ProjectFilters";
import { ProjectModal } from "@/components/projects/ProjectModal";
import { ProjectRow } from "@/components/projects/ProjectRow";
import { ProjectsBoardSkeleton } from "@/components/projects/ProjectsBoardSkeleton";
import { NoProjects } from "@/components/ui/EmptyStates";
import { ErrorState } from "@/components/ui/ErrorState";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { useModalParam } from "@/lib/hooks/useModalParam";
import { useQueryState } from "@/lib/hooks/useQueryState";
import type { ProjectSummary } from "@/types/projects";

interface ApiProject {
  slug: string;
  title: string;
  shortDescription: string;
  category?: string | null;
  status: string;
  technologies: Array<{ name: string }>;
  contributors: Array<{
    displayName: string;
    avatarUrl?: string | null;
    isLead: boolean;
  }>;
  deploymentUrl?: string | null;
  githubUrl?: string | null;
  bannerUrl?: string | null;
  fullDescription?: string | null;
}

interface ProjectsResponse {
  items: ApiProject[];
  categories: string[];
  pagination: {
    page: number;
    total: number;
    totalPages: number;
  };
}

const PAGE_SIZE = 50;
const ROWS_PER_LOAD = 12;
const DEFAULT_QUERY = { category: "", q: "" };

function toProjectSummary(project: ApiProject): ProjectSummary {
  const lead = project.contributors.find((contributor) => contributor.isLead);
  const status = project.status.toLowerCase();

  return {
    slug: project.slug,
    title: project.title,
    summary: project.shortDescription,
    coverUrl: project.bannerUrl ?? undefined,
    domain: project.category || "Other",
    status:
      status === "idea" ||
      status === "in_progress" ||
      status === "completed" ||
      status === "deployed" ||
      status === "archived"
        ? status
        : "idea",
    technologies: project.technologies.map((technology) => technology.name),
    lead: lead
      ? { name: lead.displayName, avatarUrl: lead.avatarUrl ?? undefined }
      : undefined,
    liveUrl: project.deploymentUrl ?? undefined,
    repoUrl: project.githubUrl ?? undefined,
    hasSpecs: Boolean(project.fullDescription),
  };
}

async function requestProjects(
  query: { category: string; q: string; page: number },
  signal: AbortSignal,
): Promise<ProjectsResponse> {
  const params = new URLSearchParams({
    limit: String(PAGE_SIZE),
    page: String(query.page),
  });
  if (query.category) params.set("category", query.category);
  if (query.q) params.set("q", query.q);

  const response = await fetch(`/api/projects?${params.toString()}`, { signal });
  const result = await response.json();
  if (!response.ok || !result?.ok || !result.data?.items) {
    throw new Error("Unable to load projects");
  }
  return result.data as ProjectsResponse;
}

export function ProjectsBoard() {
  const [query, setQuery] = useQueryState(DEFAULT_QUERY);
  const searchParams = useSearchParams();
  const appliedQuery = {
    category: query.category,
    q: searchParams.get("q") ?? "",
  };
  const [projectSlug, openProject, closeProject] = useModalParam("project");
  const [projects, setProjects] = React.useState<ProjectSummary[]>([]);
  const [domains, setDomains] = React.useState<string[]>([]);
  const [total, setTotal] = React.useState(0);
  const [nextPage, setNextPage] = React.useState(2);
  const [visibleRows, setVisibleRows] = React.useState(ROWS_PER_LOAD);
  const [loading, setLoading] = React.useState(true);
  const [loadingMore, setLoadingMore] = React.useState(false);
  const [error, setError] = React.useState(false);
  const [retry, setRetry] = React.useState(0);
  const loadMoreController = React.useRef<AbortController | null>(null);

  React.useEffect(() => {
    const controller = new AbortController();
    loadMoreController.current?.abort();
    loadMoreController.current = null;
    setLoading(true);
    setLoadingMore(false);
    setError(false);
    setVisibleRows(ROWS_PER_LOAD);
    setNextPage(2);

    requestProjects(
      {
        category: appliedQuery.category,
        q: appliedQuery.q,
        page: 1,
      },
      controller.signal,
    )
      .then((result) => {
        const mapped = result.items.map(toProjectSummary);
        setProjects(mapped);
        setDomains(result.categories);
        setTotal(result.pagination.total);
      })
      .catch((fetchError: unknown) => {
        if (controller.signal.aborted) return;
        console.error("[ProjectsBoard] Error fetching projects:", fetchError);
        setError(true);
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => {
      controller.abort();
      loadMoreController.current?.abort();
    };
  }, [appliedQuery.category, appliedQuery.q, retry]);

  const loadMore = async () => {
    const targetRows = visibleRows + ROWS_PER_LOAD;
    if (projects.length >= targetRows + 1 || projects.length >= total) {
      setVisibleRows(targetRows);
      return;
    }

    setLoadingMore(true);
    const controller = new AbortController();
    loadMoreController.current = controller;
    try {
      const result = await requestProjects(
        { ...appliedQuery, page: nextPage },
        controller.signal,
      );
      if (controller.signal.aborted) return;
      const mapped = result.items.map(toProjectSummary);
      setProjects((current) => [...current, ...mapped]);
      setTotal(result.pagination.total);
      setNextPage((page) => page + 1);
      setVisibleRows(targetRows);
    } catch (fetchError) {
      if (controller.signal.aborted) return;
      console.error("[ProjectsBoard] Error loading more projects:", fetchError);
      setError(true);
    } finally {
      if (loadMoreController.current === controller) {
        loadMoreController.current = null;
        if (!controller.signal.aborted) setLoadingMore(false);
      }
    }
  };

  const clearFilters = () => setQuery({ category: "", q: "" });
  const hasActiveFilters = Boolean(query.category || query.q);
  const featuredProject = projects[0];
  const rows = projects.slice(1, visibleRows + 1);
  const hasMore =
    projects.length < total || projects.length - 1 > visibleRows;

  if (loading) return <ProjectsBoardSkeleton />;

  return (
    <section className="mx-auto w-full max-w-7xl min-w-0 space-y-8 px-4 py-10 sm:px-6 lg:px-8">
      <SectionHeader
        keyword="PROJECTS"
        descriptor="Systems built by CoRE"
        description="Explore the systems our community is building."
        as="h1"
      />

      <div className="min-w-0 space-y-6">
        <ProjectFilters
          categories={domains}
          category={query.category}
          query={query.q}
          onCategoryChange={(category) => setQuery({ category })}
          onQueryChange={(q) => setQuery({ q })}
        />

        <p className="text-sm text-fg3" aria-live="polite">
          {total} {total === 1 ? "project" : "projects"}
        </p>

        {error ? (
          <ErrorState
            title="Unable to load projects"
            description="Projects could not be loaded. Please try again."
            onRetry={() => setRetry((current) => current + 1)}
          />
        ) : !featuredProject ? (
          !hasActiveFilters ? (
            <NoProjects />
          ) : (
            <div className="rounded-xl border border-line p-8 text-center">
              <p className="font-semibold text-fg">
                {query.q
                  ? "No projects match this search."
                  : "No projects in this domain yet."}
              </p>
              <button
                type="button"
                onClick={clearFilters}
                className="mt-3 min-h-11 rounded-lg px-4 text-sm font-medium text-fg underline"
              >
                Clear
              </button>
            </div>
          )
        ) : (
          <>
            <FeaturedProjectCard
              project={featuredProject}
              onOpenSpecs={openProject}
            />
            <div className="min-w-0">
              {rows.map((project) => (
                <ProjectRow
                  key={project.slug}
                  project={project}
                  onOpenSpecs={openProject}
                />
              ))}
            </div>
            {hasMore && (
              <div className="flex justify-center">
                <button
                  type="button"
                  onClick={loadMore}
                  disabled={loadingMore}
                  className="min-h-11 rounded-lg border border-line-strong px-5 text-sm font-medium text-fg hover:bg-card-hover disabled:cursor-not-allowed disabled:opacity-40"
                >
                  {loadingMore ? "Loading…" : "Load more"}
                </button>
              </div>
            )}
          </>
        )}
      </div>

      <ProjectModal slug={projectSlug} onClose={closeProject} />
    </section>
  );
}
