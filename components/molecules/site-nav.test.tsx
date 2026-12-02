import { render, screen, within } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it } from "vitest"

import { navLinks } from "@/content/landing"

import { SiteNav } from "./site-nav"

describe("mobile menu", () => {
  it("opens from the menu button with the four links, logo and a close button", async () => {
    render(<SiteNav />)
    const user = userEvent.setup()
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument()

    await user.click(screen.getByRole("button", { name: "Abrir menú" }))
    const dialog = await screen.findByRole("dialog")
    for (const link of navLinks) {
      expect(within(dialog).getByRole("link", { name: link.label })).toBeInTheDocument()
    }
    expect(within(dialog).getByText("COSTA RICA")).toBeInTheDocument()
    expect(
      within(dialog).getByRole("button", { name: "Cerrar menú" }),
    ).toBeInTheDocument()
  })

  it("closes when a link is clicked", async () => {
    render(<SiteNav />)
    const user = userEvent.setup()
    await user.click(screen.getByRole("button", { name: "Abrir menú" }))
    const dialog = await screen.findByRole("dialog")
    await user.click(within(dialog).getByRole("link", { name: navLinks[0].label }))
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
  })

  it("closes with the close button", async () => {
    render(<SiteNav />)
    const user = userEvent.setup()
    await user.click(screen.getByRole("button", { name: "Abrir menú" }))
    await user.click(await screen.findByRole("button", { name: "Cerrar menú" }))
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
  })
})
