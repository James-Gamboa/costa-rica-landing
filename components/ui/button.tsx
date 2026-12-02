import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"
import { Slot } from "radix-ui"

const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center rounded-lg border border-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all select-none active:not-aria-[haspopup]:translate-y-px disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/80",
        outline:
          "border-border bg-background hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:border-input dark:bg-input/30 dark:hover:bg-input/50",
        ghost:
          "hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:hover:bg-muted/50",
        destructive:
          "bg-destructive/10 text-destructive hover:bg-destructive/20 focus-visible:border-destructive/40 focus-visible:ring-destructive/20 dark:bg-destructive/20 dark:hover:bg-destructive/30 dark:focus-visible:ring-destructive/40",
        link: "text-primary underline-offset-4 hover:underline",
        /* Brand variants: icon box + label anatomy (DESIGN.md §5). Use with size="brand". */
        primary:
          "bg-action-primary text-action-primary-fg [&>[data-slot=button-icon]]:bg-action-primary-icon",
        // Overrides the stock shadcn "secondary" with the design's secondary button.
        secondary:
          "bg-action-secondary text-action-secondary-fg [&>[data-slot=button-icon]]:bg-action-secondary-icon",
        inverse:
          "bg-action-inverse text-action-inverse-fg [&>[data-slot=button-icon]]:bg-accent-mint",
      },
      size: {
        default:
          "h-8 gap-1.5 px-2.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2",
        xs: "h-6 gap-1 rounded-[min(var(--radius-md),10px)] px-2 text-xs in-data-[slot=button-group]:rounded-lg has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3",
        sm: "h-7 gap-1 rounded-[min(var(--radius-md),12px)] px-2.5 text-[0.8rem] in-data-[slot=button-group]:rounded-lg has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3.5",
        lg: "h-9 gap-1.5 px-2.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2",
        icon: "size-8",
        "icon-xs":
          "size-6 rounded-[min(var(--radius-md),10px)] in-data-[slot=button-group]:rounded-lg [&_svg:not([class*='size-'])]:size-3",
        "icon-sm":
          "size-7 rounded-[min(var(--radius-md),12px)] in-data-[slot=button-group]:rounded-lg",
        "icon-lg": "size-9",
        brand:
          // max-w-full + shrink + wrapping: long labels must never push past narrow containers.
          "min-h-(--btn-height) max-w-full shrink whitespace-normal text-left gap-(--btn-gap) overflow-hidden rounded-(--btn-radius) border-0 pr-(--btn-pad-x) pl-0 text-[length:var(--fs-btn)] leading-(--lh-btn) font-semibold tracking-(--ls-btn) no-underline transition-[filter,translate] duration-(--dur-fast) ease-(--ease-standard) hover:brightness-[0.94] active:translate-y-(--border-1) disabled:pointer-events-none disabled:bg-surface disabled:text-copy disabled:opacity-100 disabled:brightness-100 disabled:[outline:var(--border-1)_solid_var(--border-subtle)] disabled:[outline-offset:calc(var(--border-1)*-1)] disabled:*:data-[slot=button-icon]:bg-transparent! [&>[data-slot=button-icon]]:flex [&>[data-slot=button-icon]]:w-(--btn-icon-box) [&>[data-slot=button-icon]]:min-h-(--btn-icon-box) [&>[data-slot=button-icon]]:self-stretch [&>[data-slot=button-icon]]:flex-none [&>[data-slot=button-icon]]:items-center [&>[data-slot=button-icon]]:justify-center [&_svg:not([class*='size-'])]:size-(--size-icon)",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant = "default",
  size = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot.Root : "button"

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
