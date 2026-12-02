"use client"

import { useEffect, useState } from "react"

import type { CarouselApi } from "@/components/ui/carousel"

export type CarouselProgress = {
  /** Zero-based index of the selected scroll snap. */
  index: number
  /** Number of scroll snaps (pages), not slides. */
  total: number
  canPrev: boolean
  canNext: boolean
}

const EMPTY: CarouselProgress = { index: 0, total: 0, canPrev: false, canNext: false }

function read(api: NonNullable<CarouselApi>): CarouselProgress {
  return {
    index: api.selectedScrollSnap(),
    total: api.scrollSnapList().length,
    canPrev: api.canScrollPrev(),
    canNext: api.canScrollNext(),
  }
}

/** Live position of an Embla carousel, kept in sync with its snaps. */
export function useCarouselProgress(api: CarouselApi | undefined): CarouselProgress {
  const [progress, setProgress] = useState<CarouselProgress>(EMPTY)

  useEffect(() => {
    if (!api) return
    const update = () => setProgress(read(api))
    update()
    api.on("select", update)
    api.on("reInit", update)
    return () => {
      api.off("select", update)
      api.off("reInit", update)
    }
  }, [api])

  return api ? progress : EMPTY
}
