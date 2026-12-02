import { Photo } from "@/components/atoms/photo"
import { Reveal } from "@/components/atoms/reveal"
import type { Pillar } from "@/content/landing"

/** 3 columns from 740px (about 30vw after padding), 1 column below (about 90vw). */
const SIZES = "(min-width: 740px) 30vw, 90vw"

/** Colored block holding a 1:1 image, an H3 and a body line. */
export function PillarCard({ pillar, index = 0 }: { pillar: Pillar; index?: number }) {
  return (
    <Reveal as="article" delay={index} className={`card-pillar ${pillar.tone}`}>
      <div className="zoom-frame">
        <Photo photo={pillar.photo} className="card-pillar__media" sizes={SIZES} />
      </div>
      <h3 className="t-h3">{pillar.title}</h3>
      <p className="t-body">{pillar.description}</p>
    </Reveal>
  )
}
