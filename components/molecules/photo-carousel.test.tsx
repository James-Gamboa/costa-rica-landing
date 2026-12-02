import { render, screen, within } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"

import { experiencePhotos } from "@/content/landing"

const { api } = vi.hoisted(() => {
  const total = 3
  let index = 0
  const handlers = new Map<string, Set<() => void>>()
  const emit = (event: string) => handlers.get(event)?.forEach((cb) => cb())
  const api = {
    selectedScrollSnap: () => index,
    scrollSnapList: () => Array.from({ length: total }, () => 0),
    canScrollPrev: () => index > 0,
    canScrollNext: () => index < total - 1,
    scrollNext: () => {
      index += 1
      emit("select")
    },
    scrollPrev: () => {
      index -= 1
      emit("select")
    },
    on: (event: string, cb: () => void) => {
      handlers.set(event, (handlers.get(event) ?? new Set()).add(cb))
      return api
    },
    off: (event: string, cb: () => void) => {
      handlers.get(event)?.delete(cb)
      return api
    },
  }
  return { api }
})

vi.mock("embla-carousel-react", () => ({
  default: () => [() => {}, api],
}))

import { PhotoCarousel } from "./photo-carousel"

describe("PhotoCarousel", () => {
  it("is a labelled carousel region with numbered slides", () => {
    render(
      <PhotoCarousel
        photos={experiencePhotos}
        label="Experiencias"
        action={<a href="#">Más</a>}
      />,
    )
    const region = screen.getByRole("region", { name: "Experiencias" })
    expect(region).toHaveAttribute("aria-roledescription", "carrusel")
    const slides = within(region).getAllByRole("group")
    expect(slides).toHaveLength(experiencePhotos.length)
    expect(slides[0]).toHaveAttribute(
      "aria-label",
      `1 de ${experiencePhotos.length}`,
    )
    expect(slides[0]).toHaveAttribute("aria-roledescription", "diapositiva")
  })

  it("wires the pager to the carousel api", async () => {
    render(
      <PhotoCarousel
        photos={experiencePhotos}
        label="Experiencias"
        action={<a href="#">Más</a>}
      />,
    )
    const user = userEvent.setup()
    expect(screen.getByText("1 / 3")).toBeInTheDocument()
    expect(screen.getByRole("button", { name: "Anterior" })).toBeDisabled()

    await user.click(screen.getByRole("button", { name: "Siguiente" }))
    expect(screen.getByText("2 / 3")).toBeInTheDocument()
    expect(screen.getByRole("button", { name: "Anterior" })).toBeEnabled()

    await user.click(screen.getByRole("button", { name: "Siguiente" }))
    expect(screen.getByText("3 / 3")).toBeInTheDocument()
    expect(screen.getByRole("button", { name: "Siguiente" })).toBeDisabled()
  })
})
