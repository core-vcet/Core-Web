import { cache } from "react";

import { AnnouncementBanner } from "@/components/ui/AnnouncementBanner";
import { ErrorState } from "@/components/ui/ErrorState";
import { NoProjects, NoUpcomingEvents } from "@/components/ui/EmptyStates";
import { HeroEmblem } from "@/components/home/HeroEmblem";
import {
  HomeEventShowcase,
  HomePeopleShowcase,
  HomeProjectShowcase,
} from "@/components/home/HomeShowcases";
import { MetricsBar } from "@/components/home/MetricsBar";
import { listPublicAnnouncements } from "@/services/announcement.service";
import { listPublicEvents } from "@/services/event.service";
import { listPublicMembers } from "@/services/public-showcase.service";
import { listPublicProjects } from "@/services/project.service";
import { getHomeMetrics } from "@/services/home.service";
import type { Announcement } from "@/components/ui/AnnouncementBanner";
import type { EventSummary } from "@/types/events";
import type { ProjectSummary } from "@/types/projects";

const getUpcomingEvents = cache(() =>
  listPublicEvents({ timeframe: "upcoming", page: 1, limit: 5 }),
);

function toProjectSummary(
  project: Awaited<ReturnType<typeof listPublicProjects>>["items"][number],
): ProjectSummary {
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

function toEventSummary(
  event: Awaited<ReturnType<typeof listPublicEvents>>["items"][number],
): EventSummary {
  const eligibility = event.eligibility?.toLowerCase() ?? "";
  const audience =
    eligibility.includes("outside vcet") ||
    eligibility.includes("public") ||
    eligibility.includes("non-vcet")
      ? "open_to_all"
      : "vcet_only";

  return {
    slug: event.slug,
    title: event.title,
    series: event.series?.name ?? "Other",
    audience,
    startsAt: event.startAt.toISOString(),
    venue: event.location ?? (event.isOnline ? "Online" : "To be announced"),
    posterUrl: event.bannerUrl ?? undefined,
    capacity: event.capacity ?? 0,
    registeredCount: event.registeredCount,
    status:
      event.status === "REGISTRATION_OPEN"
        ? "open"
        : event.status === "COMPLETED" || event.status === "ARCHIVED"
          ? "completed"
          : "closed",
  };
}

export async function HomeAnnouncementsContent() {
  try {
    const result = await listPublicAnnouncements({ page: 1, limit: 5 });
    if (result.items.length === 0) return null;

    const announcements: Announcement[] = result.items.map((item) => ({
      id: item.id,
      message: `${item.title}: ${item.content}`,
      href: item.event
        ? `/events?event=${encodeURIComponent(item.event.slug)}`
        : undefined,
      urgent: item.priority === "URGENT",
    }));

    return <AnnouncementBanner announcements={announcements} />;
  } catch (error) {
    console.error("[HomeAnnouncementsContent] Unable to load announcements:", error);
    return (
      <div className="bg-bg2">
        <ErrorState
          title="Unable to load announcements"
          description="Announcements are temporarily unavailable."
        />
      </div>
    );
  }
}

export async function HomeMetricsContent() {
  try {
    const metrics = await getHomeMetrics();
    return <MetricsBar metrics={metrics} />;
  } catch (error) {
    console.error("[HomeMetricsContent] Unable to load metrics:", error);
    return null;
  }
}

export async function HomeProjectsContent() {
  try {
    const result = await listPublicProjects({ page: 1, limit: 6 });
    const projects = result.items.map(toProjectSummary);
    if (projects.length === 0) return <NoProjects />;

    return (
      <HomeProjectShowcase
        featured={projects[0]}
        projects={projects.slice(1)}
      />
    );
  } catch (error) {
    console.error("[HomeProjectsContent] Unable to load projects:", error);
    return (
      <ErrorState
        title="Unable to load projects"
        description="Projects are temporarily unavailable."
      />
    );
  }
}

export async function HomeEventsContent() {
  try {
    const result = await getUpcomingEvents();
    const events = result.items.map(toEventSummary);
    if (events.length === 0) return <NoUpcomingEvents />;

    return <HomeEventShowcase events={events} />;
  } catch (error) {
    console.error("[HomeEventsContent] Unable to load events:", error);
    return (
      <ErrorState
        title="Unable to load events"
        description="Upcoming events are temporarily unavailable."
      />
    );
  }
}

export async function HomeHeroEmblemContent() {
  try {
    const result = await getUpcomingEvents();
    const nextEvent = result.items[0];

    return (
      <HeroEmblem
        nextEvent={
          nextEvent
            ? {
                slug: nextEvent.slug,
                title: nextEvent.title,
                startsAt: nextEvent.startAt.toISOString(),
              }
            : undefined
        }
      />
    );
  } catch (error) {
    console.error("[HomeHeroEmblemContent] Unable to load next event:", error);
    return <HeroEmblem />;
  }
}

export async function HomePeopleContent() {
  try {
    const result = await listPublicMembers({ page: 1, limit: 12 });
    const members = result.items.map((member) => ({
      id: member.id,
      name: member.displayName,
      role: member.department || "Community member",
      batch: String(member.batchYear),
      photoUrl: member.avatarUrl ?? undefined,
    }));

    return <HomePeopleShowcase members={members} />;
  } catch (error) {
    console.error("[HomePeopleContent] Unable to load community leads:", error);
    return (
      <ErrorState
        title="Unable to load community leads"
        description="Community leads are temporarily unavailable."
      />
    );
  }
}
