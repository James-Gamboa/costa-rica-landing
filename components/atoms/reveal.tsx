"use client"

import {
  useLayoutEffect,
  useRef,
  type CSSProperties,
  type ComponentPropsWithoutRef,
  type ElementType,
} from "react"

import { cn } from "@/lib/utils"

type RevealProps = ComponentPropsWithoutRef<"div"> & {
  /** Element to render. Defaults to a div. */
  as?: "div" | "a" | "article" | "footer" | "p"
  href?: string
  /** Stagger step: delay = delay x `--stagger`. */
  delay?: number
}

/**
 * Fades and lifts its content in once, the first time it enters the viewport.
 *
 * Content is visible by default (SSR, no JS, no IntersectionObserver). Only
 * after mount, and only when the observer exists, the element is marked
 * `data-reveal="pending"`; CSS hides it solely under no-preference motion.
 */
export function Reveal({
  as = "div",
  delay,
  className,
  style,
  ...props
}: RevealProps) {
  const ref = useRef<HTMLElement>(null)
  const Tag = as as ElementType

  useLayoutEffect(() => {
    const node = ref.current
    if (!node || typeof IntersectionObserver === "undefined") return

    node.dataset.reveal = "pending"
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        node.dataset.reveal = "shown"
        observer.unobserve(node)
      }
    })
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <Tag
      ref={ref}
      className={cn("reveal", className)}
      style={
        delay ? ({ "--reveal-delay": delay, ...style } as CSSProperties) : style
      }
      {...props}
    />
  )
}
