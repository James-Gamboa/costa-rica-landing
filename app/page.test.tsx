import { render, screen, within } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it } from "vitest"

import Home from "./page"

function setup() {
  return render(<Home />)
}

describe("landing page structure", () => {
  it("has exactly one h1 reading Pura Vida", () => {
    setup()
    const h1s = screen.getAllByRole("heading", { level: 1 })
    expect(h1s).toHaveLength(1)
    expect(h1s[0]).toHaveTextContent("Pura Vida")
  })

  it("exposes banner, main and contentinfo landmarks", () => {
    setup()
    expect(screen.getByRole("banner")).toBeInTheDocument()
    expect(screen.getAllByRole("main")).toHaveLength(1)
    expect(screen.getByRole("contentinfo")).toBeInTheDocument()
  })

  it.each([
    "Destinos destacados",
    "Viajá a tu ritmo",
    "Visitá la Reserva Biológica Bosque Nuboso de Monteverde",
    "¿Qué tipo de viajero sos?",
  ])("labels a section by its H2: %s", (title) => {
    setup()
    const region = screen.getByRole("region", { name: title })
    expect(region.tagName).toBe("SECTION")
    expect(
      within(region).getByRole("heading", { level: 2, name: title }),
    ).toBeInTheDocument()
    expect(screen.getByRole("main")).toContainElement(region)
  })

  it("renders destination cards as links containing an h3", () => {
    setup()
    const section = screen.getByRole("region", { name: "Destinos destacados" })
    const names = ["Guanacaste", "Caribe", "Llanuras del Norte", "Pacífico Sur"]
    for (const name of names) {
      const link = within(section).getByRole("link", { name: new RegExp(name) })
      expect(
        within(link).getByRole("heading", { level: 3, name }),
      ).toBeInTheDocument()
    }
  })

  it("renders pillar articles with h3", () => {
    setup()
    const articles = screen.getAllByRole("article")
    expect(articles).toHaveLength(3)
    for (const article of articles) {
      expect(within(article).getByRole("heading", { level: 3 })).toBeVisible()
    }
  })
})

describe("images", () => {
  it("loads the hero eagerly with high fetch priority", () => {
    setup()
    const hero = screen.getByAltText(/Bahía de aguas tranquilas/)
    expect(hero).not.toHaveAttribute("loading", "lazy")
    expect(hero).toHaveAttribute("fetchpriority", "high")
  })

  it("lazy-loads every other image and gives all of them alt text", () => {
    setup()
    const images = screen.getAllByRole("img")
    // 1 hero + 4 destinations + 9 carousel tiles + 1 editorial + 3 pillars + 1 CTA
    expect(images).toHaveLength(19)
    for (const img of images) {
      expect(img).toHaveAttribute("alt")
      expect(img.getAttribute("alt")).not.toBe("")
    }
    // The hero uses next/image `fill` (sized by its container); all others carry intrinsic size.
    const sized = images.filter((i) => i.hasAttribute("width") && i.hasAttribute("height"))
    expect(sized).toHaveLength(18)
    const lazy = images.filter((i) => i.getAttribute("loading") === "lazy")
    expect(lazy).toHaveLength(18)
  })
})

describe("accessible names and decorative content", () => {
  it.each(["Buscar", "Abrir menú", "Anterior", "Siguiente"])(
    "has an icon button named %s",
    (name) => {
      setup()
      expect(screen.getByRole("button", { name })).toBeInTheDocument()
    },
  )

  it("hides the repeat band from assistive tech", () => {
    const { container } = setup()
    const band = container.querySelector(".repeat-band")
    expect(band).not.toBeNull()
    expect(band).toHaveAttribute("aria-hidden", "true")
  })

  it("marks every inline svg as decorative", () => {
    const { container } = setup()
    const svgs = container.querySelectorAll("svg")
    expect(svgs.length).toBeGreaterThan(0)
    for (const svg of svgs) {
      expect(svg).toHaveAttribute("aria-hidden", "true")
    }
  })

  it("names the primary navigation", () => {
    setup()
    expect(
      screen.getByRole("navigation", { name: "Principal" }),
    ).toBeInTheDocument()
  })
})

describe("subscription form", () => {
  it("has a labelled email field with autocomplete=email", () => {
    setup()
    const email = screen.getByLabelText("Correo electrónico")
    expect(email).toHaveAttribute("type", "email")
    expect(email).toHaveAttribute("autocomplete", "email")
  })

  it("has a consent checkbox and a Suscribite submit button", () => {
    setup()
    expect(
      screen.getByRole("checkbox", { name: /Acepto recibir correos/ }),
    ).toBeInTheDocument()
    const submit = screen.getByRole("button", { name: "Suscribite" })
    expect(submit).toHaveAttribute("type", "submit")
  })

  it("does not navigate when submitted (no backend yet)", async () => {
    setup()
    const user = userEvent.setup()
    await user.type(screen.getByLabelText("Correo electrónico"), "a@b.co")
    await user.click(screen.getByRole("button", { name: "Suscribite" }))
    expect(screen.getByLabelText("Correo electrónico")).toHaveValue("a@b.co")
  })
})
