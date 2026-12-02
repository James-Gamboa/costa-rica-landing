"use client"

import { useState, type ReactNode } from "react"

import { Pager } from "@/components/molecules/pager"
import { PhotoTile } from "@/components/molecules/photo-tile"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel"
import type { Photo } from "@/content/landing"
import { useCarouselProgress } from "@/hooks/use-carousel-progress"

type PhotoCarouselProps = {
  photos: Photo[]
  /** Accessible name of the carousel region. */
  label: string
  /** Rendered at the start of the footer row, opposite the pager. */
  action: ReactNode
}

/**
 * Swipeable photo strip (Embla). Slides per view come from `--per-view-photo`;
 * the pager pages by view (`slidesToScroll: "auto"`). Keyboard: focus the
 * region and use the left/right arrow keys.
 */
export function PhotoCarousel({ photos, label, action }: PhotoCarouselProps) {
  const [api, setApi] = useState<CarouselApi>()
  const progress = useCarouselProgress(api)

  return (
    <div className="stack-8">
      <Carousel
        setApi={setApi}
        opts={{ align: "start", slidesToScroll: "auto" }}
        aria-label={label}
        aria-roledescription="carrusel"
        tabIndex={0}
      >
        <CarouselContent className="-ml-(--col-gap)">
          {photos.map((photo, index) => (
            <CarouselItem
              key={photo.file}
              className="carousel-slide basis-[calc(100%/var(--per-view-photo))] pl-(--col-gap)"
              aria-label={`${index + 1} de ${photos.length}`}
              aria-roledescription="diapositiva"
            >
              <PhotoTile photo={photo} />
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
      <div className="row-4 justify-between">
        {action}
        <Pager
          index={progress.index}
          total={progress.total}
          canPrev={progress.canPrev}
          canNext={progress.canNext}
          onPrev={() => api?.scrollPrev()}
          onNext={() => api?.scrollNext()}
        />
      </div>
    </div>
  )
}
