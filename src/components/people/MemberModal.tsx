"use client";

import * as React from "react";

import { Avatar } from "@/components/ui/Avatar";
import { Button } from "@/components/ui/button";
import { ErrorState } from "@/components/ui/ErrorState";
import { Modal } from "@/components/ui/Modal";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { TechChip } from "@/components/ui/TechChip";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { ProfileProjects } from "@/components/people/ProfileProjects";
import { ProjectModal } from "@/components/projects/ProjectModal";
import { useModalParam } from "@/lib/hooks/useModalParam";
import {
  fetchMember,
  MembersApiError,
  type PublicMember,
} from "@/lib/api/members";

interface MemberModalProps {
  memberId: string | null;
  onClose: () => void;
  previewMember?: PublicMember;
  previewState?: "loading" | "not-found" | "error";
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

export function MemberModal({
  memberId,
  onClose,
  previewMember,
  previewState,
}: MemberModalProps) {
  const [member, setMember] = React.useState<PublicMember | null>(null);
  const [state, setState] = React.useState<MemberRequestState>("loading");
  const [attempt, setAttempt] = React.useState(0);
  const [projectSlug, openProject, closeProject] = useModalParam("project");

  React.useEffect(() => {
    if (previewMember || previewState) {
      setMember(previewMember ?? null);
      setState(previewState ?? "loaded");
      return;
    }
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
  }, [attempt, memberId, previewMember, previewState]);

  const projects = member?.projects ?? [];
  const events = member?.events ?? [];
  const achievements = member?.achievements ?? [];
  const githubLink =
    member?.links.find((link) => link.type === "github")?.url ??
    (member?.githubHandle
      ? `https://github.com/${encodeURIComponent(member.githubHandle.replace(/^@/, ""))}`
      : undefined);
  const socialLinks =
    member?.links
      .filter((link) => link.type !== "github")
      .map((link) => ({ type: link.type, url: link.url })) ?? [];

  return (
    <>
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
              <p
                className={
                  member.isLead
                    ? "break-words font-display text-2xl min-[480px]:text-[24px] text-fg"
                    : "break-words font-sans text-lg text-fg"
                }
              >
                {member.name}
              </p>
              <p className="break-words text-sm text-fg2">
                Batch {member.batch} · {member.department}
              </p>
            </div>
          </div>

          {member.bio && (
            <section className="space-y-2">
              <h3 className="text-sm font-semibold uppercase tracking-wide text-fg">
                Biography
              </h3>
              <p className="whitespace-pre-wrap text-sm leading-6 text-fg2">
                {member.bio}
              </p>
            </section>
          )}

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

          {(socialLinks.length > 0 || member.email) && (
            <section className="space-y-3">
              <h3 className="text-sm font-semibold uppercase tracking-wide text-fg">
                Public links
              </h3>
              <div className="flex flex-wrap items-center gap-3">
                <SocialLinks links={socialLinks} />
                {member.email && (
                  <Button asChild variant="secondary">
                    <a href={`mailto:${member.email}`}>Email</a>
                  </Button>
                )}
              </div>
            </section>
          )}

          <section className="space-y-3">
            <h3 className="text-sm font-semibold uppercase tracking-wide text-fg">
              Projects
            </h3>
            <ProfileProjects projects={projects} onSelect={openProject} />
          </section>

          <section className="space-y-3">
            <h3 className="text-sm font-semibold uppercase tracking-wide text-fg">
              Events participated
            </h3>
            {events.length === 0 ? (
              <p className="text-sm text-fg3">No events added yet.</p>
            ) : (
              <ul className="space-y-2">
                {events.map((event) => (
                  <li
                    key={event.slug}
                    className="rounded-lg border border-line px-4 py-3"
                  >
                    <p className="font-medium text-fg">{event.title}</p>
                    <p className="mt-1 text-xs text-fg3">
                      {new Date(event.startsAt).toLocaleDateString()}
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section className="space-y-3">
            <h3 className="text-sm font-semibold uppercase tracking-wide text-fg">
              Achievements
            </h3>
            {achievements.length === 0 ? (
              <p className="text-sm text-fg3">No achievements added yet.</p>
            ) : (
              <ul className="space-y-2">
                {achievements.map((achievement) => (
                  <li
                    key={achievement.id}
                    className="rounded-lg border border-line px-4 py-3"
                  >
                    <p className="font-medium text-fg">{achievement.title}</p>
                    <p className="mt-1 text-xs text-fg3">
                      {new Date(achievement.awardedAt).toLocaleDateString()}
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </section>

          <div className="flex flex-wrap items-center gap-3 border-t border-line pt-5">
            {githubLink && (
              <Button asChild variant="secondary">
                <a
                  href={githubLink}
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
    <ProjectModal slug={projectSlug} onClose={closeProject} />
    </>
  );
}
