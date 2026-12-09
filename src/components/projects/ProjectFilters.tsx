"use client";

import * as React from "react";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";

interface ProjectFiltersProps {
  categories: string[];
  category: string;
  query: string;
  onCategoryChange: (category: string) => void;
  onQueryChange: (query: string) => void;
}

export function ProjectFilters({
  categories,
  category,
  query,
  onCategoryChange,
  onQueryChange,
}: ProjectFiltersProps) {
  const tabs = ["", ...categories];
  const tabRefs = React.useRef<Array<HTMLButtonElement | null>>([]);

  const handleTabKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    let nextIndex: number | undefined;
    if (event.key === "ArrowRight") nextIndex = (index + 1) % tabs.length;
    if (event.key === "ArrowLeft")
      nextIndex = (index - 1 + tabs.length) % tabs.length;
    if (event.key === "Home") nextIndex = 0;
    if (event.key === "End") nextIndex = tabs.length - 1;
    if (nextIndex === undefined) return;

    event.preventDefault();
    tabRefs.current[nextIndex]?.focus();
    onCategoryChange(tabs[nextIndex]);
  };

  return (
    <div className="space-y-4">
      <div
        role="tablist"
        aria-label="Filter projects by domain"
        className="flex max-w-full gap-2 overflow-x-auto overscroll-x-contain pb-2"
      >
        {tabs.map((tab, index) => {
          const selected = category === tab;
          return (
            <button
              key={tab || "all"}
              type="button"
              role="tab"
              aria-selected={selected}
              tabIndex={selected ? 0 : -1}
              ref={(element) => {
                tabRefs.current[index] = element;
              }}
              onClick={() => onCategoryChange(tab)}
              onKeyDown={(event) => handleTabKeyDown(event, index)}
              className={[
                "min-h-11 shrink-0 rounded-full border px-4 text-sm font-medium transition-colors",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fg",
                selected
                  ? "border-btn bg-btn text-btn-text"
                  : "border-line-strong bg-transparent text-fg hover:bg-card-hover",
              ].join(" ")}
            >
              {tab || "All"}
            </button>
          );
        })}
      </div>

      <div className="w-full sm:max-w-md">
        <Input
          type="search"
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
          maxLength={80}
          placeholder="Search projects"
          aria-label="Search projects"
          leftIcon={<Search size={18} />}
        />
      </div>
    </div>
  );
}
