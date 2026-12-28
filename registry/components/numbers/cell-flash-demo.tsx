"use client"

import * as React from "react"
import { Zap } from "lucide-react"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { CellFlash } from "@/registry/components/numbers/cell-flash"

type Staff = { name: string; role: string; bookings: number; revenue: number; status: "Busy" | "Free" | "Break" }

const STAFF: Staff[] = [
  { name: "Maya Chen", role: "Senior stylist", bookings: 9, revenue: 1240, status: "Busy" },
  { name: "Diego Alvarez", role: "Barber", bookings: 12, revenue: 685, status: "Free" },
  { name: "Priya Nair", role: "Colorist", bookings: 6, revenue: 1510, status: "Busy" },
  { name: "Sam Okafor", role: "Nail tech", bookings: 8, revenue: 420, status: "Break" },
  { name: "Lena Fischer", role: "Esthetician", bookings: 5, revenue: 760, status: "Free" },
]
const STATUSES: Staff["status"][] = ["Busy", "Free", "Break"]
const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 })

function tick(rows: Staff[]): Staff[] {
  const touched = new Set([Math.floor(Math.random() * rows.length), Math.floor(Math.random() * rows.length)])
  return rows.map((r, i) => {
    if (!touched.has(i)) return r
    const refund = Math.random() < 0.22
    const amount = Math.round(35 + Math.random() * 140)
    return {
      ...r,
      bookings: refund ? Math.max(0, r.bookings - 1) : r.bookings + (Math.random() < 0.6 ? 1 : 0),
      revenue: refund ? Math.max(0, r.revenue - amount) : r.revenue + amount,
      status: Math.random() < 0.3 ? STATUSES[Math.floor(Math.random() * STATUSES.length)] : r.status,
    }
  })
}

export default function CellFlashDemo() {
  const [rows, setRows] = React.useState(STAFF)
  const [live, setLive] = React.useState(true)

  React.useEffect(() => {
    if (!live) return
    const id = window.setInterval(() => setRows(tick), 1400)
    return () => window.clearInterval(id)
  }, [live])

  const total = rows.reduce((s, r) => s + r.revenue, 0)

  return (
    <div className="flex w-full max-w-2xl flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="text-sm font-semibold">Today by staff</div>
          <div className="text-xs text-muted-foreground">
            Total{" "}
            <CellFlash value={total} className="font-medium text-foreground">
              {usd.format(total)}
            </CellFlash>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <Switch id="cell-flash-live" checked={live} onCheckedChange={(v) => setLive(v)} />
            <Label htmlFor="cell-flash-live" className="text-sm">
              Simulate live
            </Label>
          </div>
          <Button variant="outline" size="sm" onClick={() => setRows(tick)}>
            <Zap /> Tick
          </Button>
        </div>
      </div>
      <div className="overflow-hidden rounded-xl border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Staff</TableHead>
              <TableHead className="hidden sm:table-cell">Status</TableHead>
              <TableHead className="text-end">Bookings</TableHead>
              <TableHead className="pe-6 text-end">Revenue</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map((r) => (
              <TableRow key={r.name}>
                <TableCell>
                  <div className="flex items-center gap-2.5">
                    <Avatar className="size-7">
                      <AvatarFallback className="text-[11px] text-foreground/75">
                        {r.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div className="min-w-0">
                      <div className="truncate text-sm font-medium">{r.name}</div>
                      <div className="truncate text-xs text-muted-foreground">{r.role}</div>
                    </div>
                  </div>
                </TableCell>
                <TableCell className="hidden sm:table-cell">
                  <CellFlash value={r.status} className="text-sm">
                    {r.status}
                  </CellFlash>
                </TableCell>
                <TableCell className="text-end">
                  <CellFlash value={r.bookings}>{r.bookings}</CellFlash>
                </TableCell>
                <TableCell className="pe-6 text-end font-medium">
                  <CellFlash value={r.revenue}>{usd.format(r.revenue)}</CellFlash>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
