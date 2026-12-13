"use client";

import * as React from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { Modal } from "@/components/ui/Modal";
import { getGalleryAlt, type GalleryItem } from "@/types/gallery";

export interface LightboxProps {
  items: GalleryItem[];
  index: number | null;
  onClose: () => void;
  onIndexChange: (index: number) => void;
}

export function Lightbox({
  items,
  index,
  onClose,
  onIndexChange,
}: LightboxProps) {
  const touchStartX = React.useRef<number | null>(null);
  const item = index === null ? undefined : items[index];

  React.useEffect(() => {
    if (index === null || !item) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft" && index > 0) {
        event.preventDefault();
        onIndexChange(index - 1);
      } else if (event.key === "ArrowRight" && index < items.length - 1) {
        event.preventDefault();
        onIndexChange(index + 1);
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [index, item, items.length, onIndexChange]);

  React.useEffect(() => {
    if (index === null) return;

    [index - 1, index + 1]
      .filter((neighborIndex) => neighborIndex >= 0 && neighborIndex < items.length)
      .forEach((neighborIndex) => {
        const neighbor = items[neighborIndex];
        const image = new window.Image();
        image.src = neighbor.url;
      });
  }, [index, items]);

  if (!item || index === null) return null;

  const albumName = item.album?.trim() || "CoRE";
  const photoNumber =
    items
      .slice(0, index + 1)
      .filter((candidate) => (candidate.album?.trim() || "CoRE") === albumName)
      .length - 1;
  const alt = getGalleryAlt(item, photoNumber);
  const moveBySwipe = (endX: number) => {
    const startX = touchStartX.current;
    touchStartX.current = null;
    if (startX === null || Math.abs(endX - startX) < 48) return;
    if (endX < startX && index < items.length - 1) {
      onIndexChange(index + 1);
    } else if (endX > startX && index > 0) {
      onIndexChange(index - 1);
    }
  };

  return (
    <Modal
      open
      onClose={onClose}
      title={item.caption || alt}
      description={item.event?.title}
      size="lg"
    >
      <div
        className="space-y-4"
        onTouchStart={(event) => {
          touchStartX.current = event.changedTouches[0]?.clientX ?? null;
        }}
        onTouchEnd={(event) => {
          moveBySwipe(event.changedTouches[0]?.clientX ?? 0);
        }}
      >
        <div className="flex min-h-[220px] items-center justify-center">
          <Image
            key={item.id}
            src={item.url}
            alt={alt}
            width={1600}
            height={900}
            sizes="(min-width: 768px) 80vw, 100vw"
            className="core-photo h-auto max-h-[60vh] w-auto max-w-full object-contain"
          />
        </div>

        <div className="flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onIndexChange(index - 1)}
            disabled={index === 0}
            aria-label="Previous photo"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-line-strong text-fg transition-colors hover:bg-card-hover disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronLeft size={20} aria-hidden="true" />
          </button>
          <p
            className="font-mono text-sm tabular-nums text-fg2"
            aria-live="polite"
            aria-atomic="true"
          >
            {index + 1} / {items.length}
          </p>
          <button
            type="button"
            onClick={() => onIndexChange(index + 1)}
            disabled={index === items.length - 1}
            aria-label="Next photo"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-line-strong text-fg transition-colors hover:bg-card-hover disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronRight size={20} aria-hidden="true" />
          </button>
        </div>
        {item.caption && (
          <p className="text-center text-sm text-fg2">{item.caption}</p>
        )}
      </div>
    </Modal>
  );
}
