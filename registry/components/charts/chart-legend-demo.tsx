"use client"

import * as React from "react"
import { ChartLegend } from "@/registry/components/charts/chart-legend"
import { LineChart } from "@/registry/components/charts/line-chart"

const WEEKS = ["W37", "W38", "W39", "W40", "W41", "W42", "W43", "W44"]
const SERIES = [
  { key: "online", label: "Online", data: [120, 132, 128, 141, 150, 158, 171, 180] },
  { key: "app", label: "App", data: [62, 70, 74, 81, 88, 97, 104, 112] },
  { key: "phone", label: "Phone", data: [40, 38, 41, 36, 35, 31, 30, 28] },
  { key: "walkin", label: "Walk-in", data: [22, 25, 21, 24, 20, 23, 19, 21] },
]
const COLORS = ["var(--chart-1)", "var(--chart-2)", "var(--chart-3)", "var(--chart-4)"]

export default function ChartLegendDemo() {
  const [hidden, setHidden] = React.useState<string[]>(["walkin"])
  const [active, setActive] = React.useState<string | null>(null)
  const items = SERIES.map((s, i) => ({ key: s.key, label: s.label, color: COLORS[i] ?? "var(--chart-1)", shape: "line" as const }))
  return (
    <div className="flex w-full max-w-3xl flex-col gap-5">
      <div className="rounded-xl border bg-card p-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
          <div className="text-sm font-medium">Bookings by channel</div>
          <ChartLegend items={items} hidden={hidden} onHiddenChange={setHidden} active={active} onActiveChange={setActive} size="sm" />
        </div>
        <LineChart title="Bookings by channel" categories={WEEKS} series={SERIES} hidden={hidden} onHiddenChange={setHidden} legend="none" height={200} />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border bg-card p-5">
          <div className="mb-3 text-sm font-medium">Static, with values</div>
          <ChartLegend
            layout="column"
            shape="dot"
            items={[
              { key: "card", label: "Card", color: "var(--chart-1)", value: "58%" },
              { key: "apple", label: "Apple Pay", color: "var(--chart-2)", value: "24%" },
              { key: "cash", label: "Cash", color: "var(--chart-3)", value: "13%" },
              { key: "gift", label: "Gift card", color: "var(--chart-4)", value: "5%" },
            ]}
          />
        </div>
        <div className="rounded-xl border bg-card p-5">
          <div className="mb-3 text-sm font-medium">Shapes</div>
          <ChartLegend
            layout="column"
            items={[
              { key: "actual", label: "Actual revenue", color: "var(--chart-1)", shape: "line" },
              { key: "forecast", label: "Forecast", color: "var(--chart-1)", shape: "dashed" },
              { key: "target", label: "Target", color: "var(--chart-3)", shape: "square" },
              { key: "events", label: "Campaign days", color: "var(--chart-5)", shape: "dot" },
            ]}
          />
        </div>
      </div>
      <p className="text-xs text-muted-foreground">Legend items are toggle buttons (aria-pressed): click or press Space to hide a series, hover to highlight it in the chart.</p>
    </div>
  )
}
