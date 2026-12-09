import { FeaturedProjectCardSkeleton } from "@/components/projects/FeaturedProjectCardSkeleton";
import { ProjectRowSkeleton } from "@/components/projects/ProjectRowSkeleton";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function ProjectsBoardSkeleton() {
  return (
    <section className="mx-auto w-full max-w-7xl min-w-0 space-y-8 px-4 py-10 sm:px-6 lg:px-8">
      <SectionHeader
        keyword="PROJECTS"
        descriptor="Systems built by CoRE"
        description="Explore the systems our community is building."
        as="h1"
      />
      <div className="space-y-4" aria-label="Loading projects">
        <div className="h-11 max-w-full animate-pulse rounded-full bg-bg2" />
        <div className="h-11 w-full max-w-md animate-pulse rounded-lg bg-bg2" />
        <FeaturedProjectCardSkeleton />
        <div className="space-y-1">
          {Array.from({ length: 5 }, (_, index) => (
            <ProjectRowSkeleton key={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
