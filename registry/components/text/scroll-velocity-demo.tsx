"use client"

import * as React from "react"
import { ArrowDown, CalendarClock, CreditCard, MessageSquareText, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ScrollVelocity, ScrollVelocityRow } from "@/registry/components/text/scroll-velocity"

const SPEEDS = [
  { label: "Slow", value: 20 },
  { label: "Normal", value: 45 },
  { label: "Fast", value: 90 },
]

const SERVICES = ["Haircut · 45 min · $55", "Balayage · 3 h · $240", "Beard trim · 20 min · $25", "Blow-dry · 30 min · $40", "Colour refresh · 90 min · $120"]

const FEATURES = [
  { icon: CalendarClock, title: "Real-time availability", text: "Clients only see slots your team can actually take." },
  { icon: MessageSquareText, title: "SMS reminders", text: "Sent 24 hours and 2 hours before every appointment." },
  { icon: CreditCard, title: "Deposits", text: "Collect 20% upfront to cut no-shows on long services." },
]

export default function ScrollVelocityDemo() {
  const scrollRef = React.useRef<HTMLDivElement>(null)
  const [speed, setSpeed] = React.useState(1)
  const [reverse, setReverse] = React.useState(false)
  const v = SPEEDS[speed].value * (reverse ? -1 : 1)

  return (
    <div className="flex w-full max-w-3xl flex-col gap-4">
      <div
        ref={scrollRef}
        tabIndex={0}
        role="region"
        aria-label="Scrolling text preview"
        className="relative h-[400px] overflow-y-auto overscroll-contain rounded-2xl border bg-card outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
      >
        <div className="flex h-[150px] flex-col items-center justify-center gap-2 text-center text-sm text-muted-foreground">
          <ArrowDown className="size-4 animate-bounce motion-reduce:animate-none" />
          Scroll inside this panel, fast and slow
        </div>

        <ScrollVelocity
          items={["Online booking · SMS reminders · Deposits", "Waitlists · Team calendars · Same-day payouts"]}
          baseVelocity={v}
          scrollContainer={scrollRef}
          separator={<Sparkles className="inline size-[0.6em] align-middle" />}
          rowClassName="text-4xl font-semibold tracking-tight sm:text-6xl"
        />

        <div className="grid gap-3 p-6 sm:grid-cols-3">
          {FEATURES.map((f) => (
            <div key={f.title} className="rounded-xl border bg-background p-4">
              <f.icon className="size-5 text-muted-foreground" />
              <div className="mt-3 text-sm font-medium">{f.title}</div>
              <p className="mt-1 text-sm text-muted-foreground">{f.text}</p>
            </div>
          ))}
        </div>

        <ScrollVelocityRow baseVelocity={-v * 0.6} scrollContainer={scrollRef} velocityFactor={0.6} className="py-2">
          {SERVICES.map((s) => (
            <span key={s} className="mx-1.5 rounded-full border bg-background px-3 py-1 text-sm text-muted-foreground">
              {s}
            </span>
          ))}
        </ScrollVelocityRow>

        <div className="flex h-[260px] items-center justify-center text-sm text-muted-foreground">Keep scrolling, then scroll back up.</div>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-2">
        <div className="inline-flex rounded-lg border p-0.5" role="group" aria-label="Base speed">
          {SPEEDS.map((o, i) => (
            <Button key={o.label} size="sm" variant={speed === i ? "secondary" : "ghost"} aria-pressed={speed === i} onClick={() => setSpeed(i)}>
              {o.label}
            </Button>
          ))}
        </div>
        <Button size="sm" variant="outline" aria-pressed={reverse} onClick={() => setReverse((r) => !r)}>
          {reverse ? "Normal direction" : "Reverse direction"}
        </Button>
      </div>
    </div>
  )
}
