"use client"

import * as React from "react"
import { Minus, Plus, Shuffle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { CircularProgress } from "@/registry/components/numbers/circular-progress"
import { NumberFlow } from "@/registry/components/numbers/number-flow"

const USD_K: Intl.NumberFormatOptions = { style: "currency", currency: "USD", notation: "compact", maximumFractionDigits: 1 }
const TEAM = [
  { name: "Maya", load: 92 },
  { name: "Diego", load: 64 },
  { name: "Priya", load: 38 },
]

function loadTone(v: number) {
  if (v >= 90) return "text-rose-500"
  if (v >= 75) return "text-amber-500"
  return "text-emerald-500"
}

export default function CircularProgressDemo() {
  const [utilization, setUtilization] = React.useState(72)
  const [revenue, setRevenue] = React.useState(18400)
  const [team, setTeam] = React.useState(TEAM)
  const goal = 25000

  const shuffle = () => {
    setUtilization(Math.round(20 + Math.random() * 80))
    setRevenue(Math.round(4000 + Math.random() * 21000))
    setTeam((t) => t.map((m) => ({ ...m, load: Math.round(15 + Math.random() * 85) })))
  }

  return (
    <div className="flex w-full max-w-2xl flex-col items-center gap-8">
      <div className="flex w-full flex-wrap items-center justify-center gap-6 sm:gap-10">
        <div className="flex flex-col items-center gap-2">
          <CircularProgress value={utilization} size={136} sublabel="booked" aria-label="Chair utilization this week" />
          <span className="text-sm text-muted-foreground">Chair utilization</span>
        </div>
        <div className="flex flex-col items-center gap-2">
          <CircularProgress
            variant="gauge"
            value={revenue}
            max={goal}
            size={152}
            strokeWidth={12}
            indicatorClassName="text-[var(--chart-2)]"
            aria-label="November revenue goal"
            aria-valuetext={`${Math.round(revenue)} of ${goal} dollars`}
            label={<NumberFlow value={revenue} format={USD_K} className="font-semibold tracking-tight" />}
            sublabel="of $25k goal"
          />
          <span className="text-sm text-muted-foreground">November revenue</span>
        </div>
        <div className="flex flex-col gap-3">
          {team.map((m) => (
            <div key={m.name} className="flex items-center gap-3">
              <CircularProgress value={m.load} size={44} strokeWidth={4} indicatorClassName={loadTone(m.load)} aria-label={`${m.name} schedule load`} />
              <div className="text-sm">
                <div className="font-medium">{m.name}</div>
                <div className="text-xs text-muted-foreground">{m.load >= 90 ? "Fully booked" : m.load >= 75 ? "Busy" : "Has openings"}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="flex flex-wrap justify-center gap-2">
        <Button variant="outline" size="sm" onClick={() => setUtilization((v) => Math.max(0, v - 10))}>
          <Minus /> 10%
        </Button>
        <Button variant="outline" size="sm" onClick={() => setUtilization((v) => Math.min(100, v + 10))}>
          <Plus /> 10%
        </Button>
        <Button variant="outline" size="sm" onClick={() => setRevenue((v) => Math.min(goal, v + 1850))}>
          <Plus /> $1,850 sale
        </Button>
        <Button size="sm" onClick={shuffle}>
          <Shuffle /> Shuffle
        </Button>
      </div>
    </div>
  )
}
