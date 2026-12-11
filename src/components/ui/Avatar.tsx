"use client";

import { useState } from "react";

export interface AvatarProps {
  name: string;
  src?: string;
  size?: 32 | 40 | 64;
}

const SIZE_CLASSES: Record<NonNullable<AvatarProps["size"]>, string> = {
  32: "h-8 w-8 text-xs",
  40: "h-10 w-10 text-sm",
  64: "h-16 w-16 text-lg",
};

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "?";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function Avatar({ name, src, size = 40 }: AvatarProps) {
  const [imgError, setImgError] = useState(false);
  const showImage = Boolean(src) && !imgError;

  return (
    <span
      className={`relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-elev font-semibold text-fg select-none ${SIZE_CLASSES[size]}`}
    >
      {showImage ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt={name}
          onError={() => setImgError(true)}
          className="h-full w-full object-cover grayscale transition-[filter] duration-[250ms] ease-out hover:grayscale-0 focus-visible:grayscale-0 group-hover:grayscale-0 group-focus-visible:grayscale-0"
        />
      ) : (
        <span aria-hidden="true">{getInitials(name)}</span>
      )}
    </span>
  );
}