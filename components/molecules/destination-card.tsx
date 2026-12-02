import { ArrowIcon } from "@/components/atoms/icons"
import { Photo } from "@/components/atoms/photo"
import type { Destination } from "@/content/landing"

/** 4 columns (about 21vw) from 1200px, 2 columns (about 44vw) below. */
const SIZES = "(min-width: 1200px) 23vw, 45vw"

/** One link wrapping image, H3 title + arrow, and a body line. */
export function DestinationCard({ destination }: { destination: Destination }) {
  return (
    <a className="card-dest" href={destination.href}>
      <div className="zoom-frame">
        <Photo photo={destination.photo} className="card-dest__media" sizes={SIZES} />
      </div>
      <div className="card-dest__meta">
        <h3 className="t-h3">{destination.title}</h3>
        <ArrowIcon className="ico" />
      </div>
      <p className="t-body">{destination.description}</p>
    </a>
  )
}
