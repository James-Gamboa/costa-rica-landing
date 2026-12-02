import type { ComponentProps } from "react"

import { cn } from "@/lib/utils"
import { ArrowIcon } from "./icons"

type ArrowLinkProps = Omit<ComponentProps<"a">, "href"> & { href?: string }

/** Label + arrow. Renders an anchor when `href` is set, otherwise a span (e.g. inside a card link). */
export function ArrowLink({
  href,
  className,
  children,
  ...props
}: ArrowLinkProps) {
  const content = (
    <>
      {children} <ArrowIcon />
    </>
  )
  if (href === undefined) {
    return <span className={cn("link-arrow", className)}>{content}</span>
  }
  return (
    <a className={cn("link-arrow", className)} href={href} {...props}>
      {content}
    </a>
  )
}
