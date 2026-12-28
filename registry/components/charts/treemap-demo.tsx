"use client"

import * as React from "react"
import { RotateCcw } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Treemap } from "@/registry/components/charts/treemap"

const THIS_MONTH = [
  { label: "Hair", value: 24800 },
  { label: "Nails", value: 12900 },
  { label: "Spa", value: 9900 },
  { label: "Retail", value: 6400 },
  { label: "Brows & lashes", value: 5200 },
  { label: "Barber", value: 4100 },
  { label: "Gift cards", value: 1800 },
]
const LAST_MONTH = [
  { label: "Hair", value: 21100 },
  { label: "Nails", value: 13800 },
  { label: "Spa", value: 7200 },
  { label: "Retail", value: 8900 },
  { label: "Brows & lashes", value: 4300 },
  { label: "Barber", value: 4600 },
  { label: "Gift cards", value: 900 },
]
const TRAFFIC = [
  { label: "Google", value: 5400 },
  { label: "Instagram", value: 2900 },
  { label: "Direct", value: 2100 },
  { label: "Referrals", value: 1300 },
  { label: "TikTok", value: 900 },
  { label: "Email", value: 600 },
]

export default function TreemapDemo() {
  const [key, setKey] = React.useState(0)
  const [period, setPeriod] = React.useState<"this" | "last">("this")
  return (
    <div className="flex w-full max-w-3xl flex-col gap-5">
      <div className="rounded-xl border bg-card p-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div className="text-sm font-medium">Revenue by category</div>
          <div role="radiogroup" aria-label="Period" className="flex rounded-lg bg-muted p-0.5 text-xs">
            {(["this", "last"] as const).map((p) => (
              <button key={p} type="button" role="radio" aria-checked={period === p} onClick={() => setPeriod(p)} className="rounded-md px-2.5 py-1 font-medium text-foreground/65 outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 aria-checked:bg-background aria-checked:text-foreground aria-checked:shadow-sm">
                {p === "this" ? "This month" : "Last month"}
              </button>
            ))}
          </div>
        </div>
        <Treemap key={`a${key}`} title="Revenue by category" data={period === "this" ? THIS_MONTH : LAST_MONTH} height={240} format={{ style: "currency", currency: "USD", maximumFractionDigits: 0 }} />
      </div>
      <div className="rounded-xl border bg-card p-5">
        <div className="mb-3 text-sm font-medium">Booking page traffic</div>
        <Treemap key={`b${key}`} title="Booking page traffic" data={TRAFFIC} height={160} showShare showValues={false} radius={4} />
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs text-muted-foreground">Switch the period to watch the tiles re-pack; hover or arrow through tiles for the exact value and share.</p>
        <Button variant="outline" size="sm" onClick={() => setKey((k) => k + 1)}>
          <RotateCcw /> Replay
        </Button>
      </div>
    </div>
  )
}
