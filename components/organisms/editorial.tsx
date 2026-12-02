import { CtaButton } from "@/components/atoms/cta-button"
import { ArrowIcon } from "@/components/atoms/icons"
import { Photo } from "@/components/atoms/photo"
import { Reveal } from "@/components/atoms/reveal"
import { PillarCard } from "@/components/molecules/pillar-card"
import { editorialPhoto, pillars, repeatBandLines } from "@/content/landing"

export function Editorial() {
  return (
    <section aria-labelledby="historia">
      <div className="lp-split lp-split--even lp-split--flush">
        <div className="bg-brand c-on-brand section--lg flex">
          <Reveal className="stack-5 justify-end px-(--page-margin)">
            <p className="t-eyebrow">Historias</p>
            <h2 className="t-h2l" id="historia">
              Visitá la Reserva Biológica Bosque Nuboso de Monteverde
            </h2>
            <p className="t-body c-on-dark">
              Senderos entre la niebla, puentes colgantes sobre las copas de los
              árboles y un bosque que cambia con cada nube que pasa.
            </p>
            <CtaButton variant="inverse" href="#" icon={<ArrowIcon />}>
              Leer la historia
            </CtaButton>
          </Reveal>
        </div>
        <div className="lp-media-band bg-pink">
          <div className="repeat-band" aria-hidden="true">
            {repeatBandLines.map((line, index) => (
              <p className="repeat-band__line" key={index}>
                {line}
              </p>
            ))}
          </div>
          <Photo
            photo={editorialPhoto}
            className="lp-media-band__photo"
            sizes="(min-width: 1200px) 30vw, 60vw"
          />
        </div>
      </div>
      <div className="lp-cols lp-cols--pillar c-primary">
        {pillars.map((pillar, index) => (
          <PillarCard key={pillar.title} pillar={pillar} index={index} />
        ))}
      </div>
    </section>
  )
}
