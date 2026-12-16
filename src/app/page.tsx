import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";

import { HomeSection } from "@/components/home/HomeSection";
import {
  HomeAnnouncementsContent,
  HomeEventsContent,
  HomeHeroCommunityContent,
  HomePeopleContent,
  HomeProjectsContent,
} from "@/components/home/HomeDataSections";
import { HeroCommunitySkeleton } from "@/components/home/HeroCommunitySkeleton";
import { EventRowSkeleton } from "@/components/events/EventRowSkeleton";
import { FeaturedProjectCardSkeleton } from "@/components/projects/FeaturedProjectCardSkeleton";
import { ProjectRowSkeleton } from "@/components/projects/ProjectRowSkeleton";
import { PeopleScrollerSkeleton } from "@/components/people/PeopleScrollerSkeleton";
import { AnnouncementBannerSkeleton } from "@/components/ui/AnnouncementBannerSkeleton";
import { Layers, TrendingUp, Trophy } from "lucide-react";
import { PillarGrid } from "@/components/about/PillarGrid";
import { pillars, whoWeAre } from "@/content/about";
import { Wordmark } from "@/components/brand/Wordmark";

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: { absolute: "CoRE | Centre of Research Excellence" },
    description:
      "Explore projects, events, and the community at CoRE, VCET Puttur.",
  };
}

export const dynamic = "force-dynamic";

export default function HomePage() {
  return (
    <div className="min-w-0 pb-6">
      <section aria-label="CoRE introduction">
        <div
          className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-28"
        >
          <div className="min-w-0 lg:col-span-6">
            <h1 className="text-fg">
              <Wordmark size="hero" />
            </h1>
            <p className="mt-4 max-w-xl text-base text-fg2">
              A place for collaboration and growth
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
            <ul className="mt-10 grid grid-cols-3 gap-3 border-t border-div pt-6 text-sm leading-snug text-fg sm:gap-6">
              {[
                { icon: Trophy, label: "Healthy competition" },
                { icon: Layers, label: "A wide range of activities" },
                { icon: TrendingUp, label: "Personal growth" },
              ].map(({ icon: Icon, label }) => (
                <li key={label} className="flex flex-col gap-3 sm:flex-row sm:items-center">
                  <Icon aria-hidden="true" className="size-6 shrink-0" />
                  {label}
                </li>
              ))}
            </ul>
          </div>

          <div className="min-w-0 lg:col-span-6">
            <Suspense fallback={<HeroCommunitySkeleton showNextEvent={false} />}>
              <HomeHeroCommunityContent />
            </Suspense>
          </div>
        </div>

        <Suspense
          fallback={
            <div className="bg-bg2">
              <AnnouncementBannerSkeleton />
            </div>
          }
        >
          <HomeAnnouncementsContent />
        </Suspense>
      </section>

      <section id="who-we-are" className="scroll-mt-16 border-y border-div bg-bg2">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-16 sm:px-6 md:grid-cols-2 md:gap-12 md:py-24 lg:px-8 lg:py-32">
          <h2 className="text-4xl font-semibold tracking-tight sm:text-5xl">
            Who We Are
          </h2>
          <p className="max-w-prose text-base leading-relaxed sm:text-lg">
            {whoWeAre}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-20 lg:px-8 lg:py-28">
        <h2 className="text-4xl font-semibold tracking-tight sm:text-5xl">
          Our Offerings
        </h2>
        <p className="mb-10 mt-6 max-w-xl text-base leading-relaxed sm:text-lg lg:mb-16">
          CoRE members learn beyond the classroom through guest lectures,
          hands-on workshops, competitions, and team projects.
        </p>
        <PillarGrid pillars={pillars} />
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
