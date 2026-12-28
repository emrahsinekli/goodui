"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { ProgressiveBlur } from "@/registry/components/cards/progressive-blur"
import { cn } from "@/lib/utils"

const BOOKINGS = [
  { time: "08:30", client: "Ana Silva", service: "Cut & style", staff: "Mia", status: "Checked in" },
  { time: "09:00", client: "Jonah Reed", service: "Beard trim", staff: "Leo", status: "Confirmed" },
  { time: "09:45", client: "Priya Shah", service: "Balayage", staff: "Mia", status: "Confirmed" },
  { time: "10:30", client: "Tom Becker", service: "Skin fade", staff: "Leo", status: "Pending" },
  { time: "11:00", client: "Sara Kim", service: "Blow-dry", staff: "Zoe", status: "Confirmed" },
  { time: "11:45", client: "Omar Haddad", service: "Haircut", staff: "Leo", status: "Confirmed" },
  { time: "12:30", client: "Lucy Grant", service: "Colour refresh", staff: "Mia", status: "Deposit due" },
  { time: "13:15", client: "Ben Ito", service: "Haircut", staff: "Zoe", status: "Confirmed" },
  { time: "14:00", client: "Maya Patel", service: "Gloss treatment", staff: "Mia", status: "Pending" },
  { time: "14:45", client: "Noah Wells", service: "Beard trim", staff: "Leo", status: "Confirmed" },
  { time: "15:30", client: "Elena Rossi", service: "Updo", staff: "Zoe", status: "Confirmed" },
  { time: "16:15", client: "Kai Moreno", service: "Skin fade", staff: "Leo", status: "Confirmed" },
  { time: "17:00", client: "Hana Sato", service: "Cut & style", staff: "Mia", status: "Pending" },
  { time: "17:45", client: "Ivy Clarke", service: "Blow-dry", staff: "Zoe", status: "Confirmed" },
]

const STATUS: Record<string, string> = {
  "Checked in": "bg-violet-500/10 text-violet-700 dark:text-violet-300",
  Confirmed: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
  Pending: "bg-amber-500/10 text-amber-700 dark:text-amber-300",
  "Deposit due": "bg-rose-500/10 text-rose-700 dark:text-rose-300",
}

const STRENGTHS = [
  { label: "Soft", blur: 4 },
  { label: "Medium", blur: 8 },
  { label: "Strong", blur: 16 },
]

export default function ProgressiveBlurDemo() {
  const [strength, setStrength] = React.useState(1)
  const [enabled, setEnabled] = React.useState(true)
  const [scrolled, setScrolled] = React.useState(false)
  const blur = STRENGTHS[strength].blur

  return (
    <div className="flex w-full max-w-md flex-col gap-5">
      <div className="overflow-hidden rounded-xl border bg-card shadow-xs">
        <div className="flex items-center justify-between border-b px-4 py-3">
          <div>
            <div className="text-sm font-medium">Today</div>
            <div className="text-xs text-muted-foreground">Thu, Nov 14 · {BOOKINGS.length} bookings</div>
          </div>
          <span className="text-xs text-muted-foreground">Scroll the list</span>
        </div>
        <div className="relative">
          <ul
            tabIndex={0}
            aria-label="Today’s bookings"
            className="h-[320px] overflow-y-auto overscroll-contain outline-none focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset"
            onScroll={(e) => setScrolled(e.currentTarget.scrollTop > 4)}
          >
            {BOOKINGS.map((b) => (
              <li key={b.time} className="flex items-center gap-3 border-b px-4 py-2.5 last:border-b-0">
                <span className="w-11 shrink-0 text-sm font-medium tabular-nums">{b.time}</span>
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-muted text-xs font-medium">
                  {b.client.split(" ").map((p) => p[0]).join("")}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm">{b.client}</span>
                  <span className="block truncate text-xs text-muted-foreground">
                    {b.service} · {b.staff}
                  </span>
                </span>
                <span className={cn("shrink-0 rounded-full px-2 py-0.5 text-[11px] font-medium", STATUS[b.status])}>{b.status}</span>
              </li>
            ))}
          </ul>
          {enabled && (
            <>
              <ProgressiveBlur side="top" size={56} blur={blur} className={cn("transition-opacity duration-300", scrolled ? "opacity-100" : "opacity-0")} />
              <ProgressiveBlur side="bottom" size={112} blur={blur} fadeColor="color-mix(in oklch, var(--card) 70%, transparent)" />
            </>
          )}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-4">
        <div className="inline-flex rounded-lg border p-0.5" role="group" aria-label="Blur strength">
          {STRENGTHS.map((s, i) => (
            <Button key={s.label} size="sm" variant={strength === i ? "secondary" : "ghost"} aria-pressed={strength === i} onClick={() => setStrength(i)} disabled={!enabled}>
              {s.label}
            </Button>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <Switch id="pb-enabled" checked={enabled} onCheckedChange={(v) => setEnabled(v)} />
          <Label htmlFor="pb-enabled">Blur edges</Label>
        </div>
      </div>
    </div>
  )
}
