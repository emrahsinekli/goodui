"use client"

import * as React from "react"
import { RotateCcw, Shuffle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { WaterfallChart } from "@/registry/components/charts/waterfall-chart"

const CASH = [
  { label: "Opening", value: 0, total: true },
  { label: "Bookings", value: 18400 },
  { label: "Retail", value: 3200 },
  { label: "Payroll", value: -11600 },
  { label: "Rent", value: -4200 },
  { label: "Marketing", value: -1800 },
  { label: "Refunds", value: -900 },
  { label: "Closing", value: 0, total: true },
]
const PRICE = [
  { label: "List price", value: 0, total: true },
  { label: "Package", value: -12 },
  { label: "Loyalty", value: -5 },
  { label: "Add-ons", value: 14 },
  { label: "Tip", value: 9 },
  { label: "Paid", value: 0, total: true },
]
const USD = { style: "currency", currency: "USD", maximumFractionDigits: 0 } as const

export default function WaterfallChartDemo() {
  const [key, setKey] = React.useState(0)
  const [step, setStep] = React.useState(0)
  // Deterministic drift per click so "Shuffle" morphs the bars.
  const cash = step === 0 ? CASH : CASH.map((s, i) => (s.total ? s : { ...s, value: Math.round(s.value * (1 + Math.sin(step * 2.1 + i) * 0.3)) }))
  return (
    <div className="flex w-full max-w-3xl flex-col gap-5">
      <div className="rounded-xl border bg-card p-5">
        <div className="mb-3 text-sm font-medium">Cash flow, October</div>
        <WaterfallChart key={`a${key}`} title="Cash flow" steps={cash} start={24000} format={USD} height={250} formatTick={(v) => `$${Math.round(v / 1000)}k`} />
      </div>
      <div className="rounded-xl border bg-card p-5">
        <div className="mb-3 text-sm font-medium">From list price to what the client paid</div>
        <WaterfallChart key={`b${key}`} title="Price build-up" steps={PRICE} start={120} format={USD} height={200} barSize={36} />
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs text-muted-foreground">Bars step in one after another; hover one for its change and the running total. ← → scrubs when focused.</p>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={() => setStep((s) => s + 1)}>
            <Shuffle /> Shuffle
          </Button>
          <Button variant="outline" size="sm" onClick={() => setKey((k) => k + 1)}>
            <RotateCcw /> Replay
          </Button>
        </div>
      </div>
    </div>
  )
}
