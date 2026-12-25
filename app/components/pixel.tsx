import { cn } from "@/lib/utils"

/** Four-cell logo mark. */
export function PixelMark({ className }: { className?: string }) {
  return (
    <span aria-hidden className={cn("inline-grid grid-cols-2", className)}>
      <span className="h-2.5 w-2.5 bg-brand-5" />
      <span className="h-2.5 w-2.5 bg-brand-2" />
      <span className="h-2.5 w-2.5" />
      <span className="h-2.5 w-2.5 bg-brand-6" />
    </span>
  )
}

/** Each digit is a brand tint, 0 is empty. */
const BLOCKS = ["000001", "000010", "000103", "001024", "010345", "102455", "034556"]

/** Blocks climbing towards whatever sits on their right. */
export function PixelBlocks({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 6 7" shapeRendering="crispEdges" className={className}>
      {BLOCKS.flatMap((row, y) =>
        [...row].map((tint, x) =>
          tint === "0" ? null : (
            <rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} fill={`var(--brand-${tint})`} />
          ),
        ),
      )}
    </svg>
  )
}

export function SectionHeading({ title, intro }: { title: string; intro?: string }) {
  return (
    <div className="max-w-2xl space-y-4">
      <h2 className="text-balance font-pixel text-4xl font-medium leading-none md:text-6xl">{title}</h2>
      {intro && <p className="text-lg text-muted-foreground">{intro}</p>}
    </div>
  )
}
