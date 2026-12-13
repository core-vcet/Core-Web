import { prisma } from "@/lib/prisma";
import { ApprovalStatus, MembershipStatus, Prisma } from "@prisma/client";
import { PeopleQuery, PublicMemberDetail, PublicMemberSummary } from "@/types/people.schema";

export const PUBLIC_MEMBER_SELECT = {
  id: true,
  username: true,
  displayName: true,
  avatarUrl: true,
  bio: true,
  department: true,
  batchYear: true,
  membershipStatus: true,
  showEmail: true,
  skills: {
    select: {
      skill: {
        select: {
          name: true,
        },
      },
    },
  },
  links: {
    select: {
      title: true,
      url: true,
      icon: true,
    },
  },
  projects: {
    where: {
      project: {
        approvalStatus: "PUBLISHED" as const,
      },
    },
    select: {
      role: true,
      isLead: true,
      project: {
        select: {
          id: true,
          title: true,
          slug: true,
        },
      },
    },
  },
  achievements: {
    where: {
      achievement: {
        verified: true,
        public: true,
      },
    },
    select: {
      achievement: {
        select: {
          id: true,
          title: true,
          slug: true,
          description: true,
          date: true,
        },
      },
    },
  },
  user: {
    select: {
      email: true,
      eventOrganizers: {
        select: {
          event: {
            select: {
              title: true,
              slug: true,
              startAt: true,
              status: true,
            },
          },
        },
      },
      eventRegistrations: {
        select: {
          status: true,
          event: {
            select: {
              title: true,
              slug: true,
              startAt: true,
              status: true,
            },
          },
        },
      },
    },
  },
} as const;

export async function getPublicMembers(query: PeopleQuery): Promise<{
  items: PublicMemberSummary[];
  nextCursor: string | null;
  total: number;
  facets: {
    batches: string[];
    skills: string[];
  };
}> {
  const { search, skill, skills, year, status, role, cursor, limit } = query;
  const effectiveStatus =
    status ??
    (role === "Alumni"
      ? MembershipStatus.ALUMNI
      : role
        ? MembershipStatus.ACTIVE
        : undefined);

  const whereConditions: Prisma.MemberWhereInput[] = [
    {
      membershipStatus: effectiveStatus
        ? effectiveStatus
        : { in: [MembershipStatus.ACTIVE, MembershipStatus.ALUMNI] },
    },
  ];

  if (search) {
    whereConditions.push({
      OR: [
        { displayName: { contains: search, mode: "insensitive" } },
        { username: { contains: search, mode: "insensitive" } },
        { department: { contains: search, mode: "insensitive" } },
        {
          skills: {
            some: {
              skill: {
                name: { contains: search, mode: "insensitive" },
              },
            },
          },
        },
      ],
    });
  }

  const selectedSkills = Array.from(
    new Set([...(skills ?? []), ...(skill ? [skill] : [])]),
  );
  selectedSkills.forEach((selectedSkill) => {
    whereConditions.push({
      skills: {
        some: {
          skill: {
            name: { equals: selectedSkill, mode: "insensitive" },
          },
        },
      },
    });
  });

  if (role === "Community Lead") {
    whereConditions.push({
      projects: {
        some: {
          isLead: true,
          project: { approvalStatus: ApprovalStatus.PUBLISHED },
        },
      },
    });
  } else if (role === "Member") {
    whereConditions.push({
      NOT: {
        projects: {
          some: {
            isLead: true,
            project: { approvalStatus: ApprovalStatus.PUBLISHED },
          },
        },
      },
    });
  }

  if (year !== undefined) {
    whereConditions.push({
      batchYear: year,
    });
  }

  const where: Prisma.MemberWhereInput = {
    AND: whereConditions,
  };

  const [members, total, batchRows, skillRows] = await prisma.$transaction([
    prisma.member.findMany({
      where,
      take: limit + 1,
      cursor: cursor ? { id: cursor } : undefined,
      skip: cursor ? 1 : 0,
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        username: true,
        displayName: true,
        avatarUrl: true,
        department: true,
        batchYear: true,
        membershipStatus: true,
        skills: {
          select: {
            skill: {
              select: {
                name: true,
              },
            },
          },
        },
        links: {
          select: {
            url: true,
          },
        },
        projects: {
          where: {
            project: { approvalStatus: ApprovalStatus.PUBLISHED },
          },
          select: {
            isLead: true,
          },
        },
        _count: {
          select: {
            projects: {
              where: {
                project: {
                  approvalStatus: ApprovalStatus.PUBLISHED,
                },
              },
            },
          },
        },
      },
    }),
    prisma.member.count({ where }),
    prisma.member.findMany({
      where: {
        membershipStatus: {
          in: [MembershipStatus.ACTIVE, MembershipStatus.ALUMNI],
        },
      },
      distinct: ["batchYear"],
      orderBy: { batchYear: "desc" },
      select: { batchYear: true },
    }),
    prisma.skill.findMany({
      where: {
        members: {
          some: {
            member: {
              membershipStatus: {
                in: [MembershipStatus.ACTIVE, MembershipStatus.ALUMNI],
              },
            },
          },
        },
      },
      orderBy: { name: "asc" },
      select: { name: true },
    }),
  ]);

  let nextCursor: string | null = null;
  if (members.length > limit) {
    const nextItem = members.pop();
    nextCursor = nextItem?.id ?? null;
  }

  const items: PublicMemberSummary[] = members.map((member) => {
    const isLead = member.projects.some((project) => project.isLead);
    const githubHandle = member.links
      .map((link) =>
        /^https?:\/\/(?:www\.)?github\.com\/([^/?#]+)/i.exec(link.url)?.[1],
      )
      .find(Boolean);

    return {
      id: member.id,
      username: member.username,
      name: member.displayName,
      photoUrl: member.avatarUrl,
      title: member.department,
      department: member.department,
      batch: member.batchYear,
      skills: member.skills.map((memberSkill) => memberSkill.skill.name),
      projectCount: member._count.projects,
      role:
        member.membershipStatus === MembershipStatus.ALUMNI
          ? "Alumni"
          : isLead
            ? "Community Lead"
            : "Member",
      isLead,
      ...(githubHandle ? { githubHandle } : {}),
    };
  });

  return {
    items,
    nextCursor,
    total,
    facets: {
      batches: batchRows.map((member) => String(member.batchYear)),
      skills: skillRows.map((item) => item.name),
    },
  };
}

export async function getPublicMemberByIdOrUsername(
  identity: string,
): Promise<PublicMemberDetail | null> {
  const member = await prisma.member.findFirst({
    where: {
      OR: [
        { id: identity },
        { username: { equals: identity, mode: "insensitive" } },
      ],
      membershipStatus: { in: [MembershipStatus.ACTIVE, MembershipStatus.ALUMNI] },
    },
    select: PUBLIC_MEMBER_SELECT,
  });

  if (!member) {
    return null;
  }

  const publicEvents = new Map<
    string,
    { title: string; slug: string; startsAt: string }
  >();
  for (const organizer of member.user.eventOrganizers) {
    if (organizer.event.status === "DRAFT" || organizer.event.status === "CANCELLED") {
      continue;
    }
    publicEvents.set(organizer.event.slug, {
      title: organizer.event.title,
      slug: organizer.event.slug,
      startsAt: organizer.event.startAt.toISOString(),
    });
  }
  for (const registration of member.user.eventRegistrations) {
    if (
      registration.status === "CANCELLED" ||
      registration.status === "NO_SHOW" ||
      registration.event.status === "DRAFT" ||
      registration.event.status === "CANCELLED"
    ) {
      continue;
    }
    publicEvents.set(registration.event.slug, {
      title: registration.event.title,
      slug: registration.event.slug,
      startsAt: registration.event.startAt.toISOString(),
    });
  }

  return {
    id: member.id,
    username: member.username,
    name: member.displayName,
    isLead: member.projects.some((project) => project.isLead),
    photoUrl: member.avatarUrl,
    title: member.department,
    batch: member.batchYear,
    bio: member.bio,
    department: member.department,
    status: member.membershipStatus,
    email: member.showEmail ? member.user.email : null,
    skills: member.skills.map((s) => s.skill.name),
    projectCount: member.projects.length,
    links: member.links.map((l) => ({
      title: l.title,
      url: l.url,
      icon: l.icon,
    })),
    projects: member.projects.map((p) => ({
      id: p.project.id,
      title: p.project.title,
      slug: p.project.slug,
      role: p.role,
      isLead: p.isLead,
    })),
    achievements: member.achievements.map((a) => ({
      id: a.achievement.id,
      title: a.achievement.title,
      slug: a.achievement.slug,
      description: a.achievement.description,
      date: a.achievement.date,
    })),
    events: Array.from(publicEvents.values()),
  };
}

export async function getPublicMemberByUsername(
  username: string,
): Promise<PublicMemberDetail | null> {
  return getPublicMemberByIdOrUsername(username);
}
