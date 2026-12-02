import { ArrowIcon, ArrowLeftIcon } from "@/components/atoms/icons"
import { IconButton } from "@/components/atoms/icon-button"

type PagerProps = {
  /** Zero-based current page. */
  index: number
  total: number
  canPrev: boolean
  canNext: boolean
  onPrev: () => void
  onNext: () => void
}

/** "n / total" caption (polite live region) plus previous (outline) and next (filled) buttons. */
export function Pager({ index, total, canPrev, canNext, onPrev, onNext }: PagerProps) {
  return (
    <div className="pager">
      <span aria-live="polite" aria-atomic="true">
        {index + 1} / {Math.max(total, 1)}
      </span>
      <IconButton aria-label="Anterior" disabled={!canPrev} onClick={onPrev}>
        <ArrowLeftIcon />
      </IconButton>
      <IconButton
        aria-label="Siguiente"
        variant="filled"
        disabled={!canNext}
        onClick={onNext}
      >
        <ArrowIcon />
      </IconButton>
    </div>
  )
}
