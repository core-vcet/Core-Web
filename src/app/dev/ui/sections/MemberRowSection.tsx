"use client";

import { MemberRow } from "@/components/people/MemberRow";
import { MemberRowSkeleton } from "@/components/people/MemberRowSkeleton";

const SAMPLE_AVATAR_URL =
  "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=400&q=80";

const MEMBERS: Array<{
  id: string;
  label: string;
  member: Parameters<typeof MemberRow>[0]["member"];
}> = [
  {
    id: "no-avatar",
    label: "No avatar (initials fallback)",
    member: {
      id: "m-1",
      name: "Karthik Kamath",
      role: "Core Member",
      batch: "2027",
      skills: ["TypeScript", "React", "PostgreSQL"],
      githubHandle: "karthikkamath",
      contributionCount: 18,
    },
  },
  {
    id: "long-name",
    label: "Long name (wraps cleanly at 360px)",
    member: {
      id: "m-2",
      name: "Shri Lakshmi Narasimha Bhatta Kukkila",
      avatarUrl: SAMPLE_AVATAR_URL,
      role: "Frontend Lead",
      batch: "2026",
      skills: ["Next.js", "Tailwind CSS"],
      githubHandle: "slnbhatta",
      contributionCount: 42,
    },
  },
  {
    id: "zero-skills",
    label: "Zero skills",
    member: {
      id: "m-3",
      name: "Niharika Pai",
      avatarUrl: SAMPLE_AVATAR_URL,
      role: "Design Member",
      batch: "2028",
      skills: [],
      githubHandle: "niharikapai",
      contributionCount: 4,
    },
  },
  {
    id: "eight-skills",
    label: "Eight skills (shows 3 chips + +5)",
    member: {
      id: "m-4",
      name: "Pranav Hegde",
      avatarUrl: SAMPLE_AVATAR_URL,
      role: "Full-Stack Maintainer",
      batch: "2026",
      skills: [
        "TypeScript",
        "React",
        "Next.js",
        "Node.js",
        "PostgreSQL",
        "Prisma",
        "Docker",
        "Git",
      ],
      githubHandle: "pranavhegde",
      contributionCount: 96,
    },
  },
  {
    id: "alumni",
    label: "Alumni member",
    member: {
      id: "m-5",
      name: "Sneha Bhat",
      avatarUrl: SAMPLE_AVATAR_URL,
      role: "Alumni · Former CoRE Lead",
      batch: "Class of 2025",
      skills: ["Python", "FastAPI", "Linux"],
      githubHandle: "snehabhat",
      contributionCount: 64,
    },
  },
];

function handleSelectMember(id: string) {
  console.info(`Selected member: ${id}`);
}

export function MemberRowSection() {
  return (
    <section className="space-y-6" id="member-row">
      <div>
        <h2 className="text-xl font-semibold text-fg">MemberRow</h2>
        <p className="mt-1 text-sm text-fg3">
          Interactive member rows with avatar fallback, skill chip overflow,
          monospace metadata, responsive wrapping, and skeleton state.
        </p>
      </div>

      <div className="space-y-5 rounded-xl border border-line-strong bg-card p-5">
        {MEMBERS.map(({ id, label, member }) => (
          <div key={id}>
            <h3 className="mb-2 text-lg font-medium text-fg">{label}</h3>
            <div className="border-t border-div">
              <MemberRow member={member} onSelect={handleSelectMember} />
            </div>
          </div>
        ))}

        <div>
          <h3 className="mb-2 text-lg font-medium text-fg">Loading skeleton</h3>
          <div className="border-t border-div">
            <MemberRowSkeleton />
          </div>
        </div>
      </div>
    </section>
  );
}

export default MemberRowSection;