"use client"

import * as React from "react"
import { RotateCcw } from "lucide-react"
import { Heading, type HeadingAnimation, type HeadingFont, type HeadingTone, type HeadingTreatment } from "@/registry/components/core/heading"

const TREATMENTS: { t: HeadingTreatment; text: string; tone?: HeadingTone }[] = [
  { t: "plain", text: "Every booking, one calendar" },
  { t: "tinted", text: "Every booking, one calendar", tone: "info" },
  { t: "gradient", text: "Every booking, one calendar", tone: "info" },
  { t: "muted-tail", text: "Fewer no-shows. More five-star reviews." },
  { t: "outline", text: "Fill every *empty slot*", tone: "neutral" },
  { t: "highlight", text: "Fill every *empty slot*", tone: "warning" },
  { t: "underline-squiggle", text: "Get paid *before* the visit", tone: "info" },
  { t: "shimmer", text: "Your week, already booked" },
]
const FONTS: HeadingFont[] = ["sans", "serif", "mono", "display"]
const ANIMS: HeadingAnimation[] = ["fade-up", "blur-in", "words", "letters", "mask"]
const TONES = ["primary", "neutral", "success", "warning", "danger", "info"] as const

export default function HeadingDemo() {
  const [run, setRun] = React.useState(0)
  return (
    <div className="flex w-full max-w-4xl flex-col gap-10">
      {/* Hero composition */}
      <section className="flex flex-col items-center gap-4 text-center" key={"hero" + run}>
        <span className="rounded-full border bg-card px-3 py-1 text-xs font-medium text-muted-foreground">New · Deposits at checkout</span>
        <Heading as="h1" size="2xl" align="center" animation="words" treatment="underline-squiggle" tone="info" className="max-w-2xl">
          Run your _whole_ studio from *one* calendar
        </Heading>
        <p className="max-w-xl text-balance text-muted-foreground">
          Online booking, reminders and deposits for salons, clinics and coaches. Set up in ten minutes.
        </p>
        <button
          type="button"
          onClick={() => setRun((r) => r + 1)}
          className="inline-flex items-center gap-1.5 rounded-md border bg-card px-3 py-1.5 text-xs font-medium hover:bg-muted"
        >
          <RotateCcw className="size-3.5" /> Replay animations
        </button>
      </section>

      {/* Treatment gallery */}
      <section className="grid gap-3 sm:grid-cols-2">
        {TREATMENTS.map(({ t, text, tone }) => (
          <div key={t + run} className="flex flex-col gap-2 rounded-xl border bg-card p-4">
            <span className="font-mono text-[11px] text-muted-foreground">treatment=&quot;{t}&quot;</span>
            <Heading
              as="h3"
              size={t === "outline" ? "xl" : "lg"}
              treatment={t}
              tone={tone ?? "primary"}
              animation={t === "highlight" || t === "underline-squiggle" ? "fade-up" : "none"}
              className={t === "outline" ? "[--pc-surface:var(--card)]" : undefined}
            >
              {text}
            </Heading>
          </div>
        ))}
      </section>

      {/* Fonts + emphasis */}
      <section className="grid gap-3 sm:grid-cols-2">
        {FONTS.map((f) => (
          <div key={f} className="flex flex-col gap-2 rounded-xl border bg-card p-4">
            <span className="font-mono text-[11px] text-muted-foreground">font=&quot;{f}&quot;</span>
            <Heading as="h3" size="lg" font={f} emphasis={f === "sans" ? "serif" : f === "display" ? "gradient" : "tone"} tone="info">
              {f === "display" ? "Book _faster_ than ever" : f === "mono" ? "$12,480 _booked_ this week" : f === "serif" ? "The _calm_ way to run a clinic" : "Clients _love_ booking with you"}
            </Heading>
          </div>
        ))}
      </section>

      {/* Animations */}
      <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {ANIMS.map((a) => (
          <div key={a + run} className="flex flex-col gap-2 rounded-xl border bg-card p-4">
            <span className="font-mono text-[11px] text-muted-foreground">animation=&quot;{a}&quot;</span>
            <Heading as="h3" size="md" animation={a} treatment={a === "mask" ? "gradient" : "plain"} tone="info">
              Reminders that actually get read
            </Heading>
          </div>
        ))}
        <div className="flex flex-col gap-2 rounded-xl border bg-card p-4">
          <span className="font-mono text-[11px] text-muted-foreground">size=&quot;sm&quot; weight=&quot;medium&quot;</span>
          <Heading as="h4" size="sm" weight="medium" tracking="normal">
            Upcoming appointments
          </Heading>
        </div>
      </section>

      {/* Tones */}
      <section className="flex flex-wrap items-baseline gap-x-6 gap-y-2">
        {TONES.map((t) => (
          <Heading key={t} as="h4" size="md" treatment="highlight" tone={t}>
            {`*${t}*`}
          </Heading>
        ))}
      </section>

      {/* Dashboard section header */}
      <section className="flex flex-wrap items-end justify-between gap-3 rounded-xl border bg-card p-5">
        <div className="flex flex-col gap-1">
          <span className="text-xs font-medium tracking-[0.14em] text-muted-foreground uppercase">Revenue · October</span>
          <Heading as="h2" size="xl" font="mono" weight="semibold" tracking="tighter" treatment="muted-tail">
            $48,210 from 1,284 bookings
          </Heading>
        </div>
        <span className="rounded-md bg-emerald-500/10 px-2 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-400">+12.4% vs September</span>
      </section>
    </div>
  )
}
