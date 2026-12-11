"use client";

import { PhotoSlot } from "@/components/ui/PhotoSlot";

export interface MemberPortrait {
  id: string;
  name: string;
  role: string;
  batch: string;
  photoUrl?: string;
}

interface MemberPortraitCardProps {
  member: MemberPortrait;
  onSelect: (id: string) => void;
}

export function MemberPortraitCard({
  member,
  onSelect,
}: MemberPortraitCardProps) {
  return (
    <button
      type="button"
      data-people-card
      onClick={() => onSelect(member.id)}
      className="group w-[min(58vw,18rem)] shrink-0 snap-start border border-line bg-card p-3 text-left transition-colors hover:border-line-strong focus-visible:border-line-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fg"
    >
      <PhotoSlot
        aspect="4:5"
        src={member.photoUrl}
        alt={`${member.name} portrait`}
        placeholder="Photo here: 4:5 portrait"
        className="transition-colors group-hover:border-line-strong group-hover:grayscale-0 group-focus-visible:border-line-strong group-focus-visible:grayscale-0"
      />
      <span className="mt-4 block break-words font-display text-2xl leading-tight text-fg">
        {member.name}
      </span>
      <span className="mt-2 block text-sm text-fg2">{member.role}</span>
      <span className="mt-1 block text-sm text-fg3">{member.batch}</span>
    </button>
  );
}
