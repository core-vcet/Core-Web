"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import {
  MemberPortraitCard,
  type MemberPortrait,
} from "@/components/people/MemberPortraitCard";

export interface PeopleScrollerProps {
  members: MemberPortrait[];
  onSelect: (id: string) => void;
}

export function PeopleScroller({ members, onSelect }: PeopleScrollerProps) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const getCurrentIndex = () => {
    const scroller = scrollerRef.current;
    if (!scroller || members.length < 2) return 0;

    if (
      scroller.scrollLeft + scroller.clientWidth >=
      scroller.scrollWidth - 1
    ) {
      return members.length - 1;
    }

    const scrollerLeft =
      scroller.getBoundingClientRect().left + scroller.clientLeft;
    const cards = Array.from(
      scroller.querySelectorAll<HTMLElement>("[data-people-card]"),
    );

    return cards.reduce(
      (closestIndex, card, index) => {
        const cardStart =
          scroller.scrollLeft +
          card.getBoundingClientRect().left -
          scrollerLeft;
        const closestCard = cards[closestIndex];
        const closestStart =
          scroller.scrollLeft +
          closestCard.getBoundingClientRect().left -
          scrollerLeft;
        return Math.abs(cardStart - scroller.scrollLeft) <
          Math.abs(closestStart - scroller.scrollLeft)
          ? index
          : closestIndex;
      },
      0,
    );
  };

  const scrollToIndex = (index: number) => {
    const scroller = scrollerRef.current;
    const card = scroller?.querySelectorAll<HTMLElement>(
      "[data-people-card]",
    )[index];
    if (!scroller || !card) return;

    const reducedMotion =
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
    const left =
      scroller.scrollLeft +
      card.getBoundingClientRect().left -
      scroller.getBoundingClientRect().left -
      scroller.clientLeft;

    scroller.scrollTo({
      left,
      behavior: reducedMotion ? "auto" : "smooth",
    });
  };

  const navigate = (direction: -1 | 1) => {
    const nextIndex = Math.max(
      0,
      Math.min(members.length - 1, getCurrentIndex() + direction),
    );
    if (nextIndex !== getCurrentIndex()) scrollToIndex(nextIndex);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      navigate(event.key === "ArrowLeft" ? -1 : 1);
    }
  };

  if (members.length === 0) {
    return (
      <p className="border-y border-div py-6 text-fg2">
        Our community leads will appear here.
      </p>
    );
  }

  return (
    <div className="space-y-4">
      <div
        ref={scrollerRef}
        role="region"
        aria-roledescription="carousel"
        aria-label="Community leads"
        tabIndex={0}
        onKeyDown={handleKeyDown}
        onScroll={() => setCurrentIndex(getCurrentIndex())}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain pb-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fg"
      >
        {members.map((member) => (
          <MemberPortraitCard
            key={member.id}
            member={member}
            onSelect={onSelect}
          />
        ))}
      </div>

      <div className="flex items-center justify-between gap-4">
        <div className="flex gap-2">
          <button
            type="button"
            aria-label="Previous community lead"
            onClick={() => navigate(-1)}
            disabled={currentIndex === 0}
            className="inline-flex h-11 w-11 min-h-[44px] min-w-[44px] items-center justify-center border border-line-strong text-fg transition-opacity disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronLeft aria-hidden="true" className="h-5 w-5" />
          </button>
          <button
            type="button"
            aria-label="Next community lead"
            onClick={() => navigate(1)}
            disabled={currentIndex === members.length - 1}
            className="inline-flex h-11 w-11 min-h-[44px] min-w-[44px] items-center justify-center border border-line-strong text-fg transition-opacity disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronRight aria-hidden="true" className="h-5 w-5" />
          </button>
        </div>
        <span
          aria-live="polite"
          aria-atomic="true"
          className="font-mono tabular-nums text-sm text-fg2"
        >
          {currentIndex + 1} / {members.length}
        </span>
      </div>
    </div>
  );
}
