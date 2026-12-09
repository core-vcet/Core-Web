import type { Metadata } from "next";
import { headers } from "next/headers";

import { MissionTyping } from "@/components/about/MissionTyping";
import { MilestoneTimeline } from "@/components/about/MilestoneTimeline";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { aboutMission, milestones, whoWeAre } from "@/content/about";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about CoRE, a community of engineering students building, exploring, and growing together.",
};

async function getMissionText(): Promise<string> {
  try {
    const headerList = headers();
    const host = headerList.get("x-forwarded-host") ?? headerList.get("host");
    if (!host) return aboutMission;

    const protocol =
      headerList.get("x-forwarded-proto") ??
      (host.startsWith("localhost") ? "http" : "https");
    const response = await fetch(`${protocol}://${host}/api/settings`, {
      cache: "no-store",
      signal: AbortSignal.timeout(3000),
    });

    if (!response.ok) return aboutMission;

    const payload = await response.json();
    const mission =
      typeof payload?.data?.leadershipMessage === "string"
        ? payload.data.leadershipMessage.trim()
        : "";

    return mission || aboutMission;
  } catch {
    return aboutMission;
  }
}

export default async function AboutPage() {
  const mission = await getMissionText();

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 md:py-14 lg:px-8">
      <SectionHeader
        keyword="ABOUT"
        descriptor="CoRE"
        description="Centre of Research and Engineering"
        as="h1"
      />

      <section className="mt-10 md:mt-12">
        <SectionHeading
          eyebrow="Community"
          title="Who We Are"
          description={whoWeAre}
        />
      </section>

      <section className="mt-12 border-t border-div pt-8 md:mt-16">
        <SectionHeading eyebrow="Our mission" title="What drives us" />
        <div className="mt-6">
          <MissionTyping
            text={mission}
            className="max-w-prose text-base font-normal leading-relaxed text-fg2"
          />
        </div>
      </section>

      <section className="mt-14 border-t border-div pt-8 md:mt-20">
        <SectionHeading
          eyebrow="Our journey"
          title="From our first steps to what comes next"
        />
        <div className="mt-8">
          <MilestoneTimeline milestones={milestones} />
        </div>
      </section>
    </div>
  );
}
