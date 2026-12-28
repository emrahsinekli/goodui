"use client"

import * as React from "react"
import { CalendarDays, CalendarRange, Calendar, Clock } from "lucide-react"
import { TabsIndicator } from "@/registry/components/navigation/tabs-indicator"
import { NumberFlow } from "@/registry/components/numbers/number-flow"
import { cn } from "@/lib/utils"

type Booking = { time: string; client: string; service: string; staff: string; status: "Confirmed" | "Pending" | "Done" | "Cancelled" }

const BOOKINGS: Record<string, Booking[]> = {
  upcoming: [
    { time: "Today 09:30", client: "Maya Chen", service: "Balayage & toner", staff: "Lena", status: "Confirmed" },
    { time: "Today 11:00", client: "Jonas Weber", service: "Men's cut", staff: "Arif", status: "Confirmed" },
    { time: "Today 14:15", client: "Priya Nair", service: "Gel manicure", staff: "Sofia", status: "Confirmed" },
    { time: "Tomorrow 10:00", client: "Lucas Martin", service: "Beard trim", staff: "Arif", status: "Confirmed" },
  ],
  pending: [
    { time: "Thu 16:30", client: "Hannah Okafor", service: "Keratin treatment", staff: "Lena", status: "Pending" },
    { time: "Fri 12:00", client: "Tom Becker", service: "Colour consultation", staff: "Sofia", status: "Pending" },
  ],
  past: [
    { time: "Mon 15:00", client: "Elif Yilmaz", service: "Blow-dry", staff: "Lena", status: "Done" },
    { time: "Mon 10:30", client: "Noah Fischer", service: "Men's cut", staff: "Arif", status: "Done" },
    { time: "Sat 13:00", client: "Aisha Rahman", service: "Brow lamination", staff: "Sofia", status: "Done" },
  ],
  cancelled: [{ time: "Sun 11:30", client: "Oliver Brown", service: "Highlights", staff: "Lena", status: "Cancelled" }],
}

const STATUS: Record<Booking["status"], string> = {
  Confirmed: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400",
  Pending: "bg-amber-500/10 text-amber-700 dark:text-amber-400",
  Done: "bg-muted text-foreground/75",
  Cancelled: "bg-rose-500/10 text-rose-700 dark:text-rose-400",
}

function BookingRows({ rows }: { rows: Booking[] }) {
  return (
    <ul className="divide-y">
      {rows.map((b) => (
        <li key={b.client + b.time} className="flex items-center gap-3 py-2.5">
          <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-muted text-xs font-semibold">
            {b.client.split(" ").map((p) => p[0]).join("")}
          </div>
          <div className="min-w-0 flex-1">
            <div className="truncate text-sm font-medium">{b.client}</div>
            <div className="truncate text-xs text-muted-foreground">
              {b.service} · with {b.staff}
            </div>
          </div>
          <div className="hidden items-center gap-1 text-xs text-muted-foreground sm:flex">
            <Clock className="size-3.5" /> {b.time}
          </div>
          <span className={cn("rounded-full px-2 py-0.5 text-[11px] font-medium", STATUS[b.status])}>{b.status}</span>
        </li>
      ))}
    </ul>
  )
}

const REVENUE: Record<string, { total: number; delta: string; bars: number[] }> = {
  day: { total: 1840, delta: "+12%", bars: [20, 35, 60, 80, 55, 90, 70, 40] },
  week: { total: 11295, delta: "+8%", bars: [55, 62, 48, 75, 88, 96, 40] },
  month: { total: 46380, delta: "+21%", bars: [40, 52, 61, 58, 70, 66, 74, 81, 77, 90, 85, 95] },
  year: { total: 512940, delta: "+34%", bars: [30, 34, 41, 45, 52, 50, 58, 63, 69, 74, 82, 88] },
}

function RevenuePanel({ range }: { range: string }) {
  const r = REVENUE[range]
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-end gap-2">
        <NumberFlow value={r.total} format={{ style: "currency", currency: "USD", maximumFractionDigits: 0 }} className="text-2xl font-semibold tracking-tight" />
        <span className="mb-1 text-xs font-medium text-emerald-700 dark:text-emerald-400">{r.delta}</span>
      </div>
      <div className="flex h-20 items-end gap-1">
        {r.bars.map((h, i) => (
          <div key={i} className="flex-1 rounded-sm bg-[var(--chart-1)]" style={{ height: `${h}%`, opacity: 0.35 + (h / 100) * 0.65 }} />
        ))}
      </div>
    </div>
  )
}

function DayView() {
  return (
    <div className="grid gap-1.5">
      {[
        ["09:00", "Maya Chen · Balayage", "bg-sky-500/15 text-sky-800 dark:text-sky-300"],
        ["11:00", "Jonas Weber · Cut", "bg-violet-500/15 text-violet-800 dark:text-violet-300"],
        ["14:15", "Priya Nair · Manicure", "bg-emerald-500/15 text-emerald-800 dark:text-emerald-300"],
      ].map(([t, label, c]) => (
        <div key={t} className="flex items-center gap-2 text-xs">
          <span className="w-10 shrink-0 text-muted-foreground tabular-nums">{t}</span>
          <span className={cn("flex-1 truncate rounded-md px-2 py-1.5 font-medium", c)}>{label}</span>
        </div>
      ))}
    </div>
  )
}

function WeekView() {
  const load = [3, 5, 2, 6, 4, 7, 1]
  return (
    <div className="grid grid-cols-7 gap-1 text-center text-[11px]">
      {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => (
        <div key={i} className="flex flex-col gap-1">
          <span className="text-muted-foreground">{d}</span>
          <div className="flex h-16 flex-col justify-end gap-0.5 rounded-md bg-muted/60 p-0.5">
            {Array.from({ length: load[i] }).map((_, j) => (
              <span key={j} className="h-1.5 rounded-sm bg-primary/70" />
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

function MonthView() {
  const busy = new Set([2, 3, 7, 9, 10, 14, 16, 17, 21, 23, 24, 28])
  return (
    <div className="grid grid-cols-7 gap-1 text-center text-[11px] tabular-nums">
      {Array.from({ length: 28 }).map((_, i) => (
        <span key={i} className={cn("rounded-md py-1", busy.has(i) ? "bg-primary text-primary-foreground" : "bg-muted/60 text-foreground/70")}>
          {i + 1}
        </span>
      ))}
    </div>
  )
}

export default function TabsIndicatorDemo() {
  const [range, setRange] = React.useState("week")
  return (
    <div className="flex w-full max-w-3xl flex-col gap-4">
      <div className="rounded-xl border bg-card p-4 text-card-foreground shadow-sm">
        <div className="mb-2 text-sm font-semibold">Bookings</div>
        <TabsIndicator
          listLabel="Booking status"
          defaultValue="upcoming"
          items={[
            { value: "upcoming", label: "Upcoming", badge: 4, content: <BookingRows rows={BOOKINGS.upcoming} /> },
            { value: "pending", label: "Pending", badge: 2, content: <BookingRows rows={BOOKINGS.pending} /> },
            { value: "past", label: "Past", content: <BookingRows rows={BOOKINGS.past} /> },
            { value: "cancelled", label: "Cancelled", content: <BookingRows rows={BOOKINGS.cancelled} /> },
          ]}
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border bg-card p-4 text-card-foreground shadow-sm">
          <div className="mb-3 text-sm font-semibold">Revenue</div>
          <TabsIndicator
            variant="pill"
            listLabel="Revenue range"
            value={range}
            onValueChange={setRange}
            items={[
              { value: "day", label: "Day" },
              { value: "week", label: "Week" },
              { value: "month", label: "Month" },
              { value: "year", label: "Year" },
            ]}
          />
          <div className="mt-4">
            <RevenuePanel range={range} />
          </div>
        </div>

        <div className="rounded-xl border bg-card p-4 text-card-foreground shadow-sm">
          <div className="mb-3 text-sm font-semibold">Calendar view</div>
          <TabsIndicator
            variant="segmented"
            fullWidth
            listLabel="Calendar view"
            defaultValue="day"
            items={[
              { value: "day", label: "Day", icon: CalendarDays, content: <DayView /> },
              { value: "week", label: "Week", icon: CalendarRange, content: <WeekView /> },
              { value: "month", label: "Month", icon: Calendar, content: <MonthView /> },
            ]}
          />
        </div>
      </div>
    </div>
  )
}
