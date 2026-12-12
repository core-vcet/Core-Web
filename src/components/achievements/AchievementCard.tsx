import Link from "next/link";
import { ShieldCheck } from "lucide-react";

import { PhotoSlot } from "@/components/ui/PhotoSlot";
import type { AchievementCardData } from "@/components/achievements/types";

export function AchievementCard({
  achievement,
}: {
  achievement: AchievementCardData;
}) {
  const year = new Date(achievement.awardedAt).getUTCFullYear();
  const visibleTeam = achievement.team.slice(0, 4);
  const remainingTeam = achievement.team.slice(4);

  return (
    <article className="min-w-0 overflow-hidden rounded-xl border border-line bg-card">
      <PhotoSlot
        aspect="16:9"
        src={achievement.certificateUrl}
        alt={`Certificate for ${achievement.title}`}
        placeholder={`Certificate for ${achievement.title}`}
        className="rounded-t-xl border-x-0 border-t-0"
      />

      <div className="flex h-full min-w-0 flex-col gap-4 p-4 sm:p-5">
        <div className="flex min-w-0 items-start justify-between gap-3">
          <h2 className="min-w-0 break-words text-lg font-semibold leading-snug text-fg">
            {achievement.title}
          </h2>
          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-line-strong px-2.5 py-1 text-xs font-medium text-fg2">
            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            Verified
          </span>
        </div>

        <dl className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1 text-sm text-fg2">
          {achievement.issuer ? (
            <div className="flex min-w-0 items-center gap-2">
              <dt className="sr-only">Issuer</dt>
              <dd className="break-words">{achievement.issuer}</dd>
              <span aria-hidden="true" className="text-fg3">·</span>
            </div>
          ) : null}
          <div>
            <dt className="sr-only">Awarded</dt>
            <dd>
              <time dateTime={achievement.awardedAt} className="font-mono text-fg3">
                {Number.isNaN(year) ? "Year unavailable" : year}
              </time>
            </dd>
          </div>
        </dl>

        {achievement.description ? (
          <p className="line-clamp-3 text-sm leading-6 text-fg2">
            {achievement.description}
          </p>
        ) : null}

        {achievement.team.length > 0 ? (
          <div className="mt-auto min-w-0 border-t border-div pt-3">
            <p className="mb-2 text-xs font-medium uppercase tracking-wide text-fg3">
              Team
            </p>
            <ul className="flex min-w-0 flex-wrap gap-1.5">
              {visibleTeam.map((member, index) => (
                <li
                  key={member.id ?? `${member.name}-${index}`}
                  className="max-w-full break-words rounded-full bg-bg2 px-2.5 py-1 text-xs text-fg2"
                >
                  {member.name}
                </li>
              ))}
              {remainingTeam.length > 0 ? (
                <li
                  aria-label={`${remainingTeam.length} more team members: ${remainingTeam
                    .map((member) => member.name)
                    .join(", ")}`}
                  title={remainingTeam.map((member) => member.name).join(", ")}
                  className="rounded-full border border-line px-2.5 py-1 text-xs text-fg3"
                >
                  +{remainingTeam.length}
                </li>
              ) : null}
            </ul>
          </div>
        ) : null}

        {achievement.project ? (
          <Link
            href={`/projects?project=${encodeURIComponent(achievement.project.slug)}`}
            className="inline-flex min-h-11 items-center self-start text-sm font-medium text-fg underline decoration-line-strong underline-offset-4 hover:decoration-fg"
          >
            Project: {achievement.project.title}
          </Link>
        ) : null}
      </div>
    </article>
  );
}
