"use client"

import * as React from "react"
import { RotateCcw } from "lucide-react"
import { Button } from "@/components/ui/button"
import { TimelineChart } from "@/registry/components/charts/timeline-chart"

const LAUNCH = [
  { label: "Booking flow redesign", start: "2026-10-20", end: "2026-11-03", progress: 1, group: "Product" },
  { label: "Deposit payments", start: "2026-10-29", end: "2026-11-12", progress: 0.55, group: "Product" },
  { label: "Waitlist & reminders", start: "2026-11-09", end: "2026-11-24", progress: 0.1, group: "Product" },
  { label: "Launch", start: "2026-11-26", milestone: true, group: "Product" },
  { label: "Landing page", start: "2026-10-26", end: "2026-11-06", progress: 0.8, group: "Marketing" },
  { label: "Email sequence", start: "2026-11-04", end: "2026-11-18", progress: 0.2, group: "Marketing" },
  { label: "Partner outreach", start: "2026-11-10", end: "2026-11-28", group: "Marketing" },
]
const SPRINT = [
  { label: "Stripe webhooks", start: "2026-11-02", end: "2026-11-04", progress: 0.7 },
  { label: "Refund flow", start: "2026-11-04", end: "2026-11-06", progress: 0.2 },
  { label: "QA pass", start: "2026-11-06", end: "2026-11-07" },
  { label: "Release 2.4", start: "2026-11-08", milestone: true },
]

export default function TimelineChartDemo() {
  const [key, setKey] = React.useState(0)
  return (
    <div className="flex w-full max-w-3xl flex-col gap-5">
      <div className="rounded-xl border bg-card p-5">
        <div className="mb-3 text-sm font-medium">Launch plan</div>
        <TimelineChart key={`a${key}`} title="Launch plan" rows={LAUNCH} from="2026-10-19" to="2026-11-30" today="2026-11-03" />
      </div>
      <div className="rounded-xl border bg-card p-5">
        <div className="mb-3 text-sm font-medium">This week</div>
        <TimelineChart key={`b${key}`} title="This week" rows={SPRINT} from="2026-11-02" to="2026-11-09" today="2026-11-03" rowHeight={32} labelWidth={112} />
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs text-muted-foreground">Bars grow from their start date; hover one for its dates and length. ↑ ↓ walk the rows when focused.</p>
        <Button variant="outline" size="sm" onClick={() => setKey((k) => k + 1)}>
          <RotateCcw /> Replay
        </Button>
      </div>
    </div>
  )
}
