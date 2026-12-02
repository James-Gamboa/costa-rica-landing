import { CtaButton } from "@/components/atoms/cta-button"
import { PlusIcon } from "@/components/atoms/icons"
import { Reveal } from "@/components/atoms/reveal"
import { CategoryCard } from "@/components/molecules/category-card"
import { PhotoCarousel } from "@/components/molecules/photo-carousel"
import { categories, experiencePhotos } from "@/content/landing"

export function Experiences() {
  return (
    <section className="section bg-inverse c-on-dark" aria-labelledby="experiencias">
      <div className="container stack-8">
        <Reveal className="lp-split">
          <div className="lp-split__a stack-3">
            <p className="t-eyebrow">Experiencias y actividades</p>
            <h2 className="t-h2l c-on-brand" id="experiencias">
              Viajá a tu ritmo
            </h2>
          </div>
          <p className="lp-split__b t-body">
            Elegí cómo querés vivir Costa Rica: con lujo, adrenalina, calma o en
            pareja. Cada estilo tiene sus lugares.
          </p>
        </Reveal>
        <div className="lp-cols lp-cols--cat">
          {categories.map((category, index) => (
            <Reveal key={category.title} delay={index}>
              <CategoryCard category={category} />
            </Reveal>
          ))}
        </div>
        <Reveal>
          <PhotoCarousel
            photos={experiencePhotos}
            label="Experiencias"
            action={
              <CtaButton variant="primary" href="#" icon={<PlusIcon />}>
                Descubrí más actividades
              </CtaButton>
            }
          />
        </Reveal>
      </div>
    </section>
  )
}
