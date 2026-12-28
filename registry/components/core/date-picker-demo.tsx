"use client"

import * as React from "react"
import { DatePicker, type DatePickerVariant, type DateRange } from "@/registry/components/core/date-picker"

const VARIANTS: DatePickerVariant[] = ["outline", "filled", "ghost", "underline", "pill", "neo"]
const TONES = ["primary", "neutral", "success", "warning", "danger", "info"] as const

const day = (base: Date, n: number) => new Date(base.getFullYear(), base.getMonth(), base.getDate() + n)

// Deterministic fake revenue per day (no randomness), so the report total follows the picked range.
const revenueOn = (d: Date) => 380 + ((d.getDate() * 37 + d.getMonth() * 11) % 9) * 85 + (d.getDay() === 6 ? 420 : d.getDay() === 0 ? -250 : 0)

export default function DatePickerDemo() {
  // "Today" only exists in the browser; everything relative to it is set after mount.
  const [today, setToday] = React.useState<Date | null>(null)
  React.useEffect(() => {
    const t = new Date()
    setToday(new Date(t.getFullYear(), t.getMonth(), t.getDate()))
  }, [])

  const [appointment, setAppointment] = React.useState<Date | null>(null)
  const [report, setReport] = React.useState<DateRange | null>(null)
  const [daysOff, setDaysOff] = React.useState<Date[]>([])
  const [stay, setStay] = React.useState<DateRange | null>(null)

  const booked = React.useMemo(() => (today ? [1, 2, 5, 9, 12, 13].map((n) => day(today, n)) : []), [today])
  const fmt = (d: Date) => d.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" })
  const total = React.useMemo(() => {
    if (!report?.to) return null
    let sum = 0
    let n = 0
    for (let d = report.from; d <= report.to; d = day(d, 1)) {
      sum += revenueOn(d)
      n++
    }
    return { sum, n }
  }, [report])
  const nights = stay?.to ? Math.round((stay.to.getTime() - stay.from.getTime()) / 86400000) : 0

  return (
    <div className="flex w-full max-w-4xl flex-col gap-8">
      {/* Booking: single + time, booked days, closed Sundays, nothing in the past */}
      <section className="grid gap-4 rounded-xl border bg-card p-5 md:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="dp-appt" className="text-sm font-medium">
            Appointment
          </label>
          <DatePicker id="dp-appt" className="w-full" time minuteStep={30} min={today ?? undefined} booked={booked} disabledWeekdays={[0]} presets clearable value={appointment} onValueChange={setAppointment} />
          <span className="text-xs text-muted-foreground">Closed Sundays · struck-through days are fully booked · type a date like 11/24/2026 2:30 pm</span>
        </div>
        <div className="flex flex-col justify-center gap-1 rounded-lg bg-muted/60 p-4 text-sm" aria-live="polite">
          {appointment ? (
            <>
              <span className="font-medium">Balayage with Maya</span>
              <span className="text-muted-foreground">
                {fmt(appointment)} at {appointment.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" })}
              </span>
            </>
          ) : (
            <span className="text-muted-foreground">Pick a day and time to see the booking summary.</span>
          )}
        </div>
      </section>

      {/* Billing: range with presets, two months side by side */}
      <section className="flex flex-col gap-3 rounded-xl border bg-card p-5">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div className="flex flex-col gap-1.5">
            <span className="text-sm font-medium">Revenue report</span>
            <DatePicker mode="range" presets variant="filled" tone="info" selection="soft" max={today ?? undefined} value={report} onValueChange={setReport} className="w-80" aria-label="Report period" />
          </div>
          <div className="text-end" aria-live="polite">
            <div className="text-2xl font-semibold tabular-nums">{total ? `$${total.sum.toLocaleString("en-US")}` : "—"}</div>
            <div className="text-xs text-muted-foreground">{total ? `${total.n} days · $${Math.round(total.sum / total.n)} per day` : "Pick a period or a preset"}</div>
          </div>
        </div>
      </section>

      {/* Scheduling: inline calendars */}
      <section className="flex flex-wrap items-start justify-center gap-4">
        <div className="flex flex-col gap-2">
          <span className="text-sm font-medium">Studio stay · {nights ? `${nights} night${nights > 1 ? "s" : ""}` : "pick check-in and check-out"}</span>
          <DatePicker inline mode="range" months={1} weekNumbers booked={booked} min={today ?? undefined} value={stay} onValueChange={setStay} tone="success" shape="rounded" aria-label="Stay dates" />
        </div>
        <div className="flex flex-col gap-2">
          <span className="text-sm font-medium">Team days off · {daysOff.length} picked</span>
          <DatePicker inline mode="multiple" disabledWeekdays={[0, 6]} value={daysOff} onValueChange={setDaysOff} tone="warning" selection="ring" shape="square" size="sm" variant="neo" animation="fade" aria-label="Days off" />
        </div>
      </section>

      {/* Variant gallery */}
      <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {VARIANTS.map((v) => (
          <div key={v} className="flex flex-col gap-2 rounded-xl border bg-card p-4">
            <span className="font-mono text-[11px] text-muted-foreground">variant=&quot;{v}&quot;</span>
            <DatePicker
              variant={v}
              defaultValue={v === "outline" ? new Date(2026, 10, 18) : null}
              animation={v === "neo" ? "scale" : v === "pill" ? "fade" : "slide"}
              tone={v === "neo" ? "warning" : "primary"}
              selection={v === "ghost" ? "ring" : v === "pill" ? "soft" : "solid"}
              className="w-full"
              aria-label={`Due date (${v})`}
            />
          </div>
        ))}
      </section>

      {/* Tones and locales: the typed format and first weekday follow the locale */}
      <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {TONES.map((t, i) => {
          const locale = ["en-US", "en-GB", "de-DE", "fr-FR", "ja-JP", "tr-TR"][i]!
          return (
            <div key={t} className="flex flex-col gap-1.5">
              <span className="font-mono text-[11px] text-muted-foreground">
                {t} · {locale}
              </span>
              <DatePicker tone={t} size="sm" locale={locale} defaultValue={new Date(2026, 11, 3)} className="w-full" aria-label={`Invoice date (${locale})`} />
            </div>
          )
        })}
      </section>
    </div>
  )
}
