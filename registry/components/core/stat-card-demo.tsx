"use client"

import * as React from "react"
import { CalendarCheck, CalendarPlus, DollarSign, RotateCcw, Star, Undo2, UserX, Users, Zap } from "lucide-react"
import { StatCard, type StatCardVariant } from "@/registry/components/core/stat-card"

const REVENUE = [18, 22, 19, 27, 25, 31, 29, 36, 34, 41, 39].map((k) => k * 1000)
const BOOKINGS = [42, 51, 47, 58, 61, 55, 70, 66, 74, 79, 72, 88]
const NOSHOW = [6.1, 5.8, 5.9, 5.2, 4.9, 4.4, 4.6, 4.1, 3.8, 3.6, 3.4, 3.2]
const VARIANTS: StatCardVariant[] = ["plain", "outline", "soft", "gradient", "glass", "neo", "split"]
const TONES = ["primary", "neutral", "success", "warning", "danger", "info"] as const

export default function StatCardDemo() {
  const [run, setRun] = React.useState(0)
  const [loading, setLoading] = React.useState(false)
  const [revenue, setRevenue] = React.useState(48210)
  const [bookings, setBookings] = React.useState(1284)
  const [change, setChange] = React.useState(12.4)

  const book = () => {
    setRevenue((r) => r + 85)
    setBookings((b) => b + 1)
    setChange((c) => Math.round((c + 2.1) * 10) / 10)
  }
  const refund = () => {
    setRevenue((r) => r - 3200)
    setChange((c) => (c > 0 ? -4.2 : Math.round((c - 1.6) * 10) / 10))
  }
  const reload = () => {
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      setRun((r) => r + 1)
    }, 1100)
  }

  return (
    <div className="flex w-full max-w-5xl flex-col gap-8">
      {/* Realistic KPI row for a booking business */}
      <section className="flex flex-col gap-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="text-sm font-semibold">October overview</p>
            <p className="text-xs text-muted-foreground">Fade & Co. · 3 locations</p>
          </div>
          <div className="flex gap-2">
            <button type="button" onClick={book} className="pc-press inline-flex h-8 items-center gap-1.5 rounded-md bg-primary px-3 text-xs font-medium text-primary-foreground hover:bg-primary/90">
              <CalendarPlus className="size-3.5" /> Simulate booking
            </button>
            <button type="button" onClick={refund} className="pc-press inline-flex h-8 items-center gap-1.5 rounded-md border bg-card px-3 text-xs font-medium hover:bg-muted">
              <Undo2 className="size-3.5" /> Simulate refund
            </button>
            <button type="button" onClick={reload} className="pc-press inline-flex h-8 items-center gap-1.5 rounded-md border bg-card px-3 text-xs font-medium hover:bg-muted">
              <RotateCcw className="size-3.5" /> Reload
            </button>
          </div>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4" key={run}>
          <StatCard
            label="Revenue"
            value={revenue}
            prefix="$"
            delta={change}
            deltaLabel="vs Sep"
            data={[...REVENUE, revenue]}
            chart="area"
            icon={<DollarSign />}
            scrub
            loading={loading}
            shadow="sm"
          />
          <StatCard
            label="Bookings"
            value={bookings}
            delta={8.1}
            deltaLabel="vs Sep"
            data={BOOKINGS}
            chart="bars"
            tone="info"
            icon={<CalendarCheck />}
            numberFlow
            loading={loading}
            shadow="sm"
          />
          <StatCard
            label="No-show rate"
            value={3.2}
            suffix="%"
            delta={-1.4}
            deltaSuffix="pt"
            invertDelta
            deltaLabel="reminders on"
            data={NOSHOW}
            chart="line"
            tone="success"
            icon={<UserX />}
            loading={loading}
            shadow="sm"
          />
          <StatCard
            label="Avg. rating"
            value={4.9}
            suffix=" / 5"
            delta={0}
            deltaLabel="312 reviews"
            tone="warning"
            icon={<Star />}
            footer="Top 5% of salons in Austin"
            loading={loading}
            shadow="sm"
          />
        </div>
      </section>

      {/* Variant gallery */}
      <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {VARIANTS.map((v) => (
          <div
            key={v + run}
            className={
              v === "glass"
                ? "flex flex-col gap-2 rounded-2xl bg-muted bg-[radial-gradient(at_20%_20%,#f472b6_0,transparent_45%),radial-gradient(at_80%_30%,#60a5fa_0,transparent_45%),radial-gradient(at_50%_90%,#facc15_0,transparent_50%)] p-3"
                : "flex flex-col gap-2 p-3"
            }
          >
            <span className={v === "glass" ? "font-mono text-[11px] text-foreground/80" : "font-mono text-[11px] text-muted-foreground"}>variant=&quot;{v}&quot;</span>
            <StatCard
              variant={v}
              size="sm"
              tone={v === "gradient" ? "info" : v === "neo" ? "warning" : "primary"}
              label="New clients"
              value={186}
              delta={v === "neo" ? -2.3 : 14}
              data="12,15,13,18,17,21,24,22,27"
              chart={v === "split" ? "bars" : "line"}
              icon={<Users />}
            />
          </div>
        ))}
        <div className="flex flex-col gap-2 p-3">
          <span className="font-mono text-[11px] text-muted-foreground">size=&quot;lg&quot; shadow=&quot;glow&quot;</span>
          <StatCard
            variant="gradient"
            shadow="glow"
            shape="round"
            tone="primary"
            label="Deposits collected"
            value={9320}
            prefix="$"
            compact
            delta={31}
            icon={<Zap />}
            interactive
          />
        </div>
      </section>

      {/* Tones */}
      <section className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
        {TONES.map((t, i) => (
          <StatCard key={t + run} variant="soft" tone={t} size="sm" label={t} value={[72, 64, 91, 38, 12, 57][i]} suffix="%" data={[3, 5, 4, 6, 5, 7, 6, 8].map((n) => n + i)} chart="area" />
        ))}
      </section>
    </div>
  )
}
