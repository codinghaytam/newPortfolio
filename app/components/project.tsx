import Image from "next/image"
import { ArrowUpRight } from "lucide-react"
import type { Project as ProjectData, Tech } from "@/app/content"
import Settle from "./settle"

export function TechList({ tech, className = "" }: { tech: Tech[]; className?: string }) {
  return (
    <ul className={`flex flex-wrap gap-x-5 gap-y-2.5 ${className}`}>
      {tech.map(({ name, icon: Icon }) => (
        <li key={name} className="flex items-center gap-2 text-[0.9375rem] font-medium">
          {Icon && <Icon aria-hidden className="h-[1.1em] w-[1.1em] shrink-0 text-blue" />}
          {name}
        </li>
      ))}
    </ul>
  )
}

function SourceLink({ project }: { project: ProjectData }) {
  if (!project.href) return null
  return (
    <a href={project.href} target="_blank" rel="noopener noreferrer" className="btn btn-ink">
      View source
      <span className="sr-only"> of {project.title} on GitHub (opens in a new tab)</span>
      <ArrowUpRight aria-hidden className="go-out h-4 w-4" />
    </a>
  )
}

/** "Name — longer name" becomes a title with a quieter second line */
function Title({ text, className = "" }: { text: string; className?: string }) {
  const [first, rest] = text.split(/\s+—\s+/)
  return (
    <h3 className={`heading ${className}`}>
      {first}
      {rest && <span className="mt-2 block text-[0.62em] font-medium leading-snug tracking-[-0.015em] text-soft">{rest}</span>}
    </h3>
  )
}

function Points({ points }: { points?: string[] }) {
  if (!points) return null
  return (
    <ul className="mt-5 list-disc space-y-2 pl-5 text-soft marker:text-blue">
      {points.map((p) => (
        <li key={p}>{p}</li>
      ))}
    </ul>
  )
}

/** One project: what it is called on the left, what it does on the right */
export function Project({ project }: { project: ProjectData }) {
  const { title, description, points, image, alt, contain, caption, tech, href } = project
  return (
    <article className="border-t-2 border-ink pt-8 lg:pt-10">
      <Settle className="grid gap-x-12 gap-y-6 lg:grid-cols-[1fr_1.35fr]">
        <div>
          {contain && image && (
            <span className="mb-6 grid h-[88px] w-[200px] place-items-center rounded-xl bg-white p-4 shadow-[0_1px_3px_rgb(18_28_58/0.15)]">
              <Image src={image} width={762} height={327} alt={alt ?? ""} className="h-full w-full object-contain" />
            </span>
          )}
          <Title text={title} className="max-w-[18ch]" />
        </div>
        <div>
          <div className="max-w-[60ch]">
            <p className="lead">{description}</p>
            <Points points={points} />
          </div>
          {!contain && image && (
            <div className="mt-7 rounded-2xl border bg-paper p-4 sm:p-8">
              <Image
                src={image}
                width={1348}
                height={633}
                sizes="(min-width: 1024px) 640px, 85vw"
                alt={alt ?? title}
                className="h-auto w-full rounded-lg"
              />
            </div>
          )}
          {caption && <p className="caption mt-4 text-soft">{caption}</p>}
          <TechList tech={tech} className="mt-6" />
          {href && (
            <div className="mt-7">
              <SourceLink project={project} />
            </div>
          )}
        </div>
      </Settle>
    </article>
  )
}
