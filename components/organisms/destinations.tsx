import { ArrowLink } from "@/components/atoms/arrow-link"
import { Reveal } from "@/components/atoms/reveal"
import { DestinationCard } from "@/components/molecules/destination-card"
import { destinations } from "@/content/landing"

export function Destinations() {
  return (
    <section className="section bg-surface c-primary" aria-labelledby="destinos">
      <div className="container stack-8">
        <Reveal className="lp-split">
          <div className="lp-split__a stack-3">
            <p className="t-eyebrow">Regiones de Costa Rica</p>
            <h2 className="t-h2l" id="destinos">
              Destinos destacados
            </h2>
          </div>
          <div className="lp-split__b stack-4">
            <p className="t-body">
              Siete regiones en un país pequeño, cada una con su clima, su
              paisaje y su ritmo. Estas cuatro son un buen comienzo.
            </p>
            <ArrowLink href="#">Ver las 7 regiones</ArrowLink>
          </div>
        </Reveal>
        <div className="lp-cols lp-cols--dest">
          {destinations.map((destination, index) => (
            <Reveal key={destination.title} delay={index}>
              <DestinationCard destination={destination} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
