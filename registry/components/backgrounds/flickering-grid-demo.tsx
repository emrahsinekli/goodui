"use client"

import * as React from "react"
import { Pause, Play } from "lucide-react"
import { Button } from "@/components/ui/button"
import { FlickeringGrid } from "@/registry/components/backgrounds/flickering-grid"

const COLORS = [
  { label: "Neutral", value: "var(--foreground)", opacity: 0.22 },
  { label: "Emerald", value: "oklch(0.7 0.16 160)", opacity: 0.4 },
  { label: "Sky", value: "oklch(0.68 0.15 235)", opacity: 0.4 },
]

const DENSITY = [
  { label: "Fine", size: 3, gap: 5 },
  { label: "Coarse", size: 6, gap: 8 },
]

export default function FlickeringGridDemo() {
  const [color, setColor] = React.useState(0)
  const [density, setDensity] = React.useState(0)
  const [paused, setPaused] = React.useState(false)
  const c = COLORS[color]
  const d = DENSITY[density]

  return (
    <div className="flex w-full max-w-4xl flex-col gap-5">
      <section className="relative flex h-[320px] items-center justify-center overflow-hidden rounded-2xl border bg-background p-6">
        <FlickeringGrid
          color={c.value}
          maxOpacity={c.opacity}
          squareSize={d.size}
          gap={d.gap}
          paused={paused}
          className="[mask-image:radial-gradient(ellipse_75%_70%_at_50%_50%,#000_20%,transparent_100%)]"
        />
        <div className="relative w-full max-w-xs rounded-xl border bg-card/90 p-5 shadow-sm backdrop-blur">
          <div className="flex items-center gap-2 text-xs font-medium text-emerald-600 dark:text-emerald-400">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-500 opacity-60 motion-reduce:animate-none" />
              <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
            </span>
            Live
          </div>
          <div className="mt-2 text-3xl font-semibold tracking-tight tabular-nums">1,284</div>
          <div className="text-sm text-muted-foreground">bookings this week across 6 locations</div>
        </div>
      </section>

      <div className="flex flex-wrap items-center justify-center gap-3">
        <div className="inline-flex rounded-lg border p-0.5" role="group" aria-label="Square color">
          {COLORS.map((o, i) => (
            <Button key={o.label} size="sm" variant={color === i ? "secondary" : "ghost"} aria-pressed={color === i} onClick={() => setColor(i)}>
              {o.label}
            </Button>
          ))}
        </div>
        <div className="inline-flex rounded-lg border p-0.5" role="group" aria-label="Grid density">
          {DENSITY.map((o, i) => (
            <Button key={o.label} size="sm" variant={density === i ? "secondary" : "ghost"} aria-pressed={density === i} onClick={() => setDensity(i)}>
              {o.label}
            </Button>
          ))}
        </div>
        <Button size="sm" variant="outline" onClick={() => setPaused((p) => !p)}>
          {paused ? <Play /> : <Pause />} {paused ? "Resume" : "Pause"}
        </Button>
      </div>
    </div>
  )
}
