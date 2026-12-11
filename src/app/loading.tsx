import { HeroEmblemSkeleton } from "@/components/home/HeroEmblemSkeleton";
import { MetricsBarSkeleton } from "@/components/home/MetricsBarSkeleton";
import { EventRowSkeleton } from "@/components/events/EventRowSkeleton";
import { FeaturedProjectCardSkeleton } from "@/components/projects/FeaturedProjectCardSkeleton";
import { ProjectRowSkeleton } from "@/components/projects/ProjectRowSkeleton";
import { PeopleScrollerSkeleton } from "@/components/people/PeopleScrollerSkeleton";
import { AnnouncementBannerSkeleton } from "@/components/ui/AnnouncementBannerSkeleton";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Skeleton } from "@/components/ui/skeleton";
import { Wordmark } from "@/components/brand/Wordmark";

function LoadingSection({
  keyword,
  descriptor,
  description,
  action,
  children,
}: {
  keyword: "FEATURED" | "UPCOMING" | "COMMUNITY";
  descriptor: string;
  description: string;
  action: { label: string; href: string };
  children: React.ReactNode;
}) {
  return (
    <section className="mx-auto w-full max-w-7xl space-y-6 px-4 sm:px-6 lg:px-8">
      <SectionHeader
        keyword={keyword}
        descriptor={descriptor}
        description={description}
        action={action}
      />
      {children}
    </section>
  );
}

export default function HomeLoading() {
  return (
    <div className="min-w-0 space-y-14 pb-16" aria-busy="true">
      <section
        aria-label="Loading home page"
        className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-4 py-8 sm:px-6 sm:py-12 lg:grid-cols-12 lg:gap-12 lg:px-8"
      >
        <div className="space-y-5 lg:col-span-6">
          <h1 className="text-fg">
            <Wordmark size="hero" />
          </h1>
          <Skeleton className="h-7 w-72 max-w-full" />
          <Skeleton className="h-16 w-full max-w-xl" />
          <div className="flex gap-3">
            <Skeleton className="h-11 w-28 rounded-lg" />
            <Skeleton className="h-11 w-40 rounded-lg" />
          </div>
        </div>
        <div className="lg:col-span-6">
          <HeroEmblemSkeleton showNextEvent={false} />
        </div>
      </section>

      <div className="bg-bg2">
        <AnnouncementBannerSkeleton />
      </div>
      <section className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <MetricsBarSkeleton />
      </section>

      <LoadingSection
        keyword="FEATURED"
        descriptor="what we're building"
        description="A look at systems shaped by our community."
        action={{ label: "ALL PROJECTS →", href: "/projects" }}
      >
        <div className="space-y-4">
          <FeaturedProjectCardSkeleton />
          <ProjectRowSkeleton />
          <ProjectRowSkeleton />
        </div>
      </LoadingSection>

      <LoadingSection
        keyword="UPCOMING"
        descriptor="what's next"
        description="Workshops, talks, and events open to our community."
        action={{ label: "ALL EVENTS →", href: "/events" }}
      >
        <div>
          <EventRowSkeleton />
          <EventRowSkeleton />
          <EventRowSkeleton />
        </div>
      </LoadingSection>

      <LoadingSection
        keyword="COMMUNITY"
        descriptor="the people behind it"
        description="Meet the people who make CoRE what it is."
        action={{ label: "ALL PEOPLE →", href: "/people" }}
      >
        <PeopleScrollerSkeleton />
      </LoadingSection>
    </div>
  );
}
