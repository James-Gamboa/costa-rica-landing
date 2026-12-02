import type { ComponentProps } from "react"

import { cn } from "@/lib/utils"

type IconButtonProps = Omit<ComponentProps<"button">, "aria-label"> & {
  /** Required: icon-only buttons need an accessible name. */
  "aria-label": string
  variant?: "outline" | "filled"
}

/** 50x50 square icon button. Outline inherits text color; filled uses inverse action colors. */
export function IconButton({
  variant = "outline",
  className,
  type = "button",
  ...props
}: IconButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        "inline-flex size-(--size-control) cursor-pointer items-center justify-center rounded-(--radius-sm) border-(length:--border-1) border-current bg-transparent text-inherit transition-[translate,filter] duration-(--dur-fast) ease-(--ease-standard) hover:brightness-[0.94] active:translate-y-(--border-1) disabled:cursor-not-allowed disabled:border-line-subtle disabled:bg-surface disabled:text-copy disabled:brightness-100 disabled:active:translate-y-0 [&_svg]:size-(--size-icon)",
        variant === "filled" &&
          "border-transparent bg-action-inverse text-action-inverse-fg disabled:border-line-subtle disabled:bg-surface disabled:text-copy",
        className,
      )}
      {...props}
    />
  )
}
