"use client"
import { Button } from "@/components/ui/button"
import { ArrowUpRight, Github, Linkedin, Mail, Menu, X } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import React from "react"
import ContactForm from "./components/contact-form"
import { PixelBlocks, PixelMark, SectionHeading } from "./components/pixel"
import SkillGroups from "./components/skill-groups"
import { TechTag } from "./components/tech-tag"
import {
  ACTIVITIES,
  AI_PROJECTS,
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCE,
  LANGUAGES,
  PROFILE,
  SKILLS,
  SOFTWARE_PROJECTS,
  type Job,
  type Project,
} from "./content"

const NAV = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#education", label: "Education" },
  { href: "#contact", label: "Contact" },
]

const CHANNELS = [
  { icon: Mail, label: "Email", value: PROFILE.email, href: `mailto:${PROFILE.email}` },
  { icon: Linkedin, label: "LinkedIn", value: PROFILE.name, href: PROFILE.linkedin },
  { icon: Github, label: "GitHub", value: PROFILE.githubLabel, href: PROFILE.github },
]

const SECTION = "container py-16 md:py-24"

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className={`flex flex-col bg-card ${project.image ? "" : "md:col-span-2"}`}>
      {project.image && (
        <div className="relative aspect-[2/1] overflow-hidden border-b border-border">
          <Image
            src={project.image}
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            alt={project.alt ?? project.title}
            className={project.contain ? "object-contain p-12 md:p-20" : "object-cover object-top"}
          />
        </div>
      )}
      <div className="flex flex-1 flex-col gap-4 p-6 md:p-8">
        <h4 className="text-balance text-2xl font-semibold leading-tight">{project.title}</h4>
        <p className="max-w-prose text-muted-foreground">{project.description}</p>
        {project.points && (
          <ul className="list-[square] space-y-1 pl-5 text-muted-foreground marker:text-primary">
            {project.points.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        )}
        <ul className="flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <TechTag key={t.name} tech={t} />
          ))}
        </ul>
        {project.href && (
          <Link
            href={project.href}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-auto inline-flex items-center gap-1.5 self-start pt-2 font-semibold text-primary underline-offset-4 hover:underline"
          >
            View on GitHub
            <span className="sr-only">: {project.title}</span>
            <ArrowUpRight aria-hidden className="h-4 w-4" />
          </Link>
        )}
      </div>
    </article>
  )
}

function JobRow({ job }: { job: Job }) {
  return (
    <li className="grid gap-3 border-t border-border py-8 md:grid-cols-[260px_1fr] md:gap-10">
      <div>
        <p className={job.current ? "font-semibold text-primary" : "font-medium"}>{job.period}</p>
        {job.place && <p className="text-muted-foreground">{job.place}</p>}
      </div>
      <div className="space-y-4">
        <div>
          <h3 className="text-2xl font-semibold leading-tight">{job.role}</h3>
          <p className="mt-1 text-lg text-primary">{job.org}</p>
        </div>
        <ul className="max-w-prose space-y-2 text-muted-foreground">
          {job.points.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
        <ul className="flex flex-wrap gap-2">
          {job.tech.map((t) => (
            <TechTag key={t.name} tech={t} />
          ))}
        </ul>
      </div>
    </li>
  )
}

export default function Home() {
  const [menuOpen, setMenuOpen] = React.useState(false)

  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-50 border-b border-border bg-background">
        <div className="container flex h-16 items-center justify-between">
          <Link href="#" className="flex items-center gap-3 font-semibold">
            <PixelMark />
            {PROFILE.shortName}
          </Link>
          <nav className="hidden gap-7 lg:flex">
            {NAV.map(({ href, label }) => (
              <Link key={href} href={href} className="text-muted-foreground transition-colors hover:text-primary">
                {label}
              </Link>
            ))}
          </nav>
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            className="-mr-2 p-2 lg:hidden"
          >
            {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            <span className="sr-only">{menuOpen ? "Close menu" : "Open menu"}</span>
          </button>
        </div>
        <nav id="mobile-nav" hidden={!menuOpen} className="border-t border-border lg:hidden">
          <ul className="container py-2">
            {NAV.map(({ href, label }) => (
              <li key={href}>
                <Link href={href} onClick={() => setMenuOpen(false)} className="block py-3 text-lg">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <main className="flex-1">
        <section className="border-b border-border">
          <div className="container grid gap-12 pt-14 lg:grid-cols-[1fr_auto] lg:gap-8 lg:pt-16">
            <div className="space-y-7 self-center lg:pb-16">
              <h1 className="text-balance font-pixel text-5xl font-medium leading-[0.95] sm:text-7xl xl:text-8xl">
                R&amp;D engineer in AI and systems
              </h1>
              <p className="max-w-xl text-lg text-muted-foreground md:text-xl">
                {PROFILE.role} at <span className="font-semibold text-foreground">{PROFILE.company}</span>. Computer
                engineer working on knowledge graphs, data pipelines, machine learning and health-data interoperability.
              </p>
              <div className="flex flex-wrap gap-3">
                <Button asChild size="lg" className="border-primary text-base">
                  <Link href="#projects">View my projects</Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="border-foreground/30 bg-transparent text-base">
                  <Link href="#contact">Get in touch</Link>
                </Button>
              </div>
            </div>
            <div className="flex items-end justify-end">
              <PixelBlocks className="w-24 shrink-0 sm:w-36 xl:w-48" />
              <Image
                src={PROFILE.photo}
                width={900}
                height={1200}
                sizes="(min-width: 1024px) 420px, 75vw"
                priority
                alt={`Portrait of ${PROFILE.name}`}
                className="h-auto w-full min-w-0 max-w-[420px]"
              />
            </div>
          </div>
        </section>

        <section id="about" className={`${SECTION} grid gap-10 lg:grid-cols-[1fr_1.6fr]`}>
          <SectionHeading title="Who I am" />
          <div className="max-w-prose space-y-5 text-lg md:text-xl/relaxed">
            <p>
              I’m {PROFILE.name}, a Knowledge Graph Engineer in R&amp;D at {PROFILE.company}, where I work on knowledge
              graphs and Semantic Web technologies. I hold a State Engineering Degree in Computer Engineering from ENSA
              Marrakech (2026).
            </p>
            <p>
              My background spans data pipelines, machine learning and health-data interoperability (HL7/FHIR). What
              ties it together is giving structure and meaning to complex, heterogeneous data.
            </p>
          </div>
        </section>

        <section id="experience" className={`${SECTION} pt-0 md:pt-0`}>
          <SectionHeading title="Where I’ve worked" />
          <ol className="mt-10 border-b border-border">
            {EXPERIENCE.map((job) => (
              <JobRow key={`${job.org}-${job.period}`} job={job} />
            ))}
          </ol>
        </section>

        <section id="skills" className={SECTION}>
          <SectionHeading title="Technical expertise" />
          <div className="mt-10">
            <SkillGroups groups={SKILLS} />
          </div>
        </section>

        <section id="projects" className="bg-secondary">
          <div className={SECTION}>
            <SectionHeading
              title="Featured work"
              intro="A selection of academic and personal projects in AI, data and software engineering."
            />
            {[
              { title: "AI and data", projects: AI_PROJECTS },
              { title: "Software engineering", projects: SOFTWARE_PROJECTS },
            ].map((group) => (
              <div key={group.title} className="mt-12">
                <h3 className="mb-5 text-xl font-semibold text-primary">{group.title}</h3>
                <div className="grid gap-6 md:grid-flow-dense md:grid-cols-2">
                  {group.projects.map((p) => (
                    <ProjectCard key={p.title} project={p} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="education" className={SECTION}>
          <SectionHeading title="Academic background" />
          <div className="mt-10 border-t border-border py-8">
            <h3 className="text-2xl font-semibold leading-tight">{EDUCATION.degree}</h3>
            <p className="mt-1 text-lg text-primary">{EDUCATION.school}</p>
            <p className="mt-2 text-muted-foreground">
              {EDUCATION.period}. {EDUCATION.note}.
            </p>
          </div>
          <div className="grid gap-10 border-t border-border pt-8 md:grid-cols-3">
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Certifications</h3>
              <ul className="space-y-3">
                {CERTIFICATIONS.map((c) => (
                  <li key={c.name}>
                    {c.name}
                    <span className="block text-muted-foreground">{c.issuer}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Activities</h3>
              <ul className="space-y-3">
                {ACTIVITIES.map((a) => (
                  <li key={a}>{a}</li>
                ))}
              </ul>
            </div>
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Languages</h3>
              <ul className="space-y-3">
                {LANGUAGES.map((l) => (
                  <li key={l.name} className="flex justify-between gap-4">
                    {l.name}
                    <span className="text-muted-foreground">{l.level}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section id="contact" className="bg-foreground text-background">
          <div className={`${SECTION} grid gap-12 lg:grid-cols-2`}>
            <div className="space-y-10">
              <div className="space-y-4">
                <h2 className="font-pixel text-4xl font-medium leading-none md:text-6xl">Get in touch</h2>
                <p className="max-w-md text-lg text-background/80">
                  I’m always open to new opportunities and collaborations. Feel free to reach out!
                </p>
              </div>
              <ul className="space-y-5">
                {CHANNELS.map(({ icon: Icon, label, value, href }) => (
                  <li key={label}>
                    <Link
                      href={href}
                      target={href.startsWith("mailto:") ? undefined : "_blank"}
                      rel="noopener noreferrer"
                      className="inline-flex max-w-full items-center gap-4 underline-offset-4 hover:underline focus-visible:outline-brand-soft"
                    >
                      <Icon aria-hidden className="h-5 w-5 shrink-0 text-brand-soft" />
                      <span className="sr-only">{label}: </span>
                      <span className="min-w-0 break-words">{value}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-card p-6 text-foreground md:p-8">
              <ContactForm />
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-foreground text-sm text-background/70">
        <p className="container py-6">
          &copy; {new Date().getFullYear()} {PROFILE.name}
        </p>
      </footer>
    </div>
  )
}
