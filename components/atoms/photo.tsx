import Image from "next/image"
import type { CSSProperties } from "react"

import { cn } from "@/lib/utils"
import type { Photo as PhotoData } from "@/content/landing"

type PhotoProps = {
  photo: PhotoData
  className?: string
}

type ContentPhotoProps = PhotoProps & {
  /** Rendered width per breakpoint (DESIGN.md §7). Required so the browser picks the right srcset entry. */
  sizes: string
}

/**
 * Content image: lazy, with intrinsic width/height (layout stability) and a
 * `--focus` crop point. The hero uses HeroPhoto instead (eager, high priority).
 */
export function Photo({ photo, className, sizes }: ContentPhotoProps) {
  return (
    <Image
      className={cn("media", className)}
      src={`/images/${photo.file}`}
      alt={photo.alt}
      width={photo.width}
      height={photo.height}
      sizes={sizes}
      loading="lazy"
      decoding="async"
      style={{ "--focus": photo.focus } as CSSProperties}
    />
  )
}

/** LCP image: never lazy, fetchPriority high, fills the hero area. */
export function HeroPhoto({ photo, className }: PhotoProps) {
  return (
    <Image
      className={cn("media", className)}
      src={`/images/${photo.file}`}
      alt={photo.alt}
      fill
      sizes="100vw"
      loading="eager"
      fetchPriority="high"
      decoding="async"
      style={{ "--focus": photo.focus } as CSSProperties}
    />
  )
}
