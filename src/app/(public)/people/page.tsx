import type { Metadata } from "next";
import { Suspense } from "react";

import { PeopleBoard } from "@/components/people/PeopleBoard";
import { PeopleBoardSkeleton } from "@/components/people/PeopleBoardSkeleton";
import {
  toPublicMember,
  type PublicMember,
  type PublicMemberRole,
} from "@/lib/api/members";
import { getPublicMembers } from "@/services/member.service";

export const metadata: Metadata = {
  title: "People",
  description: "Meet CoRE community leads, members, and alumni.",
};

const PAGE_SIZE = 20;
const ROLE_OPTIONS: PublicMemberRole[] = [
  "Community Lead",
  "Member",
  "Alumni",
];
const EMPTY_FACETS = { batches: [] as string[], skills: [] as string[] };

type PeopleSearchParams = Record<string, string | string[] | undefined>;

function firstValue(value: string | string[] | undefined): string {
  return Array.isArray(value) ? value[0] ?? "" : value ?? "";
}

function normalizeRole(value: string): PublicMemberRole | undefined {
  return ROLE_OPTIONS.find((role) => role === value);
}

export default async function PeoplePage({
  searchParams,
}: {
  searchParams?: PeopleSearchParams;
}) {
  const q = firstValue(searchParams?.q);
  const batch = firstValue(searchParams?.batch);
  const roleValue = firstValue(searchParams?.role);
  const role = normalizeRole(roleValue);
  const skills = Array.from(
    new Set(
      firstValue(searchParams?.skills)
        .split(",")
        .map((skill) => skill.trim())
        .filter(Boolean),
    ),
  );
  const year = /^\d{4}$/.test(batch) ? Number(batch) : undefined;
  const initialQueryKey = JSON.stringify([
    q,
    batch,
    roleValue,
    skills.join(","),
  ]);
  let initialMembers: PublicMember[] = [];
  let initialNextCursor: string | null = null;
  let initialTotal = 0;
  let initialFacets = EMPTY_FACETS;
  let initialError = false;
  let initialLeads: PublicMember[] = [];

  const [directoryResult, leadResult] = await Promise.allSettled([
    getPublicMembers({
      search: q || undefined,
      skill: undefined,
      skills,
      year,
      status: undefined,
      role,
      cursor: undefined,
      limit: PAGE_SIZE,
    }),
    getPublicMembers({
      search: undefined,
      skill: undefined,
      skills: [],
      year: undefined,
      status: "ACTIVE",
      role: "Community Lead",
      cursor: undefined,
      limit: 12,
    }),
  ]);

  if (directoryResult.status === "fulfilled") {
    initialMembers = directoryResult.value.items.map(toPublicMember);
    initialNextCursor = directoryResult.value.nextCursor;
    initialTotal = directoryResult.value.total;
    initialFacets = directoryResult.value.facets;
  } else {
    console.error("[PeoplePage] Error fetching directory:", directoryResult.reason);
    initialError = true;
  }

  if (leadResult.status === "fulfilled") {
    initialLeads = leadResult.value.items.map(toPublicMember);
  } else {
    console.error("[PeoplePage] Error fetching community leads:", leadResult.reason);
  }

  return (
    <Suspense fallback={<PeopleBoardSkeleton />}>
      <PeopleBoard
        initialMembers={initialMembers}
        initialLeads={initialLeads}
        initialNextCursor={initialNextCursor}
        initialTotal={initialTotal}
        initialFacets={initialFacets}
        initialQueryKey={initialQueryKey}
        initialError={initialError}
      />
    </Suspense>
  );
}
