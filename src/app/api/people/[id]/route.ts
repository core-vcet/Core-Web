import { NextRequest, NextResponse } from "next/server";
import { getPublicMemberByIdOrUsername } from "@/services/member.service";

function publicLinkType(
  link: { title: string; url: string; icon: string | null },
): "github" | "linkedin" | "website" | null {
  const text = `${link.title} ${link.icon ?? ""}`.toLowerCase();
  if (text.includes("github")) return "github";
  if (text.includes("linkedin")) return "linkedin";
  if (text.includes("website") || text.includes("web") || text.includes("globe")) {
    return "website";
  }
  if (/^https?:\/\/(?:www\.)?github\.com\//i.test(link.url)) return "github";
  if (/^https?:\/\/(?:www\.)?linkedin\.com\//i.test(link.url)) return "linkedin";
  return null;
}

interface RouteParams {
  params: {
    id: string;
  };
}

export async function GET(_req: NextRequest, { params }: RouteParams) {
  try {
    const { id } = params;
    if (!id) {
      return NextResponse.json(
        { error: "Username is required" },
        { status: 400 }
      );
    }

    const member = await getPublicMemberByIdOrUsername(id);
    if (!member) {
      return NextResponse.json(
        { error: "Member not found" },
        { status: 404 }
      );
    }

    const links = member.links.flatMap((link) => {
      const type = publicLinkType(link);
      return type ? [{ type, url: link.url }] : [];
    });
    const publicProfile = {
      id: member.id,
      name: member.name,
      avatarUrl: member.photoUrl ?? undefined,
      role:
        member.status === "ALUMNI"
          ? "Alumni"
          : member.isLead
            ? "Community Lead"
            : "Member",
      isLead: member.isLead,
      batch: String(member.batch),
      department: member.department,
      ...(member.bio ? { bio: member.bio } : {}),
      ...(member.email ? { email: member.email } : {}),
      skills: member.skills,
      links,
      projects: member.projects.map((project) => ({
        slug: project.slug,
        title: project.title,
        role: project.isLead ? ("lead" as const) : ("contributor" as const),
      })),
      events: member.events.map((event) => ({
        slug: event.slug,
        title: event.title,
        startsAt: event.startsAt,
      })),
      achievements: member.achievements
        .filter((achievement) => achievement.date)
        .map((achievement) => ({
          id: achievement.id,
          title: achievement.title,
          awardedAt: achievement.date!.toISOString(),
        })),
      ...(links.find((link) => link.type === "github")
        ? {
            githubHandle: links
              .find((link) => link.type === "github")
              ?.url.match(/^https?:\/\/(?:www\.)?github\.com\/([^/?#]+)/i)?.[1],
          }
        : {}),
    };

    return NextResponse.json(publicProfile, {
      status: 200,
      headers: {
        "Cache-Control": "s-maxage=60, stale-while-revalidate",
      },
    });
  } catch (err) {
    console.error("[PersonDetailRoute] Error fetching member:", err);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
