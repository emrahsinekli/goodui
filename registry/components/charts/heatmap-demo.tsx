"use client"

import * as React from "react"
import { RotateCcw } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Heatmap, type HeatmapCell } from "@/registry/components/charts/heatmap"

// Seeded generator: the same calendar on the server and the client.
function mulberry(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function calendar(): HeatmapCell[] {
  const rnd = mulberry(7)
  const out: HeatmapCell[] = []
  const end = new Date(2026, 10, 2) // Nov 2 2026
  for (let i = 26 * 7 - 1; i >= 0; i--) {
    const d = new Date(end.getFullYear(), end.getMonth(), end.getDate() - i)
    const dow = d.getDay()
    if (dow === 0) continue // closed on Sundays
    const base = dow === 6 ? 22 : dow === 5 ? 18 : 11
    const season = 1 + 0.35 * Math.sin((i / 182) * Math.PI)
    const v = Math.round(base * season * (0.55 + rnd() * 0.9))
    out.push({ date: `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`, value: rnd() < 0.06 ? 0 : v })
  }
  return out
}

const CALENDAR = calendar()
const HOURS = Array.from({ length: 12 }, (_, i) => `${i + 9}`)
const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]
const MATRIX = WEEKDAYS.map((_, r) => HOURS.map((_, c) => Math.round((r === 5 ? 1.6 : 1) * (4 + 6 * Math.exp(-((c - 4) ** 2) / 6) + 5 * Math.exp(-((c - 9) ** 2) / 4)) * (0.8 + ((r * 7 + c * 3) % 5) / 10))))

export default function HeatmapDemo() {
  const [key, setKey] = React.useState(0)
  return (
    <div className="flex w-full max-w-3xl flex-col gap-5">
      <div className="rounded-xl border bg-card p-5">
        <div className="mb-3 text-sm font-medium">Bookings per day, last 26 weeks</div>
        <Heatmap key={`a${key}`} title="Bookings per day" data={CALENDAR} end="2026-11-02" weeks={26} formatValue={(v) => `${v} bookings`} />
      </div>
      <div className="rounded-xl border bg-card p-5">
        <div className="mb-3 text-sm font-medium">Busiest hours</div>
        <Heatmap key={`b${key}`} title="Busiest hours" mode="matrix" rows={WEEKDAYS} columns={HOURS} values={MATRIX} color="var(--chart-4)" steps={5} cellSize={14} formatValue={(v) => `${v} bookings`} labels={{ cell: (label, value) => `${label}:00 — ${value}` }} />
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs text-muted-foreground">Hover a cell for its value; focus the chart and move with the arrow keys (the calendar scrolls along).</p>
        <Button variant="outline" size="sm" onClick={() => setKey((k) => k + 1)}>
          <RotateCcw /> Replay
        </Button>
      </div>
    </div>
  )
}
