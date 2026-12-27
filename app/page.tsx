import Image from "next/image"
import { ArrowDown, ArrowUpRight } from "lucide-react"
import ContactForm from "./components/contact-form"
import Experience from "./components/experience"
import ProfileData from "./components/profile-data"
import { Project, TechList } from "./components/project"
import Settle from "./components/settle"
import SiteHeader from "./components/site-header"
import Untangle from "./components/untangle"
import {
  ACTIVITIES,
  CERTIFICATIONS,
  EDUCATION,
  LANGUAGES,
  PROFILE,
  PROJECTS,
  RESEARCH,
  SKILLS,
} from "./content"

const CONTACTS = [
  { label: "Email", value: PROFILE.email, href: `mailto:${PROFILE.email}` },
  { label: "LinkedIn", value: PROFILE.name, href: PROFILE.linkedin },
  { label: "GitHub", value: PROFILE.githubLabel, href: PROFILE.github },
]

function SectionTitle({ title, intro }: { title: string; intro?: string }) {
  return (
    <Settle className="grid gap-x-12 gap-y-5 lg:grid-cols-[1.15fr_1fr] lg:items-end">
      <h2 className="title">{title}</h2>
      {intro && <p className="lead max-w-[52ch] text-soft">{intro}</p>}
    </Settle>
  )
}

export default function Home() {
  return (
    <div id="top">
      <SiteHeader />
      <main id="main">
        {/* Hero */}
        <section className="wrap grid items-center gap-x-16 gap-y-14 pb-20 pt-10 xs:pt-14 lg:min-h-[min(860px,calc(100svh-72px))] lg:grid-cols-[1.15fr_1fr] lg:pb-24 lg:pt-12">
          <div>
            <p className="subheading mb-6">
              {PROFILE.name}
              <span className="block text-blue">
                {PROFILE.role}
              </span>
            </p>
            <h1 className="display max-w-[9.6em]">Turning complex data into intelligent systems.</h1>
            <p className="lead mt-6 max-w-[33em]">
              I work on knowledge graphs, data pipelines, machine learning and health-data interoperability.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#projects" className="btn btn-ink">
                View my projects
                <ArrowDown aria-hidden className="go-down h-4 w-4" />
              </a>
              <a href="#contact" className="btn btn-paper">
                Get in touch
              </a>
            </div>
          </div>
          <div className="mx-auto w-full max-w-[620px] lg:mr-0">
            <Untangle />
            <ProfileData />
          </div>
        </section>

        {/* About */}
        <section id="about" className="relative bg-paper py-20 md:py-32">
          <div className="wrap grid items-center gap-12 lg:grid-cols-[minmax(0,4fr)_minmax(0,6fr)] lg:gap-20">
            <Settle>
              <Image
                src={PROFILE.photo}
                width={900}
                height={1200}
                sizes="(min-width: 1024px) 480px, 90vw"
                alt={`Portrait of ${PROFILE.name}`}
                className="mx-auto h-auto w-full max-w-[460px] rounded-2xl border lg:mx-0"
              />
            </Settle>
            <Settle delay={80}>
              <h2 className="title !text-[clamp(1.9rem,1.2rem+2.3vw,3.25rem)] !leading-[1.06]">
                What ties my work together is giving structure and meaning to complex, heterogeneous data.
              </h2>
              <div className="mt-8 max-w-[60ch] space-y-5">
                <p className="lead">
                  I’m {PROFILE.name}, a research and development engineer. I hold a State Engineering Degree in Computer
                  Engineering from ENSA Marrakech.
                </p>
                <p className="text-soft">
                  My background spans knowledge graphs, data pipelines, machine learning and health-data interoperability
                  (HL7/FHIR).
                </p>
              </div>
              <p className="mt-8 flex flex-wrap gap-x-8 gap-y-3 font-semibold">
                <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" className="strand inline-flex items-center gap-1.5">
                  GitHub <ArrowUpRight aria-hidden className="h-4 w-4" />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
                <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" className="strand inline-flex items-center gap-1.5">
                  LinkedIn <ArrowUpRight aria-hidden className="h-4 w-4" />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </p>
            </Settle>
          </div>
        </section>

        {/* Research & development */}
        <section id="research" className="bg-navy py-20 text-white md:py-32">
          <div className="wrap">
            <Settle>
              <h2 className="title max-w-[14ch]">Research &amp; development</h2>
            </Settle>
            <ul className="mt-14 grid gap-x-16 gap-y-12 md:mt-20 md:grid-cols-2 md:gap-y-16">
              {RESEARCH.map((r, i) => (
                <li key={r.title}>
                  <Settle delay={(i % 2) * 80} className="border-t-2 border-gold pt-6">
                    <h3 className="heading max-w-[20ch]">{r.title}</h3>
                    <p className="lead mt-4 max-w-[44ch]">{r.text}</p>
                    <p className="mt-4 font-semibold text-[#b9cdf2]">{r.where}</p>
                  </Settle>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="py-20 md:py-32">
          <div className="wrap">
            <SectionTitle title="Projects" intro="A selection of academic and personal projects in AI, data and software engineering." />
            <div className="mt-14 space-y-16 md:mt-20 md:space-y-24">
              {PROJECTS.map((p) => (
                <Project key={p.title} project={p} />
              ))}
            </div>
          </div>
        </section>

        {/* Experience */}
        <section id="experience" className="bg-paper pb-8 pt-20 md:pb-12 md:pt-32">
          <div className="wrap">
            <SectionTitle
              title="Experience"
              intro="From research labs to industry: knowledge graphs, machine learning, data pipelines and software for healthcare, finance and aviation."
            />
            <div className="mt-14 md:mt-20">
              <Experience />
            </div>
          </div>
        </section>

        {/* Skills */}
        <section id="skills" className="py-20 md:py-32">
          <div className="wrap">
            <SectionTitle
              title="Skills"
              intro="Knowledge graphs, data pipelines, AI and health-data standards, backed by deployment and software engineering practice."
            />
            <Settle className="mt-12 md:mt-16">
              <ul className="border-t-2 border-ink">
                {SKILLS.map((group) => (
                  <li key={group.title} className="grid gap-x-12 gap-y-3 border-b py-5 md:grid-cols-[1fr_2.4fr] md:items-baseline">
                    <h3 className="subheading">{group.title}</h3>
                    <TechList tech={group.items} />
                  </li>
                ))}
              </ul>
            </Settle>
          </div>
        </section>

        {/* Education */}
        <section id="education" className="bg-paper py-20 md:py-32">
          <div className="wrap">
            <SectionTitle title="Education" />
            <Settle className="mt-12 grid gap-x-12 gap-y-6 md:mt-16 lg:grid-cols-[1.15fr_1fr]">
              <h3 className="heading max-w-[18ch]">{EDUCATION.degree}</h3>
              <div className="lead">
                <p>{EDUCATION.school}</p>
                <p className="mt-2 text-soft">
                  {EDUCATION.period}. {EDUCATION.note}.
                </p>
              </div>
            </Settle>
            <Settle className="mt-16 grid gap-x-12 gap-y-12 md:mt-24 md:grid-cols-3">
              <div>
                <h3 className="subheading border-b-2 border-ink pb-3">Certifications</h3>
                <ul>
                  {CERTIFICATIONS.map((c) => (
                    <li key={c.name} className="border-b py-4">
                      <p className="font-medium">{c.name}</p>
                      <p className="text-soft">{c.issuer}</p>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="subheading border-b-2 border-ink pb-3">Activities</h3>
                <ul>
                  {ACTIVITIES.map((a) => (
                    <li key={a} className="border-b py-4">
                      {a}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="subheading border-b-2 border-ink pb-3">Languages</h3>
                <ul>
                  {LANGUAGES.map((l) => (
                    <li key={l.name} className="flex justify-between gap-4 border-b py-4">
                      <span className="font-medium">{l.name}</span>
                      <span className="text-soft">{l.level}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Settle>
          </div>
        </section>

        {/* Contact */}
        <section
          id="contact"
          className="bg-navy text-white"
        >
          <div className="wrap grid gap-x-16 gap-y-12 py-20 md:py-32 lg:grid-cols-[1fr_1.1fr]">
            <div className="on-dark flex flex-col justify-between gap-12">
              <div>
                <h2 className="title">Get in touch</h2>
                <p className="lead mt-5 max-w-[36ch]">
                  I’m always open to new opportunities and collaborations. Feel free to reach out!
                </p>
              </div>
              <dl className="space-y-6">
                {CONTACTS.map(({ label, value, href }) => (
                  <div key={label}>
                    <dt className="font-semibold text-white">{label}</dt>
                    <dd className="lead mt-0.5">
                      <a
                        href={href}
                        {...(href.startsWith("mailto:") ? {} : { target: "_blank", rel: "noopener noreferrer" })}
                        className="strand break-words font-medium"
                      >
                        {value}
                      </a>
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="sheet p-5 text-ink sm:p-9">
              <ContactForm />
            </div>
          </div>
          <footer className="wrap on-dark flex flex-wrap justify-between gap-x-8 gap-y-2 pb-8 text-[0.9375rem]">
            <p>{PROFILE.name}</p>
            <a href="#top" className="strand font-medium">
              Back to top
            </a>
          </footer>
        </section>
      </main>
    </div>
  )
}
