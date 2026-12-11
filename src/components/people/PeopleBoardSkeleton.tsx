import { MemberRowSkeleton } from "@/components/people/MemberRowSkeleton";
import { PeopleScrollerSkeleton } from "@/components/people/PeopleScrollerSkeleton";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function PeopleBoardSkeleton() {
  return (
    <section className="mx-auto w-full max-w-7xl min-w-0 space-y-8 px-4 py-10 sm:px-6 lg:px-8">
      <SectionHeader
        keyword="PEOPLE"
        descriptor="built by our community"
        description="Meet CoRE's community leads, members, and alumni."
        as="h1"
      />
      <section className="space-y-4">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-fg">
          Community leads
        </h2>
        <PeopleScrollerSkeleton />
      </section>
      <section className="space-y-4">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-fg">
          Member directory
        </h2>
        <div aria-label="Loading members" aria-busy="true">
          {Array.from({ length: 4 }, (_, index) => (
            <MemberRowSkeleton key={index} />
          ))}
        </div>
      </section>
    </section>
  );
}
