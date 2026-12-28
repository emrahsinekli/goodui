"use client"

import * as React from "react"
import { RotateCcw } from "lucide-react"
import { Button } from "@/components/ui/button"
import { LineChart } from "@/registry/components/charts/line-chart"

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
const THIS_YEAR = [412, 438, 471, 455, 502, 548, 561, 539, 590, 628, 655, 690]
const LAST_YEAR = [368, 372, 401, 395, 430, 462, 478, 470, 495, 520, 541, 560]

const WEEKS = ["W36", "W37", "W38", "W39", "W40", "W41", "W42", "W43", "W44"]
const RESPONSE = [
  { key: "whatsapp", label: "WhatsApp", data: [14, 12, 11, 9, 8, 9, 7, 6, 6] },
  { key: "email", label: "Email", data: [96, 88, 91, 74, 70, 66, 61, 58, 52] },
  { key: "phone", label: "Phone", data: [3, 3, 4, 3, 2, 3, 2, 2, 2] },
]

export default function LineChartDemo() {
  const [key, setKey] = React.useState(0)
  return (
    <div className="flex w-full max-w-3xl flex-col gap-5">
      <div className="rounded-xl border bg-card p-5">
        <div className="mb-3 flex items-baseline justify-between gap-3">
          <div>
            <div className="text-sm font-medium">Bookings per month</div>
            <div className="text-xs text-muted-foreground">This year vs last year, last three months projected</div>
          </div>
        </div>
        <LineChart
          key={`a${key}`}
          title="Bookings per month"
          categories={MONTHS}
          series={[
            { key: "this", label: "This year", data: THIS_YEAR },
            { key: "last", label: "Last year", data: LAST_YEAR },
          ]}
          forecastFrom={9}
          height={240}
        />
      </div>
      <div className="rounded-xl border bg-card p-5">
        <div className="mb-3">
          <div className="text-sm font-medium">First response time</div>
          <div className="text-xs text-muted-foreground">Minutes, by channel. Click a legend item to hide it; the scale refits.</div>
        </div>
        <LineChart key={`b${key}`} title="First response time" categories={WEEKS} series={RESPONSE} baseline="auto" legend="top" height={200} formatValue={(v) => `${v} min`} curve="linear" />
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs text-muted-foreground">Hover for every series at that month; ← → moves the crosshair when the chart is focused.</p>
        <Button variant="outline" size="sm" onClick={() => setKey((k) => k + 1)}>
          <RotateCcw /> Replay
        </Button>
      </div>
    </div>
  )
}
