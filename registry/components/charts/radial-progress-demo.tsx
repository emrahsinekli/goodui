"use client"

import * as React from "react"
import { CalendarPlus, RotateCcw } from "lucide-react"
import { Button } from "@/components/ui/button"
import { RadialProgress } from "@/registry/components/charts/radial-progress"

export default function RadialProgressDemo() {
  const [key, setKey] = React.useState(0)
  const [bookings, setBookings] = React.useState(29)
  const [revenue, setRevenue] = React.useState(2140)
  const [reviews, setReviews] = React.useState(6)
  const usd = (v: number, max: number) => `$${v.toLocaleString("en-US")} / $${max.toLocaleString("en-US")}`

  const addBooking = () => {
    setBookings((b) => Math.min(40, b + 1))
    setRevenue((r) => Math.min(3000, r + 85))
    if (bookings % 3 === 0) setReviews((r) => Math.min(10, r + 1))
  }

  return (
    <div className="flex w-full max-w-3xl flex-col gap-5">
      <div className="rounded-xl border bg-card p-5">
        <div className="mb-3 text-sm font-medium">Today&apos;s goals</div>
        <RadialProgress
          key={`a${key}`}
          title="Today"
          size={180}
          thickness={14}
          rings={[
            { label: "Bookings", value: bookings, max: 40 },
            { label: "Revenue", value: revenue, max: 3000, formatValue: usd },
            { label: "Reviews", value: reviews, max: 10 },
          ]}
        />
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="flex flex-col items-center gap-2 rounded-xl border bg-card p-4">
          <RadialProgress key={`b${key}`} rings={[{ label: "Monthly target", value: 78, color: "var(--chart-2)" }]} size={112} thickness={10} legend="none" />
          <span className="text-xs text-muted-foreground">Monthly target</span>
        </div>
        <div className="flex flex-col items-center gap-2 rounded-xl border bg-card p-4">
          <RadialProgress key={`c${key}`} rings={[{ label: "Chair utilization", value: 62, color: "var(--chart-3)" }]} size={112} thickness={10} legend="none" />
          <span className="text-xs text-muted-foreground">Chair utilization</span>
        </div>
        <div className="flex flex-col items-center gap-2 rounded-xl border bg-card p-4">
          <RadialProgress key={`d${key}`} rings={[{ label: "Rebooking rate", value: 41, color: "var(--chart-4)" }]} size={112} thickness={10} legend="none" />
          <span className="text-xs text-muted-foreground">Rebooking rate</span>
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs text-muted-foreground">Hover a ring or its legend row to read it in the middle; ← → cycles rings when focused.</p>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={addBooking}>
            <CalendarPlus /> Add booking
          </Button>
          <Button variant="outline" size="sm" onClick={() => setKey((k) => k + 1)}>
            <RotateCcw /> Replay
          </Button>
        </div>
      </div>
    </div>
  )
}
