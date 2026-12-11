"use client";

import { Avatar } from "@/components/ui/Avatar";
import { Badge } from "@/components/ui/badge";
import { TechChip } from "@/components/ui/TechChip";

export interface MemberRowProps {
  member: {
    id: string;
    name: string;
    avatarUrl?: string;
    role: string;
    batch: string;
    department?: string;
    isLead?: boolean;
    skills: string[];
    githubHandle?: string;
    contributionCount?: number;
  };
  onSelect: (id: string) => void;
}

export function MemberRow({ member, onSelect }: MemberRowProps) {
  const visibleSkills = member.skills.slice(0, 3);
  const remainingSkillsCount = Math.max(0, member.skills.length - 3);
  const hasExtras =
    Boolean(member.githubHandle) || typeof member.contributionCount === "number";

  return (
    <button
      type="button"
      onClick={() => onSelect(member.id)}
      className="group flex w-full items-start gap-3 border-b border-div px-3 py-3 text-left transition-colors hover:bg-card-hover focus-visible:bg-card-hover sm:items-center sm:px-4"
    >
      <div className="pt-0.5 sm:pt-0">
        <Avatar name={member.name} src={member.avatarUrl} size={40} />
      </div>

      <div className="flex min-w-0 flex-1 flex-col gap-1.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
        <div className="min-w-0 flex-1">
          <div className="flex min-w-0 flex-wrap items-baseline gap-x-2 gap-y-1">
            <span className="break-words [overflow-wrap:anywhere] font-semibold text-fg">
              {member.name}
            </span>
            {member.role === "Alumni" ? (
              <Badge variant="outline">Alumni</Badge>
            ) : (
              <span className="min-w-0 break-words [overflow-wrap:anywhere] text-sm text-fg2">
                {member.role}
              </span>
            )}
            <span className="whitespace-nowrap font-mono text-xs text-fg2">
              {member.batch}
            </span>
            {member.department && (
              <span className="min-w-0 break-words text-xs text-fg3">
                {member.department}
              </span>
            )}
          </div>

          {hasExtras && (
            <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-fg2">
              {member.githubHandle && (
                <span className="font-mono">
                  @{member.githubHandle.replace(/^@/, "")}
                </span>
              )}
              {typeof member.contributionCount === "number" && (
                <span className="font-mono tabular-nums">
                  {member.contributionCount}{" "}
                  {member.contributionCount === 1 ? "project" : "projects"}
                </span>
              )}
            </div>
          )}
        </div>

        {visibleSkills.length > 0 && (
          <div className="flex flex-wrap items-center gap-1.5 sm:justify-end">
            {visibleSkills.map((skill) => (
              <TechChip key={skill} label={skill} size="sm" />
            ))}
            {remainingSkillsCount > 0 && (
              <TechChip label={`+${remainingSkillsCount}`} size="sm" />
            )}
          </div>
        )}
      </div>
    </button>
  );
}