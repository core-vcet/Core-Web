"use client";

import { useRouter } from "next/navigation";

import { EventRow } from "@/components/events/EventRow";
import { PeopleScroller } from "@/components/people/PeopleScroller";
import { FeaturedProjectCard } from "@/components/projects/FeaturedProjectCard";
import { ProjectRow } from "@/components/projects/ProjectRow";
import type { EventSummary } from "@/types/events";
import type { ProjectSummary } from "@/types/projects";
import type { MemberPortrait } from "@/components/people/MemberPortraitCard";

export function HomeProjectShowcase({
  featured,
  projects,
}: {
  featured: ProjectSummary;
  projects: ProjectSummary[];
}) {
  const router = useRouter();
  const openSpecs = (slug: string) => {
    router.push(`/projects?project=${encodeURIComponent(slug)}`);
  };

  return (
    <div className="space-y-4">
      <FeaturedProjectCard project={featured} onOpenSpecs={openSpecs} />
      {projects.length > 0 && (
        <div>
          {projects.map((project) => (
            <ProjectRow
              key={project.slug}
              project={project}
              onOpenSpecs={openSpecs}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export function HomeEventShowcase({ events }: { events: EventSummary[] }) {
  const router = useRouter();
  const openEvent = (slug: string) => {
    router.push(`/events?event=${encodeURIComponent(slug)}`);
  };

  return (
    <div>
      {events.map((event) => (
        <EventRow
          key={event.slug}
          event={event}
          onOpen={openEvent}
          onRegister={openEvent}
        />
      ))}
    </div>
  );
}

export function HomePeopleShowcase({
  members,
}: {
  members: MemberPortrait[];
}) {
  const router = useRouter();

  return (
    <PeopleScroller
      members={members}
      onSelect={(id) =>
        router.push(`/people?member=${encodeURIComponent(id)}`)
      }
    />
  );
}
