"use client";

import { PeopleScroller } from "@/components/people/PeopleScroller";
import { PeopleScrollerSkeleton } from "@/components/people/PeopleScrollerSkeleton";

const SAMPLE_PHOTO_URL =
  "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600&q=80";

const FOUR_MEMBERS = [
  {
    id: "lead-1",
    name: "Aarav Shetty",
    role: "Community Lead",
    batch: "2026",
    photoUrl: SAMPLE_PHOTO_URL,
  },
  {
    id: "lead-2",
    name: "Shri Lakshmi Narasimha Bhatta Kukkila",
    role: "Engineering Lead",
    batch: "2025",
  },
  {
    id: "lead-3",
    name: "Nisha Rao",
    role: "Design Lead",
    batch: "2027",
    photoUrl: SAMPLE_PHOTO_URL,
  },
  {
    id: "lead-4",
    name: "Rohan Pai",
    role: "Operations Lead",
    batch: "2026",
    photoUrl: SAMPLE_PHOTO_URL,
  },
];

const ONE_MEMBER = [FOUR_MEMBERS[1]];
const TWENTY_MEMBERS = Array.from({ length: 20 }, (_, index) => ({
  ...FOUR_MEMBERS[index % FOUR_MEMBERS.length],
  id: `community-lead-${index + 1}`,
  name:
    index === 7
      ? "Shri Lakshmi Narasimha Bhatta Kukkila"
      : `Community Lead ${index + 1}`,
}));

function handleSelect(id: string) {
  console.info(`Selected community lead: ${id}`);
}

export function PeopleScrollerSection() {
  return (
    <section id="people-scroller" className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold text-fg">PeopleScroller</h2>
        <p className="mt-1 text-sm text-fg3">
          Horizontal, keyboard- and touch-operable lead cards with position
          controls.
        </p>
      </div>

      <div className="space-y-8 rounded-xl border border-line-strong bg-card p-5">
        <div className="space-y-3">
          <h3 className="font-semibold text-fg">1 member · missing photo</h3>
          <PeopleScroller members={ONE_MEMBER} onSelect={handleSelect} />
        </div>

        <div className="space-y-3">
          <h3 className="font-semibold text-fg">
            4 members · long name and missing photo
          </h3>
          <PeopleScroller members={FOUR_MEMBERS} onSelect={handleSelect} />
        </div>

        <div className="space-y-3">
          <h3 className="font-semibold text-fg">20 members</h3>
          <PeopleScroller members={TWENTY_MEMBERS} onSelect={handleSelect} />
        </div>

        <div className="space-y-3 border-t border-div pt-6">
          <h3 className="font-semibold text-fg">Loading skeleton</h3>
          <PeopleScrollerSkeleton />
        </div>

        <div className="space-y-3 border-t border-div pt-6">
          <h3 className="font-semibold text-fg">Empty state</h3>
          <PeopleScroller members={[]} onSelect={handleSelect} />
        </div>
      </div>
    </section>
  );
}
