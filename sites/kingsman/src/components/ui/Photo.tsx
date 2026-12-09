/* eslint-disable @next/next/no-img-element -- product photos are pre-rendered at 480/800/1200 by scripts/process_images.py */
import type { CSSProperties } from "react";
import type { Photo as PhotoT } from "@/data/catalog";

type Props = {
  photo: PhotoT;
  alt: string;
  sizes: string;
  className?: string;
  style?: CSSProperties;
  priority?: boolean;
  draggable?: boolean;
};

const base = (src: string) => src.replace(/\.webp$/, "");

/** Brand photo with an exact srcset and intrinsic size (no layout shift). */
export function Photo({ photo, alt, sizes, className = "", style, priority = false, draggable = false }: Props) {
  const b = base(photo.src);
  return (
    <img
      src={`${b}-800.webp`}
      srcSet={`${b}-480.webp 480w, ${b}-800.webp 800w, ${b}-1200.webp 1200w`}
      sizes={sizes}
      width={photo.w}
      height={photo.h}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
      draggable={draggable}
      className={className}
      style={{ backgroundColor: photo.tone, ...style }}
    />
  );
}

export const photoUrl = (photo: PhotoT, w: 480 | 800 | 1200 = 480) => `${base(photo.src)}-${w}.webp`;
