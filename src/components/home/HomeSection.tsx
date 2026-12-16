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
    <section className="border-t border-div even:bg-bg2">
      <div className="mx-auto w-full max-w-7xl space-y-8 px-4 py-14 sm:px-6 md:py-20 lg:space-y-12 lg:px-8 lg:py-24">
        <SectionHeader
          keyword={keyword}
          descriptor={descriptor}
          description={description}
          action={action}
        />
        <div className="min-w-0">
          <Suspense fallback={fallback}>{children}</Suspense>
        </div>
      </div>
    </section>
  );
}
