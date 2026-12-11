import {
  ApprovalStatus,
  EventStatus,
  MembershipStatus,
} from "@prisma/client";

import { prisma } from "@/lib/prisma";

export async function getHomeMetrics() {
  const [projects, events, members, achievements] = await Promise.all([
    prisma.project.count({
      where: { approvalStatus: ApprovalStatus.PUBLISHED },
    }),
    prisma.event.count({
      where: {
        status: {
          in: [
            EventStatus.UPCOMING,
            EventStatus.REGISTRATION_OPEN,
            EventStatus.REGISTRATION_CLOSED,
            EventStatus.ONGOING,
            EventStatus.COMPLETED,
            EventStatus.ARCHIVED,
          ],
        },
      },
    }),
    prisma.member.count({
      where: {
        membershipStatus: {
          in: [MembershipStatus.ACTIVE, MembershipStatus.ALUMNI],
        },
      },
    }),
    prisma.achievement.count({
      where: { verified: true, public: true },
    }),
  ]);

  return { projects, events, members, achievements };
}
