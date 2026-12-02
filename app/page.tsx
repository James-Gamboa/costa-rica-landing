import { CtaBand } from "@/components/organisms/cta-band"
import { Destinations } from "@/components/organisms/destinations"
import { Editorial } from "@/components/organisms/editorial"
import { Experiences } from "@/components/organisms/experiences"
import { Hero } from "@/components/organisms/hero"
import { SiteFooter } from "@/components/organisms/site-footer"

export default function Home() {
  return (
    <div className="ds-scope w-full">
      <div>
        <Hero />
        <main>
          <Destinations />
          <Experiences />
          <Editorial />
          <CtaBand />
        </main>
        <SiteFooter />
      </div>
    </div>
  )
}
