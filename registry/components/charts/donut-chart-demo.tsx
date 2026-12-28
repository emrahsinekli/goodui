"use client"

import * as React from "react"
import { RotateCcw } from "lucide-react"
import { Button } from "@/components/ui/button"
import { DonutChart } from "@/registry/components/charts/donut-chart"

const CHANNELS = [
  { label: "Online", value: 612 },
  { label: "App", value: 348 },
  { label: "Phone", value: 191 },
  { label: "Walk-in", value: 133 },
]
const PAYMENTS = [
  { label: "Card", value: 28400 },
  { label: "Apple Pay", value: 11900 },
  { label: "Cash", value: 6200 },
  { label: "Gift card", value: 2100 },
  { label: "Bank transfer", value: 1400 },
]

export default function DonutChartDemo() {
  const [key, setKey] = React.useState(0)
  return (
    <div className="flex w-full max-w-3xl flex-col gap-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border bg-card p-5">
          <div className="mb-4 text-sm font-medium">Bookings by channel</div>
          <DonutChart key={`a${key}`} data={CHANNELS} title="Bookings" size={180} thickness={22} legend="bottom" />
        </div>
        <div className="rounded-xl border bg-card p-5">
          <div className="mb-4 text-sm font-medium">Revenue by payment method</div>
          <DonutChart key={`b${key}`} data={PAYMENTS} title="Revenue" variant="pie" size={150} legend="bottom" format={{ style: "currency", currency: "USD", maximumFractionDigits: 0 }} />
        </div>
      </div>
      <div className="rounded-xl border bg-card p-5">
        <div className="mb-2 text-sm font-medium">Thin ring with the legend beside it</div>
        <DonutChart key={`c${key}`} data={CHANNELS.map((c, i) => ({ ...c, color: `var(--chart-${i + 2})` }))} title="Bookings" size={140} thickness={10} legend="end" />
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs text-muted-foreground">Hover a slice to expand it and read it in the middle; click a legend item to drop it and re-share the ring. ← → cycles slices when focused.</p>
        <Button variant="outline" size="sm" onClick={() => setKey((k) => k + 1)}>
          <RotateCcw /> Replay
        </Button>
      </div>
    </div>
  )
}
