"use client"

import * as React from "react"
import { RotateCcw } from "lucide-react"
import { Button } from "@/components/ui/button"
import { SliderTooltip } from "@/registry/components/inputs/slider-tooltip"

// Number of cleaners per $10 hourly-rate bucket, $20 → $200.
const HIST = [3, 6, 11, 17, 24, 31, 28, 25, 20, 16, 13, 10, 8, 6, 5, 4, 3, 2]
const MIN = 20
const MAX = 200
const PEAK = Math.max(...HIST)

export default function SliderTooltipDemo() {
  const [price, setPrice] = React.useState([40, 120])
  const [buffer, setBuffer] = React.useState([15])
  const [deposit, setDeposit] = React.useState([20])
  const [committed, setCommitted] = React.useState("$40 – $120")

  const matches = HIST.reduce((sum, n, i) => {
    const from = MIN + i * 10
    return from >= price[0] && from + 10 <= price[1] ? sum + n : sum
  }, 0)

  return (
    <div className="flex w-full max-w-md flex-col gap-6">
      <div className="rounded-xl border bg-card p-4 shadow-sm">
        <div className="mb-1 flex items-baseline justify-between">
          <span className="text-sm font-medium">Hourly rate</span>
          <span className="text-sm text-muted-foreground tabular-nums">
            {matches} cleaners
          </span>
        </div>
        <div className="flex h-20 items-end gap-[3px] pt-6" aria-hidden="true">
          {HIST.map((n, i) => {
            const from = MIN + i * 10
            const on = from >= price[0] && from + 10 <= price[1]
            return (
              <div
                key={i}
                className={on ? "flex-1 rounded-t-[3px] bg-primary/80 transition-colors" : "flex-1 rounded-t-[3px] bg-muted transition-colors"}
                style={{ height: `${(n / PEAK) * 100}%` }}
              />
            )
          })}
        </div>
        <SliderTooltip
          value={price}
          onValueChange={setPrice}
          onValueCommit={(v) => setCommitted(`$${v[0]} – $${v[1]}${v[1] === MAX ? "+" : ""}`)}
          min={MIN}
          max={MAX}
          step={5}
          minStepsBetweenThumbs={2}
          formatValue={(v) => (v === MAX ? `$${v}+` : `$${v}`)}
          thumbLabels={["Minimum hourly rate", "Maximum hourly rate"]}
          marks={[{ value: 20 }, { value: 110 }, { value: 200, label: "$200+" }]}
        />
        <div className="mt-3 flex items-center justify-between gap-2">
          <span className="text-xs text-muted-foreground">
            Filter applied: <span className="font-medium text-foreground">{committed}</span>
          </span>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              setPrice([40, 120])
              setCommitted("$40 – $120")
            }}
          >
            <RotateCcw /> Reset
          </Button>
        </div>
      </div>

      <div className="grid gap-6 rounded-xl border bg-card p-4 shadow-sm">
        <div className="grid gap-1">
          <span className="text-sm font-medium">Buffer between bookings</span>
          <SliderTooltip
            value={buffer}
            onValueChange={setBuffer}
            min={0}
            max={60}
            step={15}
            showSteps
            aria-label="Buffer between bookings"
            formatValue={(v) => (v === 0 ? "None" : `${v} min`)}
            marks={[0, 15, 30, 45, 60].map((v) => ({ value: v, label: v === 0 ? "0" : `${v}m` }))}
          />
        </div>
        <div className="grid gap-1 pt-6">
          <span className="text-sm font-medium">Deposit at booking</span>
          <SliderTooltip
            value={deposit}
            onValueChange={setDeposit}
            min={0}
            max={50}
            step={5}
            tooltip="always"
            showSteps
            aria-label="Deposit percentage"
            formatValue={(v) => `${v}% · $${Math.round(1.8 * v)}`}
          />
        </div>
      </div>
    </div>
  )
}
