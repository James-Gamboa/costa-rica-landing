import { CtaButton } from "@/components/atoms/cta-button"
import { ArrowIcon } from "@/components/atoms/icons"
import { Photo } from "@/components/atoms/photo"
import { Reveal } from "@/components/atoms/reveal"
import { ctaPhoto } from "@/content/landing"

export function CtaBand() {
  return (
    <section
      className="section--lg bg-yellow c-primary"
      id="cta"
      aria-labelledby="test"
    >
      <Reveal className="container lp-split lp-split--center">
        <div className="lp-split__a stack-5">
          <p className="t-eyebrow">Test de viajero</p>
          <h2 className="t-h2l" id="test">
            ¿Qué tipo de viajero sos?
          </h2>
          <p className="t-body">
            Respondé unas preguntas y recibí ideas de destinos y experiencias
            pensadas para vos.
          </p>
          <CtaButton variant="secondary" href="#" icon={<ArrowIcon />}>
            Hacer el test
          </CtaButton>
        </div>
        <Photo
          photo={ctaPhoto}
          className="lp-split__b lp-photo-43"
          sizes="(min-width: 1200px) 45vw, 90vw"
        />
      </Reveal>
    </section>
  )
}
