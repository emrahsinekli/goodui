"use client"

import * as React from "react"
import { Pause, Play, RotateCcw } from "lucide-react"
import { Button } from "@/components/ui/button"
import { KpiTrend, KpiTrendGroup } from "@/registry/components/charts/kpi-trend"

const DAYS = Array.from({ length: 14 }, (_, i) => `Oct ${18 + i}`)
const START = {
  revenue: [2240, 2610, 2380, 2950, 3080, 3460, 3720, 3310, 3590, 3880, 4120, 3950, 4310, 4480],
  bookings: [38, 41, 36, 44, 47, 52, 55, 49, 53, 58, 61, 57, 63, 66],
  noShow: [6.2, 5.8, 6.4, 5.1, 4.9, 4.4, 4.6, 4.1, 3.9, 4.2, 3.8, 3.6, 3.4, 3.1],
  ticket: [58.9, 63.7, 66.1, 67.0, 65.5, 66.5, 67.6, 67.6, 67.7, 66.9, 67.5, 69.3, 68.4, 67.9],
}

export default function KpiTrendDemo() {
  const [key, setKey] = React.useState(0)
  const [live, setLive] = React.useState(false)
  const [data, setData] = React.useState(START)
  const [labels, setLabels] = React.useState(DAYS)

  React.useEffect(() => {
    if (!live) return
    const id = window.setInterval(() => {
      setData((d) => {
        const bump = (arr: number[], spread: number, min: number, decimals = 0) => {
          const last = arr[arr.length - 1] ?? 0
          const next = Math.max(min, last + (Math.random() - 0.45) * spread)
          return [...arr.slice(1), Number(next.toFixed(decimals))]
        }
        return { revenue: bump(d.revenue, 900, 1500), bookings: bump(d.bookings, 12, 20), noShow: bump(d.noShow, 1.2, 1, 1), ticket: bump(d.ticket, 6, 40, 1) }
      })
      setLabels((l) => [...l.slice(1), `Nov ${(Number((l[l.length - 1] ?? "Nov 1").split(" ")[1]) % 30) + 1}`])
    }, 1600)
    return () => window.clearInterval(id)
  }, [live])

  const last = (arr: number[]) => arr[arr.length - 1] ?? 0
  const delta = (arr: number[]) => {
    const a = arr[arr.length - 8] ?? 1
    return ((last(arr) - a) / a) * 100
  }
  const usd = { style: "currency", currency: "USD", maximumFractionDigits: 0 } as const

  return (
    <div className="flex w-full max-w-4xl flex-col gap-5">
      <KpiTrendGroup key={`g${key}`} columns={4}>
        <KpiTrend label="Revenue" value={last(data.revenue)} format={usd} delta={delta(data.revenue)} deltaLabel="vs last week" data={data.revenue} pointLabels={labels} />
        <KpiTrend label="Bookings" value={last(data.bookings)} delta={delta(data.bookings)} deltaLabel="vs last week" data={data.bookings} pointLabels={labels} color="var(--chart-2)" />
        <KpiTrend label="No-show rate" value={last(data.noShow)} suffix="%" format={{ minimumFractionDigits: 1, maximumFractionDigits: 1 }} delta={delta(data.noShow)} invertDelta deltaLabel="vs last week" data={data.noShow} pointLabels={labels} color="var(--chart-5)" />
        <KpiTrend label="Average ticket" value={last(data.ticket)} format={{ style: "currency", currency: "USD", minimumFractionDigits: 2 }} delta={delta(data.ticket)} deltaLabel="vs last week" data={data.ticket} pointLabels={labels} color="var(--chart-4)" />
      </KpiTrendGroup>
      <div className="grid gap-4 sm:grid-cols-[1.4fr_1fr]">
        <KpiTrend key={`r${key}`} label="Monthly recurring revenue" value={48210} format={usd} delta={12.4} deltaLabel="vs September" data={[31, 33, 36, 35, 39, 42, 44, 43, 46, 48]} layout="row" size="lg" interactive />
        <div className="grid gap-3">
          <KpiTrend key={`s1${key}`} label="Active clients" value={1284} delta={3.1} size="sm" data={[1180, 1194, 1210, 1226, 1238, 1251, 1262, 1284]} layout="row" />
          <KpiTrend key={`s2${key}`} label="Churned this month" value={17} delta={-22} invertDelta size="sm" data={[29, 26, 24, 22, 23, 20, 19, 17]} color="var(--chart-2)" layout="row" />
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs text-muted-foreground">Numbers roll in on view and on every change; the delta badge pulses when it moves. Turn on Live to stream new points.</p>
        <div className="flex gap-2">
          <Button variant={live ? "default" : "outline"} size="sm" onClick={() => setLive((v) => !v)} aria-pressed={live}>
            {live ? <Pause /> : <Play />} {live ? "Pause" : "Live"}
          </Button>
          <Button variant="outline" size="sm" onClick={() => setKey((k) => k + 1)}>
            <RotateCcw /> Replay
          </Button>
        </div>
      </div>
    </div>
  )
}
