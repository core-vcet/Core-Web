import { Suspense, type ReactNode } from "react";

import {
  SectionHeader,
  type SectionHeaderProps,
} from "@/components/ui/SectionHeader";

interface HomeSectionProps {
  keyword: SectionHeaderProps["keyword"];
  descriptor: string;
  description: string;
  action: NonNullable<SectionHeaderProps["action"]>;
  fallback: ReactNode;
  children: ReactNode;
}

export function HomeSection({
  keyword,
  descriptor,
  description,
  action,
  fallback,
  children,
}: HomeSectionProps) {
  return (
    <section className="mx-auto w-full max-w-7xl space-y-6 px-4 sm:px-6 lg:px-8">
      <SectionHeader
        keyword={keyword}
        descriptor={descriptor}
        description={description}
        action={action}
      />
      <div className="min-w-0">
        <Suspense fallback={fallback}>{children}</Suspense>
      </div>
    </section>
  );
}
