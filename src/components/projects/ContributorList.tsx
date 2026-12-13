"use client";

import { Avatar } from "@/components/ui/Avatar";
import { Badge } from "@/components/ui/badge";

export interface ProjectMember {
  id: string;
  name: string;
  avatarUrl?: string;
}

export interface ContributorListProps {
  contributors: ProjectMember[];
  leadId?: string;
  onSelectMember: (id: string) => void;
}

const MAX_VISIBLE_CONTRIBUTORS = 8;

export function ContributorList({
  contributors,
  leadId,
  onSelectMember,
}: ContributorListProps) {
  const visibleContributors = contributors.slice(0, MAX_VISIBLE_CONTRIBUTORS);
  const remainingCount = contributors.length - visibleContributors.length;

  return (
    <ul
      aria-label="Project contributors"
      className="grid grid-cols-1 gap-2 sm:grid-cols-2"
    >
      {visibleContributors.map((contributor) => {
        const isLead = contributor.id === leadId;

        return (
          <li key={contributor.id}>
            <button
              type="button"
              onClick={() => onSelectMember(contributor.id)}
              aria-label={`View ${contributor.name}'s profile`}
              className="flex min-h-11 w-full items-center gap-3 rounded-lg border border-line-strong px-3 py-2 text-left transition-colors hover:bg-card-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fg"
            >
              <Avatar
                name={contributor.name}
                src={contributor.avatarUrl}
                size={32}
              />
              <span className="min-w-0 flex-1 truncate text-sm font-medium text-fg">
                {contributor.name}
              </span>
              {isLead && (
                <Badge variant="outline" className="shrink-0 text-xs">
                  Lead
                </Badge>
              )}
            </button>
          </li>
        );
      })}
      {remainingCount > 0 && (
        <li className="flex min-h-11 items-center px-3 text-sm text-fg3">
          +{remainingCount} more
        </li>
      )}
    </ul>
  );
}
