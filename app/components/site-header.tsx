"use client"

import { useEffect, useState } from "react"
import * as Dialog from "@radix-ui/react-dialog"
import { Menu, X } from "lucide-react"
import { PROFILE } from "@/app/content"

/** Same mark as app/icon.svg. On navy it gets a thin outline so its shape still shows. */
function Logo({ outlined = false }: { outlined?: boolean }) {
  return (
    <svg aria-hidden viewBox="0 0 32 32" className="h-9 w-9 shrink-0">
      <rect x="0.5" y="0.5" width="31" height="31" rx="7" fill="#0f1a3c" stroke={outlined ? "#5d6fa3" : "#0f1a3c"} />
      <g strokeLinecap="round" strokeWidth="4.4">
        <path d="M10.5 8v16M21.5 8v16" stroke="#fff" />
        <path d="M10.5 16h11" stroke="#f2a81d" />
      </g>
    </svg>
  )
}

const NAV = [
  { id: "about", label: "About" },
  { id: "research", label: "R&D" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" },
]

export default function SiteHeader() {
  const [open, setOpen] = useState(false)
  const [current, setCurrent] = useState("")
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const check = () => {
      setScrolled(scrollY > 12)
      const line = innerHeight * 0.35
      let id = ""
      for (const s of document.querySelectorAll<HTMLElement>("main section[id]")) {
        if (s.getBoundingClientRect().top <= line) id = s.id
      }
      setCurrent(id)
    }
    check()
    addEventListener("scroll", check, { passive: true })
    return () => removeEventListener("scroll", check)
  }, [])

  return (
    <header
      className={`sticky top-0 z-50 bg-ground transition-shadow duration-300 ${scrolled ? "shadow-[0_1px_0_var(--line)]" : ""}`}
    >
      <a
        href="#main"
        className="btn btn-ink absolute left-4 top-3 z-10 -translate-y-24 focus:translate-y-0"
      >
        Skip to content
      </a>
      <div className="wrap flex h-[72px] items-center justify-between gap-6">
        <a href="#top" className="inline-flex min-h-[44px] items-center gap-3 text-[1.0625rem] font-semibold tracking-[-0.015em] [font-stretch:108%]">
          <Logo />
          {PROFILE.shortName}
        </a>
        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {NAV.map(({ id, label }) => (
            <a
              key={id}
              href={`#${id}`}
              aria-current={current === id ? "location" : undefined}
              className="group relative px-3.5 py-3 text-base font-medium text-soft transition-colors hover:text-ink aria-[current]:text-ink"
            >
              {label}
              <span
                aria-hidden
                className={`absolute inset-x-3.5 bottom-2 h-[2px] origin-left rounded-full bg-gold transition-transform duration-500 [transition-timing-function:var(--ease)] ${current === id ? "scale-x-100" : "scale-x-0"}`}
              />
            </a>
          ))}
          <a href="#contact" className="btn btn-ink ml-4 !min-h-[44px] !py-2">
            Contact
          </a>
        </nav>

        <Dialog.Root open={open} onOpenChange={setOpen}>
          <Dialog.Trigger className="-mr-2 inline-flex h-12 items-center gap-2 px-2 font-semibold lg:hidden">
            Menu
            <Menu aria-hidden className="h-5 w-5" />
          </Dialog.Trigger>
          <Dialog.Portal>
            <Dialog.Content
              aria-describedby={undefined}
              className="on-dark fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-navy text-white data-[state=open]:animate-in data-[state=open]:fade-in-0 lg:hidden"
              onCloseAutoFocus={(e) => e.preventDefault()}
            >
              <div className="wrap flex h-[72px] shrink-0 items-center justify-between">
                <Dialog.Title className="flex items-center gap-3 text-[1.0625rem] font-semibold">
                  <Logo outlined />
                  {PROFILE.shortName}
                </Dialog.Title>
                <Dialog.Close className="-mr-2 inline-flex h-12 items-center gap-2 px-2 font-semibold">
                  Close
                  <X aria-hidden className="h-5 w-5" />
                </Dialog.Close>
              </div>
              <nav aria-label="Main" className="wrap flex flex-1 flex-col justify-center gap-1 py-6">
                {[...NAV, { id: "contact", label: "Contact" }].map(({ id, label }) => (
                  <a key={id} href={`#${id}`} onClick={() => setOpen(false)} className="title py-2.5">
                    {label}
                  </a>
                ))}
              </nav>
            </Dialog.Content>
          </Dialog.Portal>
        </Dialog.Root>
      </div>
    </header>
  )
}
