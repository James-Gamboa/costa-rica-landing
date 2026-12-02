import { render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { Reveal } from "./reveal"

type ObserverCallback = (entries: Partial<IntersectionObserverEntry>[]) => void

afterEach(() => {
  vi.unstubAllGlobals()
})

describe("Reveal", () => {
  it("keeps content visible when IntersectionObserver is missing", () => {
    vi.stubGlobal("IntersectionObserver", undefined)
    render(<Reveal data-testid="r">Hola</Reveal>)
    const node = screen.getByTestId("r")
    expect(node).toHaveTextContent("Hola")
    expect(node).not.toHaveAttribute("data-reveal", "pending")
  })

  it("hides until intersecting, then reveals once and stops observing", () => {
    let callback: ObserverCallback = () => {}
    const observe = vi.fn()
    const unobserve = vi.fn()
    class FakeObserver {
      constructor(cb: ObserverCallback) {
        callback = cb
      }
      observe = observe
      unobserve = unobserve
      disconnect = vi.fn()
    }
    vi.stubGlobal("IntersectionObserver", FakeObserver)

    render(
      <Reveal data-testid="r" delay={2}>
        Hola
      </Reveal>,
    )
    const node = screen.getByTestId("r")
    expect(node).toHaveAttribute("data-reveal", "pending")
    expect(node.style.getPropertyValue("--reveal-delay")).toBe("2")
    expect(observe).toHaveBeenCalledWith(node)

    callback([{ isIntersecting: true, target: node }])
    expect(node).toHaveAttribute("data-reveal", "shown")
    expect(unobserve).toHaveBeenCalledWith(node)
  })
})
