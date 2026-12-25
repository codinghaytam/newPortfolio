import type { Tech } from "@/app/content"

/** A technology name, with its logo when there is one. */
export function TechTag({ tech }: { tech: Tech }) {
  const { icon: Icon, name } = tech
  return (
    <li className="inline-flex items-center gap-2 bg-secondary px-2.5 py-1.5 text-sm">
      {Icon && <Icon aria-hidden className="h-4 w-4 text-primary" />}
      {name}
    </li>
  )
}
