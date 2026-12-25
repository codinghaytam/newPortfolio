import { cn } from "@/lib/utils"

/**
 * The page's pixel vocabulary: stripes, marks and numbered headings, all built
 * from the 6-step signal ramp and aligned to the 8px grid.
 */
const STRIPES = ["bg-brand-1", "bg-brand-2", "bg-brand-3", "bg-brand-4", "bg-brand-5", "bg-brand-6"]

/** Stacked colour bands with pixel-stepped edges, used to close a band of the page. */
export function PixelStripe({
  className,
  stepped = true,
  reverse = false,
}: {
  className?: string
  stepped?: boolean
  /** Step from the right, widest band on top (used as a "ground" line) */
  reverse?: boolean
}) {
  const colors = reverse ? [...STRIPES].reverse() : STRIPES
  return (
    <div aria-hidden className={cn("w-full", className)}>
      {colors.map((color, i) => (
        <div
          key={color}
          className={cn("h-1.5 md:h-2", color)}
          style={
            stepped
              ? reverse
                ? { marginRight: `${(colors.length - 1 - i) * 4}%` }
                : { marginLeft: `${i * 4}%` }
              : undefined
          }
        />
      ))}
    </div>
  )
}

/** A staircase of square cells stepping through the ramp. */
export function PixelStairs({ className }: { className?: string }) {
  const rows = STRIPES.length
  const cols = 8
  return (
    <div
      aria-hidden
      className={cn("grid gap-1 md:gap-1.5", className)}
      style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}
    >
      {Array.from({ length: rows }).flatMap((_, r) =>
        Array.from({ length: cols }).map((_, c) => {
          const filled = c >= cols - 3 - r
          const ghost = !filled && (c + r) % 3 === 0
          return (
            <div
              key={`${r}-${c}`}
              className={cn(
                "aspect-square transition-opacity duration-500",
                filled ? STRIPES[r] : ghost ? "border border-border" : "",
              )}
              style={filled ? { opacity: 0.55 + (c / cols) * 0.45 } : undefined}
            />
          )
        }),
      )}
    </div>
  )
}

/** Four-cell logo mark. */
export function PixelMark({ className }: { className?: string }) {
  return (
    <span aria-hidden className={cn("inline-grid grid-cols-2 gap-0.5", className)}>
      <span className="h-2 w-2 bg-primary" />
      <span className="h-2 w-2 bg-brand-4" />
      <span className="h-2 w-2 bg-border" />
      <span className="h-2 w-2 bg-brand-6" />
    </span>
  )
}

/** Square bullet, one grid cell. */
export function PixelBullet({ className }: { className?: string }) {
  return <span aria-hidden className={cn("mt-2 h-1.5 w-1.5 shrink-0 bg-primary", className)} />
}

/** Live indicator: a cell that blinks like a status LED. */
export function PixelPulse({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cn("h-1.5 w-1.5 shrink-0 bg-primary", className)}
      style={{ animation: "blink-cell 1.6s steps(2, end) infinite" }}
    />
  )
}

/**
 * Section header: bitmap index, label and title on the left, the section's
 * one-line brief on the right, over a ruled top edge.
 */
export function SectionHeading({
  index,
  label,
  title,
  intro,
}: {
  index: string
  label: string
  title: string
  intro?: string
}) {
  return (
    <div className="grid gap-6 border-t-2 border-foreground/20 pt-8 md:grid-cols-[1fr_1fr] md:gap-12">
      <div className="space-y-4">
        <p className="flex items-center gap-3">
          <span className="bg-primary px-2 py-1 font-pixel text-xs text-primary-foreground">{index}</span>
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-muted-foreground">{label}</span>
        </p>
        <h2 className="text-balance text-4xl font-extrabold uppercase leading-[0.92] tracking-tight md:text-6xl">
          {title}
        </h2>
      </div>
      {intro && <p className="self-end text-lg text-muted-foreground md:text-xl/relaxed">{intro}</p>}
    </div>
  )
}
