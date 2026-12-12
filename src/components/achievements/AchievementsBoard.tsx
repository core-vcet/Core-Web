"use client";

import * as React from "react";

import { AchievementCard } from "@/components/achievements/AchievementCard";
import { AchievementCardSkeleton } from "@/components/achievements/AchievementCardSkeleton";
import { AchievementBoardSkeleton } from "@/components/achievements/AchievementBoardSkeleton";
import type {
  AchievementCardData,
  AchievementCategory,
} from "@/components/achievements/types";
import { ErrorState } from "@/components/ui/ErrorState";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Select } from "@/components/ui/input";
import { useQueryState } from "@/lib/hooks/useQueryState";

interface ApiAchievement {
  id: string;
  title: string;
  description?: string | null;
  type: string;
  date: string;
  organizer?: string | null;
  proofUrl?: string;
  status?: string;
  members?: Array<{ username?: string; name?: string }>;
  project?: { slug: string; title: string } | null;
}

interface AchievementsResponse {
  ok: boolean;
  data?: {
    items?: ApiAchievement[];
    pagination?: {
      hasMore: boolean;
      nextCursor: string | null;
    };
  };
}

const DEFAULT_QUERY = { category: "", year: "" };
const CATEGORIES: Array<{ value: AchievementCategory | ""; label: string }> = [
  { value: "", label: "All" },
  { value: "award", label: "Awards" },
  { value: "competition", label: "Competitions" },
  { value: "publication", label: "Publications" },
  { value: "milestone", label: "Milestones" },
];

function categoryForType(type: string): AchievementCategory {
  const normalized = type.toLowerCase();
  if (/(publication|paper|journal|research)/.test(normalized)) {
    return "publication";
  }
  if (/(milestone|anniversary|years? of)/.test(normalized)) {
    return "milestone";
  }
  if (/(competition|hackathon|contest|olympiad|tournament)/.test(normalized)) {
    return "competition";
  }
  return "award";
}

function toAchievement(item: ApiAchievement): AchievementCardData {
  return {
    id: item.id,
    title: item.title,
    description: item.description,
    issuer: item.organizer,
    awardedAt: item.date,
    category: categoryForType(item.type),
    certificateUrl: item.proofUrl,
    team: (item.members ?? []).map((member) => ({
      id: member.username,
      name: member.name || member.username || "CoRE member",
    })),
    project: item.project ?? undefined,
  };
}

async function requestAchievements(signal: AbortSignal) {
  const items: ApiAchievement[] = [];
  let cursor: string | null = null;

  do {
    const params = new URLSearchParams({ limit: "50" });
    if (cursor) params.set("cursor", cursor);

    const response = await fetch(`/api/achievements?${params.toString()}`, {
      signal,
      cache: "no-store",
    });
    const result = (await response.json()) as AchievementsResponse;
    if (
      !response.ok ||
      !result.ok ||
      !Array.isArray(result.data?.items) ||
      !result.data.pagination
    ) {
      throw new Error("Unable to load achievements");
    }

    items.push(...result.data.items);
    const { hasMore, nextCursor } = result.data.pagination;
    if (!hasMore || !nextCursor || nextCursor === cursor) break;
    cursor = nextCursor;
  } while (!signal.aborted);

  // The endpoint already restricts results to verified and public records.
  // Keep this guard for APIs or mocks that include an explicit status field.
  return items
    .filter((item) => item.status === undefined || item.status === "verified")
    .map(toAchievement);
}

export function AchievementsBoard() {
  const [query, setQuery] = useQueryState(DEFAULT_QUERY);
  const [achievements, setAchievements] = React.useState<AchievementCardData[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState(false);
  const [retry, setRetry] = React.useState(0);
  const tabRefs = React.useRef<Array<HTMLButtonElement | null>>([]);

  React.useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError(false);

    requestAchievements(controller.signal)
      .then(setAchievements)
      .catch((fetchError: unknown) => {
        if (controller.signal.aborted) return;
        if (process.env.NODE_ENV === "development") {
          console.error("[AchievementsBoard] Error fetching achievements:", fetchError);
        }
        setError(true);
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, [retry]);

  if (loading) return <AchievementBoardSkeleton />;

  const filteredAchievements = achievements.filter((achievement) => {
    const year = String(new Date(achievement.awardedAt).getUTCFullYear());
    return (
      (!query.category || achievement.category === query.category) &&
      (!query.year || year === query.year)
    );
  });
  const years = Array.from(
    new Set(
      achievements.map((achievement) =>
        String(new Date(achievement.awardedAt).getUTCFullYear()),
      ),
    ),
  )
    .filter((year) => year !== "NaN")
    .sort((a, b) => Number(b) - Number(a));
  const hasFilters = Boolean(query.category || query.year);

  const clearFilters = () => setQuery({ category: "", year: "" });
  const onTabKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    let nextIndex: number | undefined;
    if (event.key === "ArrowRight") nextIndex = (index + 1) % CATEGORIES.length;
    if (event.key === "ArrowLeft") {
      nextIndex = (index - 1 + CATEGORIES.length) % CATEGORIES.length;
    }
    if (event.key === "Home") nextIndex = 0;
    if (event.key === "End") nextIndex = CATEGORIES.length - 1;
    if (nextIndex === undefined) return;
    event.preventDefault();
    tabRefs.current[nextIndex]?.focus();
    setQuery({ category: CATEGORIES[nextIndex].value });
  };

  return (
    <section className="mx-auto w-full max-w-7xl min-w-0 space-y-8 px-4 py-10 sm:px-6 lg:px-8">
      <SectionHeader
        keyword="RECOGNITION"
        descriptor="Achievements earned by CoRE"
        description="Verified awards, publications, and milestones from our community."
        as="h1"
      />

      <div className="space-y-5">
        <div
          role="tablist"
          aria-label="Filter achievements by category"
          className="flex max-w-full gap-2 overflow-x-auto overscroll-x-contain pb-2"
        >
          {CATEGORIES.map((category, index) => {
            const selected = query.category === category.value;
            return (
              <button
                key={category.value || "all"}
                ref={(element) => {
                  tabRefs.current[index] = element;
                }}
                type="button"
                role="tab"
                aria-selected={selected}
                tabIndex={selected ? 0 : -1}
                onClick={() => setQuery({ category: category.value })}
                onKeyDown={(event) => onTabKeyDown(event, index)}
                className={[
                  "min-h-11 shrink-0 rounded-full border px-4 text-sm font-medium transition-colors",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fg",
                  selected
                    ? "border-btn bg-btn text-btn-text"
                    : "border-line-strong bg-transparent text-fg hover:bg-card-hover",
                ].join(" ")}
              >
                {category.label}
              </button>
            );
          })}
        </div>

        <div className="w-full sm:max-w-xs">
          <label htmlFor="achievement-year" className="mb-2 block text-sm font-medium text-fg">
            Year
          </label>
          <Select
            id="achievement-year"
            value={query.year}
            onChange={(event) => setQuery({ year: event.target.value })}
            aria-label="Filter achievements by year"
          >
            <option value="">All years</option>
            {query.year && !years.includes(query.year) ? (
              <option value={query.year}>{query.year}</option>
            ) : null}
            {years.map((year) => (
              <option key={year} value={year}>
                {year}
              </option>
            ))}
          </Select>
        </div>
      </div>

      {error ? (
        <ErrorState
          title="Unable to load achievements"
          description="Achievements could not be loaded. Please try again."
          onRetry={() => setRetry((current) => current + 1)}
        />
      ) : achievements.length === 0 ? (
        <div className="rounded-xl border border-line px-6 py-12 text-center">
          <p className="text-base text-fg2">
            Achievements will appear here once verified.
          </p>
        </div>
      ) : filteredAchievements.length === 0 ? (
        <div className="rounded-xl border border-line px-6 py-12 text-center">
          <p className="text-base text-fg2">
            No achievements match this filter.
          </p>
          {hasFilters ? (
            <button
              type="button"
              onClick={clearFilters}
              className="mt-3 min-h-11 rounded-lg px-4 text-sm font-medium text-fg underline underline-offset-4"
            >
              Clear
            </button>
          ) : null}
        </div>
      ) : (
        <>
          <p className="text-sm text-fg3" aria-live="polite">
            {filteredAchievements.length} {filteredAchievements.length === 1 ? "achievement" : "achievements"}
          </p>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {filteredAchievements.map((achievement) => (
              <AchievementCard key={achievement.id} achievement={achievement} />
            ))}
          </div>
        </>
      )}
    </section>
  );
}
