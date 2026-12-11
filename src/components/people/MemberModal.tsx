"use client";

import * as React from "react";

import { Avatar } from "@/components/ui/Avatar";
import { Button } from "@/components/ui/button";
import { ErrorState } from "@/components/ui/ErrorState";
import { Modal } from "@/components/ui/Modal";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { TechChip } from "@/components/ui/TechChip";
import {
  fetchMember,
  MembersApiError,
  type PublicMember,
} from "@/lib/api/members";

interface MemberModalProps {
  memberId: string | null;
  onClose: () => void;
}

type MemberRequestState = "loading" | "loaded" | "not-found" | "error";

function MemberModalSkeleton() {
  return (
    <div
      className="space-y-5"
      aria-label="Loading member profile"
      aria-busy="true"
    >
      <div className="flex items-center gap-4">
        <Skeleton className="h-16 w-16 rounded-full" />
        <div className="flex-1 space-y-2">
          <Skeleton className="h-5 w-2/3" />
          <Skeleton className="h-4 w-1/2" />
        </div>
      </div>
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-5/6" />
      <Skeleton className="h-8 w-1/3 rounded-full" />
    </div>
  );
}

export function MemberModal({ memberId, onClose }: MemberModalProps) {
  const [member, setMember] = React.useState<PublicMember | null>(null);
  const [state, setState] = React.useState<MemberRequestState>("loading");
  const [attempt, setAttempt] = React.useState(0);

  React.useEffect(() => {
    if (!memberId) {
      setMember(null);
      setState("loading");
      return;
    }

    const controller = new AbortController();
    setMember(null);
    setState("loading");
    fetchMember(memberId, controller.signal)
      .then((result) => {
        setMember(result);
        setState("loaded");
      })
      .catch((fetchError: unknown) => {
        if (controller.signal.aborted) return;
        if (fetchError instanceof MembersApiError && fetchError.status === 404) {
          setState("not-found");
          return;
        }
        console.error("[MemberModal] Error fetching member:", fetchError);
        setState("error");
      });

    return () => controller.abort();
  }, [attempt, memberId]);

  return (
    <Modal
      open={Boolean(memberId)}
      onClose={onClose}
      title={member?.name ?? "Member profile"}
      description={
        member ? `${member.role} · ${member.department}` : undefined
      }
      size="md"
    >
      {state === "loading" ? (
        <MemberModalSkeleton />
      ) : state === "not-found" ? (
        <div className="flex flex-col items-center gap-4 py-8 text-center">
          <p className="text-lg font-semibold text-fg">Member not found</p>
          <Button variant="secondary" onClick={onClose}>
            Close
          </Button>
        </div>
      ) : state === "error" ? (
        <ErrorState
          title="Unable to load member"
          description="The profile could not be loaded. Please try again."
          onRetry={() => setAttempt((current) => current + 1)}
        />
      ) : member ? (
        <div className="space-y-6">
          <div className="flex min-w-0 items-center gap-4">
            <Avatar name={member.name} src={member.avatarUrl} size={64} />
            <div className="min-w-0 space-y-2">
              <Badge variant={member.role === "Alumni" ? "outline" : "filled"}>
                {member.role}
              </Badge>
              <p className="break-words text-sm text-fg2">
                Batch {member.batch} · {member.department}
              </p>
            </div>
          </div>

          {member.skills.length > 0 && (
            <section className="space-y-3">
              <h3 className="text-sm font-semibold uppercase tracking-wide text-fg">
                Skills
              </h3>
              <div className="flex flex-wrap gap-2">
                {member.skills.map((skill) => (
                  <TechChip key={skill} name={skill} />
                ))}
              </div>
            </section>
          )}

          <div className="flex flex-wrap items-center gap-3 border-t border-line pt-5">
            {member.githubHandle && (
              <Button asChild variant="secondary">
                <a
                  href={`https://github.com/${encodeURIComponent(
                    member.githubHandle.replace(/^@/, ""),
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub
                </a>
              </Button>
            )}
            {member.contributionCount !== undefined && (
              <span className="text-sm text-fg2">
                {member.contributionCount}{" "}
                {member.contributionCount === 1 ? "project" : "projects"}
              </span>
            )}
          </div>
        </div>
      ) : null}
    </Modal>
  );
}
