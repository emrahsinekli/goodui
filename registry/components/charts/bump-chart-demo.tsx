"use client"

import * as React from "react"
import { RotateCcw } from "lucide-react"
import { Button } from "@/components/ui/button"
import { BumpChart } from "@/registry/components/charts/bump-chart"

const MONTHS = ["May", "Jun", "Jul", "Aug", "Sep", "Oct"]
const SERVICES = [
  { key: "balayage", label: "Balayage", ranks: [2, 1, 1, 1, 2, 1] },
  { key: "fade", label: "Skin fade", ranks: [1, 2, 3, 2, 1, 2] },
  { key: "manicure", label: "Gel manicure", ranks: [3, 3, 2, 3, 3, 4] },
  { key: "massage", label: "Deep tissue", ranks: [5, 4, 4, 5, 4, 3] },
  { key: "brows", label: "Brow lamination", ranks: [4, 5, 5, 4, 5, 5] },
]
const WEEKS = ["W40", "W41", "W42", "W43", "W44"]
const STAFF = [
  { key: "maya", label: "Maya", ranks: [1, 1, 2, 1, 1] },
  { key: "diego", label: "Diego", ranks: [3, 2, 1, 2, 3] },
  { key: "priya", label: "Priya", ranks: [2, 3, 3, 3, 2] },
]

export default function BumpChartDemo() {
  const [key, setKey] = React.useState(0)
  return (
    <div className="flex w-full max-w-3xl flex-col gap-5">
      <div className="rounded-xl border bg-card p-5">
        <div className="mb-2 text-sm font-medium">Most booked services, by month</div>
        <BumpChart key={`a${key}`} title="Most booked services" periods={MONTHS} series={SERVICES} rowHeight={40} labelWidth={104} />
      </div>
      <div className="rounded-xl border bg-card p-5">
        <div className="mb-2 text-sm font-medium">Staff by revenue, weekly</div>
        <BumpChart key={`b${key}`} title="Staff by revenue" periods={WEEKS} series={STAFF} rowHeight={34} labelWidth={64} rankLabels={false} />
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs text-muted-foreground">Hover a line or dot to follow one item; ← → moves along the months and ↑ ↓ jumps between neighbours when focused.</p>
        <Button variant="outline" size="sm" onClick={() => setKey((k) => k + 1)}>
          <RotateCcw /> Replay
        </Button>
      </div>
    </div>
  )
}
