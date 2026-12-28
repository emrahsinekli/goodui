"use client"

import * as React from "react"
import { RefreshCw, Spline } from "lucide-react"
import { Button } from "@/components/ui/button"
import { SparklineDraw } from "@/registry/components/numbers/sparkline-draw"

const DAYS = ["Oct 19", "Oct 20", "Oct 21", "Oct 22", "Oct 23", "Oct 24", "Oct 25", "Oct 26", "Oct 27", "Oct 28", "Oct 29", "Oct 30", "Oct 31", "Nov 1"]
const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 })

const INITIAL = {
  revenue: [1820, 2140, 1960, 2480, 2310, 2890, 3120, 2240, 2610, 2380, 2950, 3080, 3460, 3720],
  bookings: [42, 48, 45, 51, 49, 58, 63, 44, 52, 50, 57, 61, 66, 71],
  noShows: [6.2, 5.8, 6.4, 5.1, 4.9, 5.3, 4.4, 4.8, 4.1, 3.9, 4.2, 3.6, 3.3, 3.1],
}

function walk(start: number, drift: number, noise: number, decimals = 0) {
  const out: number[] = []
  let v = start
  for (let i = 0; i < 14; i++) {
    v = Math.max(0, v + drift + (Math.random() - 0.5) * noise)
    out.push(Number(v.toFixed(decimals)))
  }
  return out
}

function change(data: number[]) {
  const a = data[0]
  const b = data[data.length - 1]
  return a ? ((b - a) / a) * 100 : 0
}

export default function SparklineDrawDemo() {
  const [series, setSeries] = React.useState(INITIAL)
  const [smooth, setSmooth] = React.useState(true)

  const refresh = () =>
    setSeries({
      revenue: walk(1800 + Math.random() * 800, 120, 900),
      bookings: walk(40 + Math.random() * 10, 2, 14),
      noShows: walk(6 + Math.random(), -0.2, 1.4, 1),
    })

  const cards = [
    { title: "Revenue", value: usd.format(series.revenue.at(-1) ?? 0), data: series.revenue, color: "var(--chart-1)", fmt: (v: number) => usd.format(v), goodUp: true },
    { title: "Bookings", value: String(series.bookings.at(-1) ?? 0), data: series.bookings, color: "var(--chart-2)", fmt: (v: number) => `${v} bookings`, goodUp: true },
    { title: "No-show rate", value: `${series.noShows.at(-1) ?? 0}%`, data: series.noShows, color: "#f43f5e", fmt: (v: number) => `${v}%`, goodUp: false },
  ]

  return (
    <div className="flex w-full max-w-3xl flex-col items-center gap-6">
      <div className="grid w-full gap-3 sm:grid-cols-3">
        {cards.map((c) => {
          const delta = change(c.data)
          const good = c.goodUp ? delta >= 0 : delta <= 0
          return (
            <div key={c.title} className="rounded-xl border bg-card p-4">
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span>{c.title}</span>
                <span className={good ? "font-medium text-emerald-700 dark:text-emerald-400" : "font-medium text-rose-700 dark:text-rose-400"}>
                  {delta >= 0 ? "+" : "−"}
                  {Math.abs(delta).toFixed(1)}%
                </span>
              </div>
              <div className="mt-1 text-2xl font-semibold tracking-tight tabular-nums">{c.value}</div>
              <SparklineDraw
                data={c.data}
                pointLabels={DAYS}
                color={c.color}
                curve={smooth ? "smooth" : "linear"}
                formatValue={c.fmt}
                height={56}
                className="mt-3"
                aria-label={`${c.title}, last 14 days`}
              />
              <div className="mt-1 text-[11px] text-muted-foreground">Last 14 days · hover for values</div>
            </div>
          )
        })}
      </div>
      <div className="flex flex-wrap justify-center gap-2">
        <Button variant="outline" size="sm" onClick={() => setSmooth((s) => !s)}>
          <Spline /> {smooth ? "Straight lines" : "Smooth curve"}
        </Button>
        <Button size="sm" onClick={refresh}>
          <RefreshCw /> New data
        </Button>
      </div>
    </div>
  )
}
