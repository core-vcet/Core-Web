import type { Metadata } from "next";
import { Suspense } from "react";

import { ProjectsBoard } from "@/components/projects/ProjectsBoard";
import { ProjectsBoardSkeleton } from "@/components/projects/ProjectsBoardSkeleton";

export const metadata: Metadata = {
  title: "Projects",
  description: "Explore projects built by the CoRE community.",
};

export default function ProjectsPage() {
  return (
    <Suspense fallback={<ProjectsBoardSkeleton />}>
      <ProjectsBoard />
    </Suspense>
  );
}
