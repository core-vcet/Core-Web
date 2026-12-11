import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";

import { HomeSection } from "@/components/home/HomeSection";
import {
  HomeAnnouncementsContent,
  HomeEventsContent,
  HomeHeroEmblemContent,
  HomeMetricsContent,
  HomePeopleContent,
  HomeProjectsContent,
} from "@/components/home/HomeDataSections";
import { HeroEmblemSkeleton } from "@/components/home/HeroEmblemSkeleton";
import { MetricsBarSkeleton } from "@/components/home/MetricsBarSkeleton";
import { EventRowSkeleton } from "@/components/events/EventRowSkeleton";
import { FeaturedProjectCardSkeleton } from "@/components/projects/FeaturedProjectCardSkeleton";
import { ProjectRowSkeleton } from "@/components/projects/ProjectRowSkeleton";
import { PeopleScrollerSkeleton } from "@/components/people/PeopleScrollerSkeleton";
import { AnnouncementBannerSkeleton } from "@/components/ui/AnnouncementBannerSkeleton";
import { ScrollTyping } from "@/components/ui/ScrollTyping";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Wordmark } from "@/components/brand/Wordmark";

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: { absolute: "CoRE VCET | Centre of Research Excellence" },
    description:
      "Explore projects, events, and the community at CoRE, VCET Puttur.",
  };
}

export const dynamic = "force-dynamic";

export default function HomePage() {
  return (
    <div className="min-w-0 space-y-14 pb-16">
      <section
        aria-label="CoRE introduction"
        className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-4 py-8 sm:px-6 sm:py-12 lg:grid-cols-12 lg:gap-12 lg:px-8"
      >
        <div className="min-w-0 lg:col-span-6">
          <h1 className="text-fg">
            <Wordmark size="hero" />
          </h1>
          <ScrollTyping
            text="Built by CoRE, for CoRE."
            as="p"
            reservedHeightClass="mt-5 min-h-[2.5rem]"
            className="text-lg text-fg2"
          />
          <p className="mt-4 max-w-xl text-base text-fg2">
            We are the Centre of Research Excellence at VCET Puttur, building
            practical projects and a stronger engineering community together.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              href="/join"
              className="inline-flex min-h-11 items-center justify-center rounded-lg border border-btn bg-btn px-5 text-sm font-semibold text-btn-text transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fg"
            >
              Join CoRE
            </Link>
            <Link
              href="/projects"
              className="inline-flex min-h-11 items-center justify-center rounded-lg border border-line-strong px-5 text-sm font-semibold text-fg transition-colors hover:bg-card-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fg"
            >
              Explore projects
            </Link>
          </div>
        </div>

        <div className="min-w-0 lg:col-span-6">
          <Suspense fallback={<HeroEmblemSkeleton showNextEvent={false} />}>
            <HomeHeroEmblemContent />
          </Suspense>
        </div>
      </section>

      <Suspense
        fallback={
          <div className="bg-bg2">
            <AnnouncementBannerSkeleton />
          </div>
        }
      >
        <HomeAnnouncementsContent />
      </Suspense>

      <section className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <Suspense fallback={<MetricsBarSkeleton />}>
          <HomeMetricsContent />
        </Suspense>
      </section>

      <HomeSection
        keyword="FEATURED"
        descriptor="what we're building"
        description="A look at systems shaped by our community."
        action={{ label: "ALL PROJECTS →", href: "/projects" }}
        fallback={
          <div className="space-y-4">
            <FeaturedProjectCardSkeleton />
            <ProjectRowSkeleton />
            <ProjectRowSkeleton />
          </div>
        }
      >
        <HomeProjectsContent />
      </HomeSection>

      <HomeSection
        keyword="UPCOMING"
        descriptor="what's next"
        description="Workshops, talks, and events open to our community."
        action={{ label: "ALL EVENTS →", href: "/events" }}
        fallback={
          <div>
            <EventRowSkeleton />
            <EventRowSkeleton />
            <EventRowSkeleton />
          </div>
        }
      >
        <HomeEventsContent />
      </HomeSection>

      <HomeSection
        keyword="COMMUNITY"
        descriptor="the people behind it"
        description="Meet the people who make CoRE what it is."
        action={{ label: "ALL PEOPLE →", href: "/people" }}
        fallback={<PeopleScrollerSkeleton />}
      >
        <HomePeopleContent />
      </HomeSection>
    </div>
  );
}
