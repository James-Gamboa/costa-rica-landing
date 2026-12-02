import { ArrowLink } from "@/components/atoms/arrow-link"
import type { Category } from "@/content/landing"

/** Text + arrow card used on the dark experiences section. */
export function CategoryCard({ category }: { category: Category }) {
  return (
    <a className="card-cat" href={category.href}>
      <ArrowLink className="c-on-brand t-h3">{category.title}</ArrowLink>
      <span className="t-body">{category.description}</span>
    </a>
  )
}
