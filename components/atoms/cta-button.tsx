import type { ComponentProps, ReactNode } from "react"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

type CtaButtonProps = {
  variant: "primary" | "secondary" | "inverse"
  icon: ReactNode
  /** Renders a real link when set, a <button> otherwise. */
  href?: string
  className?: string
  children: ReactNode
} & Omit<ComponentProps<"button">, "className" | "children">

/** Brand button: 50x50 icon box on the left, then the label. */
export function CtaButton({
  variant,
  icon,
  href,
  className,
  children,
  ...props
}: CtaButtonProps) {
  const body = (
    <>
      <span data-slot="button-icon">{icon}</span>
      {children}
    </>
  )
  if (href !== undefined) {
    return (
      <Button
        asChild
        variant={variant}
        size="brand"
        className={cn("self-start", className)}
      >
        <a href={href}>{body}</a>
      </Button>
    )
  }
  return (
    <Button
      variant={variant}
      size="brand"
      className={cn("self-start", className)}
      {...props}
    >
      {body}
    </Button>
  )
}
