"use client"

import * as React from "react"
import { RotateCcw, Shuffle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { BarChart } from "@/registry/components/charts/bar-chart"

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"]
const BASE = {
  hair: [18400, 19100, 21300, 20200, 23800, 25100],
  nails: [8200, 8900, 9400, 9900, 10800, 11200],
  spa: [5100, 5600, 5200, 6400, 7100, 7600],
}
const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]
const CHANNELS = {
  online: [42, 48, 51, 55, 64, 71],
  app: [21, 24, 26, 25, 31, 38],
  phone: [12, 11, 9, 10, 12, 8],
}
const SERVICES = ["Balayage", "Skin fade", "Gel manicure", "Deep tissue massage", "Brow lamination", "Beard trim"]
const SERVICE_REVENUE = [24800, 16200, 12900, 11400, 7300, 4100]

// Small deterministic drift per click, so "Shuffle" morphs the bars without random layout on the server.
function drift(values: number[], step: number) {
  return step === 0 ? values : values.map((v, i) => Math.round(v * (1 + Math.sin(step * 1.7 + i) * 0.22)))
}

export default function BarChartDemo() {
  const [key, setKey] = React.useState(0)
  const [step, setStep] = React.useState(0)
  const usd = { style: "currency", currency: "USD", maximumFractionDigits: 0 } as const
  return (
    <div className="flex w-full max-w-4xl flex-col gap-5">
      <div className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-xl border bg-card p-5">
          <div className="mb-3 text-sm font-medium">Revenue by service line</div>
          <BarChart
            key={`a${key}`}
            title="Revenue by service line"
            categories={MONTHS}
            series={[
              { key: "hair", label: "Hair", data: drift(BASE.hair, step) },
              { key: "nails", label: "Nails", data: drift(BASE.nails, step) },
              { key: "spa", label: "Spa", data: drift(BASE.spa, step) },
            ]}
            format={usd}
            height={230}
          />
        </div>
        <div className="rounded-xl border bg-card p-5">
          <div className="mb-3 text-sm font-medium">Bookings by channel</div>
          <BarChart
            key={`b${key}`}
            title="Bookings by channel"
            mode="stacked"
            categories={DAYS}
            series={[
              { key: "online", label: "Online", data: drift(CHANNELS.online, step) },
              { key: "app", label: "App", data: drift(CHANNELS.app, step) },
              { key: "phone", label: "Phone", data: drift(CHANNELS.phone, step) },
            ]}
            height={230}
          />
        </div>
      </div>
      <div className="rounded-xl border bg-card p-5">
        <div className="mb-3 text-sm font-medium">Top services, last 30 days</div>
        <BarChart key={`c${key}`} title="Top services" orientation="horizontal" categories={SERVICES} series={[{ key: "revenue", label: "Revenue", data: drift(SERVICE_REVENUE, step) }]} format={usd} valueLabels axisWidth={150} />
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs text-muted-foreground">Hover a column for every series; legend items toggle series and the scale refits. ← → scrubs when focused.</p>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={() => setStep((s) => s + 1)}>
            <Shuffle /> Shuffle data
          </Button>
          <Button variant="outline" size="sm" onClick={() => setKey((k) => k + 1)}>
            <RotateCcw /> Replay
          </Button>
        </div>
      </div>
    </div>
  )
}
