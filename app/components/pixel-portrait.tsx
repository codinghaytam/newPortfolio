"use client"

import { useEffect, useRef } from "react"

/**
 * The hero portrait, quantised to a duotone ramp and drawn as square cells on a
 * canvas: the same photograph the About section shows, resolved down to the
 * page's own pixel grid. Columns resolve left to right once on load.
 */

/**
 * Cold ink -> warm signal, 7 steps. Both ends of the scale are left undrawn:
 * the deepest shadows and the studio backdrop become page background, so the
 * figure is cut out of the grid instead of sitting on a slab of colour.
 */
const RAMP = ["#0a1013", "#17292c", "#24433f", "#3f5c43", "#7a7139", "#c08f33", "#f5b13c"]
const HIGHLIGHT = "#fde2ad"
/** Levels at or above this are the white backdrop and shirt: skipped. */
const KNOCKOUT = 6

/** Cells across. Tall portrait, so rows follow from the image aspect. */
const COLS = 46

export default function PixelPortrait({
  src,
  alt,
  className,
}: {
  src: string
  alt: string
  className?: string
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    let frame = 0
    let cancelled = false

    const image = new window.Image()
    image.crossOrigin = "anonymous"
    image.src = src

    const run = () => {
      if (cancelled) return

      const rows = Math.max(1, Math.round((COLS * image.naturalHeight) / image.naturalWidth))

      // Sample the photo at cell resolution.
      const sampler = document.createElement("canvas")
      sampler.width = COLS
      sampler.height = rows
      const sctx = sampler.getContext("2d", { willReadFrequently: true })
      if (!sctx) return
      sctx.drawImage(image, 0, 0, COLS, rows)
      const data = sctx.getImageData(0, 0, COLS, rows).data

      // Quantise luminance to the ramp, with 4x4 ordered dithering so flat
      // areas of the suit and backdrop break into texture instead of banding.
      const BAYER = [
        [0, 8, 2, 10],
        [12, 4, 14, 6],
        [3, 11, 1, 9],
        [15, 7, 13, 5],
      ]
      const levels: number[] = new Array(COLS * rows)
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < COLS; x++) {
          const i = (y * COLS + x) * 4
          const lum = (0.2126 * data[i] + 0.7152 * data[i + 1] + 0.0722 * data[i + 2]) / 255
          const threshold = (BAYER[y % 4][x % 4] + 0.5) / 16 - 0.5
          const v = Math.min(1, Math.max(0, lum + threshold / RAMP.length))
          levels[y * COLS + x] = Math.min(RAMP.length - 1, Math.round(v * (RAMP.length - 1)))
        }
      }

      const draw = (visibleCols: number) => {
        const dpr = Math.min(window.devicePixelRatio || 1, 2)
        const cssWidth = canvas.clientWidth
        const cell = cssWidth / COLS
        const cssHeight = cell * rows
        canvas.style.height = `${cssHeight}px`
        canvas.width = Math.round(cssWidth * dpr)
        canvas.height = Math.round(cssHeight * dpr)
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
        ctx.clearRect(0, 0, cssWidth, cssHeight)

        const gap = cell > 9 ? 1 : 0
        for (let y = 0; y < rows; y++) {
          for (let x = 0; x < Math.min(visibleCols, COLS); x++) {
            const level = levels[y * COLS + x]
            if (level === 0 || level >= KNOCKOUT) continue
            // The brightest cells of the leading column read as the scan edge.
            const atEdge = visibleCols < COLS && x === visibleCols - 1 && level >= 3
            ctx.fillStyle = atEdge ? HIGHLIGHT : RAMP[level]
            ctx.fillRect(
              Math.round(x * cell),
              Math.round(y * cell),
              Math.ceil(cell) - gap,
              Math.ceil(cell) - gap,
            )
          }
        }
      }

      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      if (reduced) {
        draw(COLS)
      } else {
        const start = performance.now()
        const DURATION = 900
        const step = (now: number) => {
          if (cancelled) return
          const t = Math.min(1, (now - start) / DURATION)
          draw(Math.ceil(t * COLS))
          if (t < 1) frame = requestAnimationFrame(step)
        }
        frame = requestAnimationFrame(step)
      }

      const onResize = () => draw(COLS)
      window.addEventListener("resize", onResize)
      cleanupResize = () => window.removeEventListener("resize", onResize)
    }

    let cleanupResize: (() => void) | undefined
    if (image.complete && image.naturalWidth) run()
    else image.addEventListener("load", run)

    return () => {
      cancelled = true
      cancelAnimationFrame(frame)
      image.removeEventListener("load", run)
      cleanupResize?.()
    }
  }, [src])

  return (
    <canvas
      ref={canvasRef}
      role="img"
      aria-label={alt}
      className={className}
      style={{ width: "100%", display: "block", imageRendering: "pixelated" }}
    />
  )
}
