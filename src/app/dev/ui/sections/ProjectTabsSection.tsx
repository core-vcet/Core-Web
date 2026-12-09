"use client";

import * as React from "react";

import { ProjectFilters } from "@/components/projects/ProjectFilters";

export function ProjectTabsSection() {
  const [selected, setSelected] = React.useState("");
  const [search, setSearch] = React.useState("robotics");
  const longDomains = [
    "Web Engineering",
    "Developer Tools",
    "Robotics",
    "Artificial Intelligence",
    "Data Science",
    "Embedded Systems",
    "Cybersecurity",
    "Research",
    "Mobile Applications",
    "Open Source",
  ];

  return (
    <section id="project-tabs" className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold text-fg">ProjectTabsSection</h2>
        <p className="mt-1 text-sm text-fg3">
          Domain tab selection, overflow scrolling, and active search states.
        </p>
      </div>

      <div className="space-y-6 rounded-xl border border-line-strong bg-card p-5">
        <div className="space-y-3">
          <h3 className="text-lg font-medium text-fg">No filter selected</h3>
          <ProjectFilters
            categories={longDomains.slice(0, 3)}
            category=""
            query=""
            onCategoryChange={() => undefined}
            onQueryChange={() => undefined}
          />
        </div>

        <div className="max-w-[360px] space-y-3">
          <h3 className="text-lg font-medium text-fg">
            Long tab list at 360px
          </h3>
          <ProjectFilters
            categories={longDomains}
            category={selected}
            query=""
            onCategoryChange={setSelected}
            onQueryChange={() => undefined}
          />
          <p className="text-xs text-fg3">
            Only the domain tab row scrolls horizontally.
          </p>
        </div>

        <div className="space-y-3">
          <h3 className="text-lg font-medium text-fg">Search active</h3>
          <ProjectFilters
            categories={longDomains.slice(0, 3)}
            category="Robotics"
            query={search}
            onCategoryChange={() => undefined}
            onQueryChange={setSearch}
          />
        </div>
      </div>
    </section>
  );
}

export default ProjectTabsSection;
