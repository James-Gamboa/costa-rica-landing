import { Photo } from "@/components/atoms/photo"
import type { Photo as PhotoData } from "@/content/landing"

/**
 * 3:4 image with no radius, used in the experiences carousel.
 * Slide width = container / `--per-view-photo` (4 desktop, 2 tablet, 1.2 mobile),
 * minus the column gap, so the image is at most 21vw / 44vw / 80vw wide.
 */
export const PHOTO_TILE_SIZES = "(min-width: 1200px) 21vw, (min-width: 740px) 44vw, 80vw"

export function PhotoTile({ photo }: { photo: PhotoData }) {
  return (
    <div className="zoom-frame zoom-frame--square">
      <Photo photo={photo} className="card-photo" sizes={PHOTO_TILE_SIZES} />
    </div>
  )
}
