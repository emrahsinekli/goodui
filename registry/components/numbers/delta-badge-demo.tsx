"use client"

import * as React from "react"
import { ArrowLeftRight, RefreshCw } from "lucide-react"
import { Button } from "@/components/ui/button"
import { DeltaBadge } from "@/registry/components/numbers/delta-badge"

type Row = { label: string; value: string; delta: number; goodWhen?: "up" | "down" }

const ROWS: Row[] = [
  { label: "Revenue", value: "$48,295", delta: 12.4 },
  { label: "Bookings", value: "1,284", delta: 4.1 },
  { label: "Cancellations", value: "38", delta: -3.2, goodWhen: "down" },
  { label: "Avg. ticket", value: "$76.10", delta: -1.8 },
]

const random = () => Math.round((Math.random() * 30 - 12) * 10) / 10

export default function DeltaBadgeDemo() {
  const [rows, setRows] = React.useState(ROWS)

  return (
    <div className="flex w-full max-w-md flex-col items-center gap-6">
      <div className="w-full divide-y rounded-xl border bg-card">
        <div className="flex items-center justify-between px-4 py-3 text-xs text-muted-foreground">
          <span>This week vs last week</span>
          <span>Change</span>
        </div>
        {rows.map((r) => (
          <div key={r.label} className="flex items-center justify-between gap-3 px-4 py-3">
            <div>
              <div className="text-sm font-medium">{r.label}</div>
              <div className="text-xs text-muted-foreground tabular-nums">{r.value}</div>
            </div>
            <DeltaBadge value={r.delta} goodWhen={r.goodWhen} />
          </div>
        ))}
      </div>
      <div className="flex flex-wrap items-center justify-center gap-2">
        <DeltaBadge value={rows[0].delta} variant="solid" size="sm" />
        <DeltaBadge value={rows[2].delta} goodWhen="down" variant="outline" size="sm" />
        <DeltaBadge value={0} variant="soft" size="sm" />
      </div>
      <div className="flex flex-wrap justify-center gap-2">
        <Button variant="outline" size="sm" onClick={() => setRows((rs) => rs.map((r) => ({ ...r, delta: -r.delta })))}>
          <ArrowLeftRight /> Flip signs
        </Button>
        <Button size="sm" onClick={() => setRows((rs) => rs.map((r) => ({ ...r, delta: random() })))}>
          <RefreshCw /> Refresh
        </Button>
      </div>
    </div>
  )
}
