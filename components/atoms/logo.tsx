import { cn } from "@/lib/utils"

/** Placeholder wordmark. The official brand logo is TBD; do not recreate it. */
export function Logo({
  className,
  href = "#",
}: {
  className?: string
  href?: string
}) {
  return (
    <a className={cn("logo", className)} href={href}>
      <span className="logo__script">pura vida</span>
      <span className="logo__word">COSTA RICA</span>
    </a>
  )
}
