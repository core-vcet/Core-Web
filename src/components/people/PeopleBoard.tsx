"use client";

import * as React from "react";

import { MemberModal } from "@/components/people/MemberModal";
import { MemberRow } from "@/components/people/MemberRow";
import { MemberRowSkeleton } from "@/components/people/MemberRowSkeleton";
import {
  PeopleFilters,
  type PeopleFiltersProps,
} from "@/components/people/PeopleFilters";
import { PeopleScroller } from "@/components/people/PeopleScroller";
import {
  fetchMembersPage,
  type MembersPage,
  type PublicMember,
  type PublicMemberRole,
} from "@/lib/api/members";
import { useModalParam } from "@/lib/hooks/useModalParam";
import { useQueryState } from "@/lib/hooks/useQueryState";
import { Button } from "@/components/ui/button";
import { ErrorState } from "@/components/ui/ErrorState";
import { SectionHeader } from "@/components/ui/SectionHeader";

const PAGE_SIZE = 20;
const DEFAULT_QUERY = { q: "", batch: "", role: "", skills: "" };
const ROLES: PublicMemberRole[] = ["Community Lead", "Member", "Alumni"];

function isPublicRole(value: string): value is PublicMemberRole {
  return ROLES.some((role) => role === value);
}

interface PeopleBoardProps {
  initialMembers: PublicMember[];
  initialLeads: PublicMember[];
  initialNextCursor: string | null;
  initialTotal: number;
  initialFacets: MembersPage["facets"];
  initialQueryKey: string;
  initialError?: boolean;
}

function getQueryKey(query: typeof DEFAULT_QUERY): string {
  return JSON.stringify([query.q, query.batch, query.role, query.skills]);
}

export function PeopleBoard({
  initialMembers,
  initialLeads,
  initialNextCursor,
  initialTotal,
  initialFacets,
  initialQueryKey,
  initialError = false,
}: PeopleBoardProps) {
  const [query, setQuery] = useQueryState(DEFAULT_QUERY);
  const [memberId, openMember, closeMember] = useModalParam("member");
  const [members, setMembers] = React.useState(initialMembers);
  const [leads] = React.useState(initialLeads);
  const [nextCursor, setNextCursor] = React.useState(initialNextCursor);
  const [total, setTotal] = React.useState(initialTotal);
  const [facets, setFacets] = React.useState(initialFacets);
  const [loading, setLoading] = React.useState(false);
  const [loadingMore, setLoadingMore] = React.useState(false);
  const [error, setError] = React.useState(initialError);
  const [retry, setRetry] = React.useState(0);
  const initialQueryKeyRef = React.useRef<string | null>(initialQueryKey);
  const loadMoreController = React.useRef<AbortController | null>(null);
  const queryKey = getQueryKey(query);
  const selectedSkills = React.useMemo(
    () => query.skills.split(",").map((skill) => skill.trim()).filter(Boolean),
    [query.skills],
  );
  const filterValue = React.useMemo(
    () => ({
      q: query.q,
      batch: query.batch,
      role: query.role,
      skills: selectedSkills,
    }),
    [query.batch, query.q, query.role, selectedSkills],
  );
  const requestQuery = React.useMemo(
    () => ({
      search: query.q || undefined,
      batch: /^\d{4}$/.test(query.batch) ? query.batch : undefined,
      role: isPublicRole(query.role) ? query.role : undefined,
      skills: selectedSkills,
      limit: PAGE_SIZE,
    }),
    [query.batch, query.q, query.role, selectedSkills],
  );

  React.useEffect(() => {
    const shouldUseServerData =
      initialQueryKeyRef.current === queryKey && retry === 0;
    initialQueryKeyRef.current = null;
    if (shouldUseServerData) return;

    const controller = new AbortController();
    loadMoreController.current?.abort();
    loadMoreController.current = null;
    setLoading(true);
    setLoadingMore(false);
    setError(false);
    setMembers([]);
    setNextCursor(null);
    setTotal(0);

    fetchMembersPage(requestQuery, controller.signal)
      .then((result) => {
        setMembers(result.items);
        setNextCursor(result.nextCursor);
        setTotal(result.total);
        setFacets(result.facets);
      })
      .catch((fetchError: unknown) => {
        if (controller.signal.aborted) return;
        console.error("[PeopleBoard] Error fetching people:", fetchError);
        setError(true);
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, [queryKey, requestQuery, retry]);

  React.useEffect(
    () => () => loadMoreController.current?.abort(),
    [],
  );

  const handleFilterChange = React.useCallback(
    (next: PeopleFiltersProps["value"]) => {
      setQuery({
        q: next.q ?? "",
        batch: next.batch ?? "",
        role: next.role ?? "",
        skills: next.skills.join(","),
      });
    },
    [setQuery],
  );

  const clearFilters = React.useCallback(() => {
    setQuery({ q: "", batch: "", role: "", skills: "" });
  }, [setQuery]);

  const loadMore = async () => {
    if (!nextCursor || loadingMore) return;

    const controller = new AbortController();
    loadMoreController.current = controller;
    setLoadingMore(true);
    try {
      const result = await fetchMembersPage(
        { ...requestQuery, cursor: nextCursor },
        controller.signal,
      );
      if (controller.signal.aborted) return;
      setMembers((current) => [...current, ...result.items]);
      setNextCursor(result.nextCursor);
      setTotal(result.total);
      setFacets(result.facets);
    } catch (fetchError) {
      if (controller.signal.aborted) return;
      console.error("[PeopleBoard] Error loading more people:", fetchError);
      setError(true);
    } finally {
      if (loadMoreController.current === controller) {
        loadMoreController.current = null;
        if (!controller.signal.aborted) setLoadingMore(false);
      }
    }
  };

  const batchOptions = Array.from(
    new Set([...facets.batches, ...(query.batch ? [query.batch] : [])]),
  );
  const skillOptions = Array.from(
    new Set([...facets.skills, ...selectedSkills]),
  );
  const hasActiveFilters = Boolean(
    query.q.trim() || query.batch || query.role || selectedSkills.length,
  );
  const portraitMembers = leads.map((member) => ({
    id: member.id,
    name: member.name,
    role: member.role,
    batch: member.batch,
    photoUrl: member.avatarUrl,
  }));

  return (
    <section className="mx-auto w-full max-w-7xl min-w-0 space-y-8 px-4 py-10 sm:px-6 lg:px-8">
      <SectionHeader
        keyword="PEOPLE"
        descriptor="built by our community"
        description="Meet CoRE's community leads, members, and alumni."
        as="h1"
      />

      <section aria-labelledby="community-leads-heading" className="space-y-4">
        <h2
          id="community-leads-heading"
          className="text-sm font-semibold uppercase tracking-wide text-fg"
        >
          Community leads
        </h2>
        <PeopleScroller
          members={portraitMembers}
          onSelect={openMember}
        />
      </section>

      <section aria-labelledby="member-directory-heading" className="space-y-5">
        <h2
          id="member-directory-heading"
          className="text-sm font-semibold uppercase tracking-wide text-fg"
        >
          Member directory
        </h2>
        <PeopleFilters
          batches={batchOptions}
          skills={skillOptions}
          roles={ROLES}
          value={filterValue}
          onChange={handleFilterChange}
        />
        <p className="text-sm text-fg3" aria-live="polite">
          {total} {total === 1 ? "member" : "members"}
        </p>

        {error ? (
          <ErrorState
            title="Unable to load people"
            description="The directory could not be loaded. Please try again."
            onRetry={() => setRetry((current) => current + 1)}
          />
        ) : loading ? (
          <div aria-label="Loading members" aria-busy="true">
            {Array.from({ length: 4 }, (_, index) => (
              <MemberRowSkeleton key={index} />
            ))}
          </div>
        ) : total === 0 ? (
          <div className="rounded-xl border border-line p-8 text-center">
            <p className="font-semibold text-fg">
              {hasActiveFilters
                ? "No members match these filters."
                : "No members to display."}
            </p>
            {hasActiveFilters && (
              <Button
                type="button"
                variant="secondary"
                className="mt-4"
                onClick={clearFilters}
              >
                Clear filters
              </Button>
            )}
          </div>
        ) : (
          <>
            <div>
              {members.map((member) => (
                <MemberRow
                  key={member.id}
                  member={member}
                  onSelect={openMember}
                />
              ))}
            </div>
            {nextCursor && (
              <div className="flex justify-center">
                <Button
                  type="button"
                  variant="secondary"
                  onClick={loadMore}
                  disabled={loadingMore}
                >
                  {loadingMore ? "Loading…" : "Load more"}
                </Button>
              </div>
            )}
          </>
        )}
      </section>

      <MemberModal memberId={memberId} onClose={closeMember} />
    </section>
  );
}
