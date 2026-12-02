import { CtaButton } from "@/components/atoms/cta-button"
import { HeroPhoto } from "@/components/atoms/photo"
import { PlusIcon } from "@/components/atoms/icons"
import { SiteNav } from "@/components/molecules/site-nav"
import { heroPhoto } from "@/content/landing"

export function Hero() {
  return (
    <header className="hero lp-hero">
      <HeroPhoto photo={heroPhoto} className="hero__media" />
      <div className="hero__veil hero__veil--strong" />
      <div className="hero__content container">
        <SiteNav />
        <div className="lp-split mt-auto pb-(--row-spacing)">
          <div className="lp-split__a lp-split__a--full stack-4">
            <p className="t-eyebrow hero-in hero-in--1">Bienvenido a Costa Rica</p>
            <h1 className="t-display hero-in hero-in--2">
              Pura <br />
              Vida
            </h1>
          </div>
          <div className="lp-split__b stack-5">
            <p className="t-lead hero-in hero-in--3">
              Playas en dos océanos, volcanes, bosques nubosos y una forma de
              vivir sin prisa. Descubrí qué tipo de viajero sos y por dónde
              empieza tu viaje.
            </p>
            <CtaButton
              variant="primary"
              href="#cta"
              className="hero-in hero-in--4"
              icon={<PlusIcon />}
            >
              Empezá tu viaje
            </CtaButton>
          </div>
        </div>
      </div>
    </header>
  )
}
