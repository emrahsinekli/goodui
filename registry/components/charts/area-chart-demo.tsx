"use client"

import * as React from "react"
import { RotateCcw } from "lucide-react"
import { Button } from "@/components/ui/button"
import { GooduiTokens } from "@/lib/goodui-motion"
import { AreaChart, type AreaPoint } from "@/registry/components/charts/area-chart"

// Deterministic series so the server and the client render the same numbers.
function series(n: number, base: number, growth: number, label: (i: number) => string, seed = 1): AreaPoint[] {
  return Array.from({ length: n }, (_, i) => {
    const wave = Math.sin((i + seed) / 1.9) * 0.16 + Math.cos((i + seed) / 4.3) * 0.11
    return { label: label(i), value: Math.round(base * (1 + (i / n) * growth + wave)) }
  })
}

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
const USD = { style: "currency", currency: "USD", maximumFractionDigits: 0 } as const

const RANGES = [
  { key: "1w", label: "1W", data: series(7, 1480, 0.35, (i) => DAYS[i] ?? "", 2) },
  { key: "1m", label: "1M", data: series(30, 1390, 0.5, (i) => `Oct ${i + 1}`, 5) },
  { key: "1y", label: "1Y", data: series(12, 38200, 0.6, (i) => MONTHS[i] ?? "", 3) },
]

const BOOKINGS = series(14, 38, 0.4, (i) => `Oct ${18 + i}`, 7)
const NO_SHOW = Array.from({ length: 10 }, (_, i) => ({ label: `W${i + 35}`, value: Number((7.2 - i * 0.38 + Math.sin(i / 1.4) * 0.6).toFixed(1)) }))

export default function AreaChartDemo() {
  const [key, setKey] = React.useState(0)
  return (
    <div className="flex w-full max-w-3xl flex-col gap-5">
      <GooduiTokens />
      <div className="rounded-xl bg-card p-5 shadow-[var(--pc-e2)]">
        <AreaChart key={`a${key}`} ranges={RANGES} defaultRange="1m" title="Revenue" description="this period" format={USD} height={260} />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl bg-card p-4 shadow-[var(--pc-e1)]">
          <AreaChart key={`b${key}`} data={BOOKINGS} title="Bookings" headline="last" description="today" color="var(--chart-2)" height={150} axis={false} grid={false} />
        </div>
        <div className="rounded-xl bg-card p-4 shadow-[var(--pc-e1)]">
          <AreaChart key={`c${key}`} data={NO_SHOW} title="No-show rate" headline="average" invertChange description="10-week average" color="var(--chart-5)" curve="linear" height={150} formatValue={(v) => `${v}%`} formatTick={(v) => `${v}%`} />
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs text-muted-foreground">Hover or focus a chart and use ← → to scrub: the number rolls and the change arrow flips. Switch 1W / 1M / 1Y to morph the curve.</p>
        <Button variant="outline" size="sm" onClick={() => setKey((k) => k + 1)}>
          <RotateCcw /> Replay
        </Button>
      </div>
    </div>
  )
}
