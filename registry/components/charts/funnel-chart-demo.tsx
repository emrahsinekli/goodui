"use client"

import * as React from "react"
import { RotateCcw } from "lucide-react"
import { Button } from "@/components/ui/button"
import { FunnelChart } from "@/registry/components/charts/funnel-chart"

const BOOKING = [
  { label: "Visited", value: 12400 },
  { label: "Viewed services", value: 8100 },
  { label: "Picked a slot", value: 3900 },
  { label: "Entered details", value: 2600 },
  { label: "Paid deposit", value: 2150 },
]
const TRIAL = [
  { label: "Signed up", value: 1840 },
  { label: "Connected calendar", value: 1210 },
  { label: "Added a service", value: 980 },
  { label: "First booking", value: 640 },
  { label: "Upgraded", value: 212 },
]

export default function FunnelChartDemo() {
  const [key, setKey] = React.useState(0)
  return (
    <div className="flex w-full max-w-3xl flex-col gap-5">
      <div className="rounded-xl border bg-card p-5">
        <div className="mb-3 text-sm font-medium">Booking funnel, last 30 days</div>
        <FunnelChart key={`a${key}`} title="Booking funnel" stages={BOOKING} />
      </div>
      <div className="rounded-xl border bg-card p-5">
        <div className="mb-3 text-sm font-medium">Trial to paid</div>
        <FunnelChart key={`b${key}`} title="Trial to paid" stages={TRIAL} align="start" color="var(--chart-2)" labelWidth={136} rowHeight={36} />
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs text-muted-foreground">Hover a stage to highlight it; ↑ ↓ walk the stages when focused and read the drop-off aloud.</p>
        <Button variant="outline" size="sm" onClick={() => setKey((k) => k + 1)}>
          <RotateCcw /> Replay
        </Button>
      </div>
    </div>
  )
}
