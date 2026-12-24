"use client";

import Image from "next/image";
import { useState } from "react";
import { ImageOff } from "lucide-react";
import { previewSrc } from "@/lib/archive-types";

type Props = { src: string; alt: string; width: number; height: number; sizes: string; className?: string; priority?: boolean; loading?: "eager" | "lazy"; unoptimized?: boolean };

/** Shows a labelled tile of the same shape when an image file is missing, instead of a broken icon. */
export function SafeImage({ className = "", ...props }: Props) {
  const [failed, setFailed] = useState<string | null>(null);
  if (failed === props.src) {
    return (
      <span role="img" aria-label={`${props.alt}. Image file missing.`} className={`flex flex-col items-center justify-center gap-2 bg-surface-3 p-3 text-center text-xs text-muted ${className}`} style={{ aspectRatio: `${props.width} / ${props.height}` }}>
        <ImageOff className="h-6 w-6" aria-hidden />
        Image file missing
      </span>
    );
  }
  return (
    <Image
      {...props}
      src={previewSrc(props.src)}
      alt={props.alt}
      className={className}
      onError={() => setFailed(props.src)}
      // An image can fail before React attaches onError, so check once on mount too.
      ref={(el) => {
        if (el?.complete && el.naturalWidth === 0 && el.currentSrc) setFailed(props.src);
      }}
    />
  );
}

/** The same fallback for plain thumbnails. `compact` drops the caption where there is no room for it. */
export function SafeThumb({ src, alt, className = "", compact = false }: { src: string; alt: string; className?: string; compact?: boolean }) {
  const [failed, setFailed] = useState<string | null>(null);
  if (failed === src) {
    return (
      <span role={alt ? "img" : undefined} aria-label={alt ? `${alt}. Image file missing.` : undefined} aria-hidden={!alt || undefined} className={`flex flex-col items-center justify-center gap-1 bg-surface-3 p-1 text-center text-xs text-muted ${className}`}>
        <ImageOff className="h-5 w-5 shrink-0" aria-hidden />
        {!compact && "Image file missing"}
      </span>
    );
  }
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={previewSrc(src)}
      alt={alt}
      className={className}
      loading="lazy"
      onError={() => setFailed(src)}
      ref={(el) => {
        if (el?.complete && el.naturalWidth === 0 && el.currentSrc) setFailed(src);
      }}
    />
  );
}
