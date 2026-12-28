"use client"

import * as React from "react"
import { ArrowUp, Landmark, PhoneCall } from "lucide-react"
import { Button } from "@/components/ui/button"
import { BorderBeam } from "@/registry/components/cards/border-beam"

const SPEEDS = [
  { label: "Calm", value: 9 },
  { label: "Normal", value: 6 },
  { label: "Fast", value: 3.5 },
]

const COLORS = {
  theme: { label: "Theme", from: "var(--chart-1)", to: "var(--chart-4)" },
  emerald: { label: "Emerald", from: "oklch(0.78 0.17 160)", to: "oklch(0.7 0.14 190)" },
  sunset: { label: "Sunset", from: "oklch(0.8 0.16 70)", to: "oklch(0.65 0.22 15)" },
} as const

type ColorKey = keyof typeof COLORS

export default function BorderBeamDemo() {
  const [speed, setSpeed] = React.useState(1)
  const [color, setColor] = React.useState<ColorKey>("theme")
  const [question, setQuestion] = React.useState("")
  const [asked, setAsked] = React.useState<string | null>(null)
  const d = SPEEDS[speed].value
  const c = COLORS[color]

  return (
    <div className="flex w-full max-w-2xl flex-col gap-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <BorderBeam duration={d} colorFrom={c.from} colorTo={c.to}>
          <div className="h-full rounded-xl border bg-card p-5 shadow-xs">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Landmark className="size-4" /> Next payout
            </div>
            <div className="mt-2 text-3xl font-semibold tracking-tight tabular-nums">$4,280.50</div>
            <div className="mt-1 text-sm text-muted-foreground">Arrives Friday · Chase •••• 4021</div>
          </div>
        </BorderBeam>

        <BorderBeam duration={d * 1.3} colorFrom={c.from} colorTo={c.to} beams={2} size={60}>
          <div className="h-full rounded-xl border bg-card p-5 shadow-xs">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <PhoneCall className="size-4" /> AI receptionist
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-600 dark:text-emerald-400">
                <span className="size-1.5 rounded-full bg-emerald-500" /> Live
              </span>
            </div>
            <div className="mt-2 text-3xl font-semibold tracking-tight tabular-nums">128 calls</div>
            <div className="mt-1 text-sm text-muted-foreground">94 booked · 0 missed this week</div>
          </div>
        </BorderBeam>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault()
          if (question.trim()) setAsked(question.trim())
          setQuestion("")
        }}
      >
        <BorderBeam duration={d * 1.2} colorFrom={c.from} colorTo={c.to} size={120}>
          <div className="flex items-center gap-2 rounded-full border bg-card py-1.5 pr-1.5 pl-4 shadow-xs">
            <input
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="Ask about your bookings…"
              aria-label="Ask about your bookings"
              className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
            />
            <Button type="submit" size="icon-sm" className="rounded-full" aria-label="Ask">
              <ArrowUp />
            </Button>
          </div>
        </BorderBeam>
        {asked && (
          <p className="mt-2 px-4 text-sm text-muted-foreground">
            “{asked}” — you have 14 bookings tomorrow, the first at 9:00 with Ana Silva.
          </p>
        )}
      </form>

      <div className="flex flex-wrap items-center justify-center gap-2">
        <div className="inline-flex rounded-lg border p-0.5" role="group" aria-label="Beam speed">
          {SPEEDS.map((o, i) => (
            <Button key={o.label} size="sm" variant={speed === i ? "secondary" : "ghost"} aria-pressed={speed === i} onClick={() => setSpeed(i)}>
              {o.label}
            </Button>
          ))}
        </div>
        <div className="inline-flex rounded-lg border p-0.5" role="group" aria-label="Beam colors">
          {(Object.keys(COLORS) as ColorKey[]).map((k) => (
            <Button key={k} size="sm" variant={color === k ? "secondary" : "ghost"} aria-pressed={color === k} onClick={() => setColor(k)}>
              {COLORS[k].label}
            </Button>
          ))}
        </div>
      </div>
    </div>
  )
}
