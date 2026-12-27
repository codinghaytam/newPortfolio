"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { LANGUAGES, PROFILE, SKILLS } from "@/app/content"

const ROWS = [
  { label: "Name", values: [PROFILE.name] },
  { label: "Role", values: [PROFILE.role] },
  { label: "Fields", values: PROFILE.fields },
  { label: "Studied at", values: ["ENSA Marrakech"] },
  { label: "Works with", values: SKILLS[0].items.map((s) => s.name) },
  { label: "Speaks", values: LANGUAGES.map((l) => l.name) },
]
const COLORS = ["#ffffff", "#f2a81d", "#7fa9e0", "#b9cdf2", "#f2a81d", "#7fa9e0"]
const POINTS = 9
const LENGTH = 2600 // ms from tangle to record
const LAG = 0.07 // each thread starts a little after the one above

// Fixed pseudo-random numbers, so the tangle always looks the same
const noise = (n: number) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453
  return x - Math.floor(x)
}
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2)
const mix = (a: number, b: number, t: number) => a + (b - a) * t

/** Smooth curve through the points */
function curve(p: [number, number][]) {
  let d = `M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`
  for (let i = 0; i < p.length - 1; i++) {
    const a = p[i - 1] ?? p[i]
    const b = p[i]
    const c = p[i + 1]
    const e = p[i + 2] ?? c
    d += `C${(b[0] + (c[0] - a[0]) / 5).toFixed(1)} ${(b[1] + (c[1] - a[1]) / 5).toFixed(1)} ${(c[0] - (e[0] - b[0]) / 5).toFixed(1)} ${(c[1] - (e[1] - b[1]) / 5).toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)}`
  }
  return d
}

/** Scattered facts on tangled threads that straighten into a record. The threads become its lines. */
export default function Untangle() {
  const box = useRef<HTMLDivElement>(null)
  const at = useRef(1) // 0 is the tangle, 1 the record
  const frame = useRef(0)
  const timer = useRef(0)
  const [structured, setStructured] = useState(true)

  const draw = useCallback(() => {
    const el = box.current
    if (!el) return
    const W = el.clientWidth
    const H = el.clientHeight
    const rows = el.querySelectorAll<HTMLElement>("[data-row]")
    const chips = el.querySelectorAll<HTMLElement>("[data-chip]")
    const local = (row: number) => ease(Math.min(1, Math.max(0, (at.current * (1 + LAG * (ROWS.length - 1)) - row * LAG))))

    // Two loose columns, filled in a shuffled order so related facts start far apart
    const lines = Math.ceil(chips.length / 2)
    chips.forEach((chip, i) => {
      const t = local(Number(chip.dataset.chip))
      const slot = (i * 5 + 3) % chips.length
      const w = chip.offsetWidth
      const h = chip.offsetHeight
      const cx = W * (slot % 2 ? 0.72 : 0.27) + (noise(i) - 0.5) * W * 0.16
      const x = Math.min(W - w - 18, Math.max(18, cx - w / 2)) - chip.offsetLeft
      const y = H * ((Math.floor(slot / 2) + 0.5 + (slot % 2 ? 0.24 : -0.2)) / lines) - h / 2 - chip.offsetTop
      const turn = (noise(i + 40) - 0.5) * 26
      chip.style.transform = `translate(${(x * (1 - t)).toFixed(1)}px, ${(y * (1 - t)).toFixed(1)}px) rotate(${(turn * (1 - t)).toFixed(2)}deg)`
    })
    rows.forEach((row, r) => {
      const t = local(r)
      const left = row.offsetLeft
      const bottom = row.offsetTop + row.offsetHeight
      const points = Array.from({ length: POINTS }, (_, k): [number, number] => {
        const n = r * 31 + k * 7
        const end = k === 0 ? -0.06 : k === POINTS - 1 ? 1.06 : 0.04 + noise(n + 3) * 0.92
        return [
          mix(end * W, left + (row.offsetWidth * k) / (POINTS - 1), t),
          mix((0.04 + noise(n + 90) * 0.92) * H, bottom, t),
        ]
      })
      el.querySelector(`[data-thread="${r}"]`)?.setAttribute("d", curve(points))
      const label = row.querySelector<HTMLElement>("[data-label]")
      if (label) label.style.opacity = String(Math.max(0, t * 3 - 2))
    })
  }, [])

  const run = useCallback(
    (to: 0 | 1) => {
      cancelAnimationFrame(frame.current)
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
        at.current = to
        draw()
        return
      }
      let last = 0
      const step = (now: number) => {
        const dt = last ? Math.min(50, now - last) : 0
        last = now
        const d = dt / (to ? LENGTH : LENGTH * 0.6)
        at.current = to ? Math.min(1, at.current + d) : Math.max(0, at.current - d)
        draw()
        if (at.current !== to) frame.current = requestAnimationFrame(step)
      }
      frame.current = requestAnimationFrame(step)
    },
    [draw],
  )

  useEffect(() => {
    const el = box.current
    if (!el) return
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches
    if (!still) {
      at.current = 0
      setStructured(false)
      timer.current = window.setTimeout(() => {
        setStructured(true)
        run(1)
      }, 1500)
    }
    draw()
    const size = new ResizeObserver(draw)
    size.observe(el)
    return () => {
      window.clearTimeout(timer.current)
      cancelAnimationFrame(frame.current)
      size.disconnect()
    }
  }, [draw, run])

  const choose = (on: boolean) => {
    window.clearTimeout(timer.current)
    setStructured(on)
    run(on ? 1 : 0)
  }

  return (
    <div className="appear on-dark overflow-hidden rounded-[22px] bg-navy text-white shadow-[0_40px_80px_-36px_rgb(18_28_58/0.8)]">
      <div ref={box} className="relative overflow-hidden px-5 pb-6 pt-5 sm:px-9 sm:pb-8 sm:pt-7">
        <svg aria-hidden className="absolute inset-0 h-full w-full" fill="none" strokeLinecap="round" strokeWidth="1.75">
          {ROWS.map((row, r) => (
            <path key={row.label} data-thread={r} stroke={COLORS[r]} />
          ))}
        </svg>
        <dl>
          {ROWS.map((row, r) => (
            <div key={row.label} data-row className="grid grid-cols-[5.6rem_1fr] items-baseline gap-x-3 py-4 sm:grid-cols-[8rem_1fr] sm:py-[1.15rem]">
              <dt data-label className="text-[0.875rem] text-[#b9cdf2] sm:text-[0.9375rem]">
                {row.label}
              </dt>
              <dd className="flex flex-wrap gap-x-2 gap-y-1">
                {row.values.map((v) => (
                  <span
                    key={v}
                    data-chip={r}
                    className="-ml-1.5 rounded-md bg-navy px-1.5 py-0.5 text-[1rem] font-semibold leading-snug sm:text-[1.1875rem]"
                  >
                    {v}
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </div>
      <div className="flex justify-center px-5 pb-6 sm:pb-8">
        <div role="group" aria-label="Show my profile as" className="inline-flex rounded-full bg-[rgb(255_255_255/0.12)] p-1">
          {[
            { on: false, text: "Raw data" },
            { on: true, text: "Structured" },
          ].map(({ on, text }) => (
            <button
              key={text}
              type="button"
              aria-pressed={structured === on}
              onClick={() => choose(on)}
              className={`min-h-[44px] rounded-full px-5 text-[0.9375rem] font-semibold transition-colors ${structured === on ? "bg-white text-ink" : "text-white hover:bg-[rgb(255_255_255/0.12)]"}`}
            >
              {text}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
