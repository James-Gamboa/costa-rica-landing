import { act, render, renderHook, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"

import { useCarouselProgress } from "@/hooks/use-carousel-progress"

import { Pager } from "./pager"

function fakeApi(total: number) {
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
  return api
}

describe("Pager", () => {
  it("shows the counter and disables previous at the start", () => {
    render(
      <Pager
        index={0}
        total={3}
        canPrev={false}
        canNext
        onPrev={() => {}}
        onNext={() => {}}
      />,
    )
    expect(screen.getByText("1 / 3")).toBeInTheDocument()
    expect(screen.getByRole("button", { name: "Anterior" })).toBeDisabled()
    expect(screen.getByRole("button", { name: "Siguiente" })).toBeEnabled()
  })

  it("announces counter changes politely and calls the handlers", async () => {
    const onPrev = vi.fn()
    const onNext = vi.fn()
    render(
      <Pager index={1} total={3} canPrev canNext onPrev={onPrev} onNext={onNext} />,
    )
    expect(screen.getByText("2 / 3")).toHaveAttribute("aria-live", "polite")
    const user = userEvent.setup()
    await user.click(screen.getByRole("button", { name: "Anterior" }))
    await user.click(screen.getByRole("button", { name: "Siguiente" }))
    expect(onPrev).toHaveBeenCalledTimes(1)
    expect(onNext).toHaveBeenCalledTimes(1)
  })

  it("disables next at the end", () => {
    render(
      <Pager
        index={2}
        total={3}
        canPrev
        canNext={false}
        onPrev={() => {}}
        onNext={() => {}}
      />,
    )
    expect(screen.getByRole("button", { name: "Siguiente" })).toBeDisabled()
  })
})

describe("useCarouselProgress", () => {
  it("is empty without an api", () => {
    const { result } = renderHook(() => useCarouselProgress(undefined))
    expect(result.current).toMatchObject({ index: 0, total: 0, canPrev: false })
  })

  it("tracks snaps and follows select events", () => {
    const api = fakeApi(3)
    const { result } = renderHook(() =>
      useCarouselProgress(api as never),
    )
    expect(result.current).toMatchObject({
      index: 0,
      total: 3,
      canPrev: false,
      canNext: true,
    })
    act(() => api.scrollNext())
    expect(result.current).toMatchObject({ index: 1, canPrev: true, canNext: true })
    act(() => api.scrollNext())
    expect(result.current).toMatchObject({ index: 2, canNext: false })
  })
})
