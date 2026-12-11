"use client";

import { useMemo, useState } from "react";

import { SectionHeader } from "@/components/ui/SectionHeader";
import { LeaderboardFilters } from "@/components/leaderboard/LeaderboardFilters";
import { LeaderboardTable } from "@/components/leaderboard/LeaderboardTable";
import { OptInNotice } from "@/components/leaderboard/OptInNotice";
import { Podium } from "@/components/leaderboard/Podium";
import {
  leaderboardCategories,
  leaderboardFixtures,
  leaderboardSemesters,
} from "@/content/leaderboard.fixtures";

export function LeaderboardBoard() {
  const [selectedCategory, setSelectedCategory] =
    useState("All categories");
  const [selectedSemester, setSelectedSemester] =
    useState("All semesters");

  const filteredEntries = useMemo(() => {
    return leaderboardFixtures
      .filter((entry) => {
        const categoryMatches =
          selectedCategory === "All categories" ||
          entry.category === selectedCategory;

        const semesterMatches =
          selectedSemester === "All semesters" ||
          entry.semester === selectedSemester;

        return categoryMatches && semesterMatches;
      })
      .sort((a, b) => b.points - a.points)
      .map((entry, index) => ({
        ...entry,
        rank: index + 1,
      }));
  }, [selectedCategory, selectedSemester]);

  return (
    <main className="mx-auto w-full max-w-7xl min-w-0 space-y-8 px-4 py-10 sm:px-6 lg:px-8">
      <SectionHeader
        keyword="LEADERBOARD"
        descriptor="community contributions"
        description="Recognising members who contribute to the CoRE community."
        as="h1"
      />

      <OptInNotice />

      <LeaderboardFilters
        categories={leaderboardCategories}
        semesters={leaderboardSemesters}
        selectedCategory={selectedCategory}
        selectedSemester={selectedSemester}
        onCategoryChange={setSelectedCategory}
        onSemesterChange={setSelectedSemester}
      />

      <section className="space-y-4">
        <div>
          <h2 className="text-lg font-semibold text-fg">
            Top contributors
          </h2>
          <p className="mt-1 text-sm text-text2">
            The three highest-scoring members for the selected filters.
          </p>
        </div>

        <Podium entries={filteredEntries} />
      </section>

      <section className="space-y-4">
        <div>
          <h2 className="text-lg font-semibold text-fg">
            All contributors
          </h2>
          <p className="mt-1 text-sm text-text2">
            {filteredEntries.length} members in this view.
          </p>
        </div>

        <LeaderboardTable entries={filteredEntries} />
      </section>
    </main>
  );
}
