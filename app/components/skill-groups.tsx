import type { SkillGroup } from "@/app/content"
import { TechTag } from "./tech-tag"

/** Skills grouped by area: category on the left, technologies on the right. */
export default function SkillGroups({ groups }: { groups: SkillGroup[] }) {
  return (
    <div className="border-b border-border">
      {groups.map((group) => (
        <div key={group.title} className="grid gap-3 border-t border-border py-5 md:grid-cols-[260px_1fr] md:gap-10">
          <h3 className="text-lg font-semibold">{group.title}</h3>
          <ul className="flex flex-wrap gap-2">
            {group.items.map((t) => (
              <TechTag key={t.name} tech={t} />
            ))}
          </ul>
        </div>
      ))}
    </div>
  )
}
