"use client"

import * as React from "react"
import { Dices, RotateCcw } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Gauge } from "@/registry/components/charts/gauge"

const NO_SHOW_BANDS = [
  { from: 0, to: 5, tone: "success" as const, label: "Healthy" },
  { from: 5, to: 10, tone: "warning" as const, label: "Watch" },
  { from: 10, to: 20, tone: "danger" as const, label: "Critical" },
]
const UTIL_BANDS = [
  { from: 0, to: 50, tone: "danger" as const, label: "Under-booked" },
  { from: 50, to: 80, tone: "warning" as const, label: "Room to grow" },
  { from: 80, to: 100, tone: "success" as const, label: "Fully booked" },
]

export default function GaugeDemo() {
  const [key, setKey] = React.useState(0)
  const [noShow, setNoShow] = React.useState(6.4)
  const [utilization, setUtilization] = React.useState(82)
  const [score, setScore] = React.useState(4.6)

  const randomize = () => {
    setNoShow(Number((Math.random() * 16 + 1).toFixed(1)))
    setUtilization(Math.round(Math.random() * 70 + 25))
    setScore(Number((3.6 + Math.random() * 1.4).toFixed(1)))
  }

  return (
    <div className="flex w-full max-w-3xl flex-col gap-5">
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="flex justify-center rounded-xl border bg-card p-5">
          <Gauge key={`a${key}`} value={noShow} min={0} max={20} bands={NO_SHOW_BANDS} label="No-show rate" size={200} formatValue={(v) => `${v}%`} />
        </div>
        <div className="flex justify-center rounded-xl border bg-card p-5">
          <Gauge key={`b${key}`} value={utilization} bands={UTIL_BANDS} variant="arc" label="Chair utilization" size={200} formatValue={(v) => `${v}%`} />
        </div>
        <div className="flex justify-center rounded-xl border bg-card p-5">
          <Gauge key={`c${key}`} value={score} min={1} max={5} variant="arc" color="var(--chart-2)" label="Average rating" size={200} thickness={10} format={{ minimumFractionDigits: 1, maximumFractionDigits: 1 }} />
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs text-muted-foreground">The needle springs and settles with a small overshoot; the readout rolls. Bands use the Core success, warning and danger tones.</p>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={randomize}>
            <Dices /> New values
          </Button>
          <Button variant="outline" size="sm" onClick={() => setKey((k) => k + 1)}>
            <RotateCcw /> Replay
          </Button>
        </div>
      </div>
    </div>
  )
}
