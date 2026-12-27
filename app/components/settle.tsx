"use client"

import { useEffect, useRef, type ReactNode } from "react"

/** Eases its content into place the first time it scrolls into view. Visible by default. */
export default function Settle({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return
    if (el.getBoundingClientRect().top < innerHeight) return
    el.classList.add("settle")
    const seen = new IntersectionObserver(
      ([entry]) => {
        // Also reveal anything already scrolled past, e.g. after jumping to an anchor
        if (!entry.isIntersecting && entry.boundingClientRect.top > 0) return
        el.style.transitionDelay = `${delay}ms`
        el.classList.add("settled")
        el.classList.remove("settle")
        seen.disconnect()
      },
      { rootMargin: "0px 0px -8% 0px" },
    )
    seen.observe(el)
    return () => {
      seen.disconnect()
      el.classList.remove("settle")
    }
  }, [delay])
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  )
}
