"use client"

import * as React from "react"
import { CalendarSync, Check, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { GlowBorder } from "@/registry/components/cards/glow-border"

const PALETTES = {
  theme: { label: "Theme", colors: ["var(--chart-1)", "var(--chart-4)", "var(--chart-5)"] },
  aurora: { label: "Aurora", colors: ["oklch(0.75 0.15 165)", "oklch(0.7 0.14 220)", "oklch(0.65 0.2 290)"] },
  mono: { label: "Mono", colors: ["color-mix(in oklch, var(--foreground) 25%, transparent)", "var(--foreground)", "color-mix(in oklch, var(--foreground) 25%, transparent)"] },
} as const

type PaletteKey = keyof typeof PALETTES

export default function GlowBorderDemo() {
  const [palette, setPalette] = React.useState<PaletteKey>("theme")
  const [connected, setConnected] = React.useState(false)
  const [trial, setTrial] = React.useState(false)
  const [prompt, setPrompt] = React.useState("")
  const colors = [...PALETTES[palette].colors]

  return (
    <div className="flex w-full max-w-2xl flex-col gap-6">
      <div className="grid gap-5 sm:grid-cols-2">
        <GlowBorder colors={colors} active={trial} innerClassName="flex flex-col p-5">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium">Growth</span>
            <span className="rounded-full bg-muted px-2 py-0.5 text-[11px] font-medium text-muted-foreground">Most popular</span>
          </div>
          <div className="mt-3 flex items-baseline gap-1">
            <span className="text-3xl font-semibold tracking-tight">$49</span>
            <span className="text-sm text-muted-foreground">/ month</span>
          </div>
          <ul className="mt-3 flex-1 space-y-1.5 text-sm text-muted-foreground">
            <li>Up to 8 staff calendars</li>
            <li>SMS reminders & deposits</li>
            <li>Waitlist auto-fill</li>
          </ul>
          <Button className="mt-4 w-full" onClick={() => setTrial((t) => !t)}>
            {trial ? (
              <>
                <Check /> Trial started
              </>
            ) : (
              "Start 14-day trial"
            )}
          </Button>
        </GlowBorder>

        <div className="flex flex-col gap-5">
          <GlowBorder colors={colors} duration={8} innerClassName="flex items-center gap-3 p-4">
            <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-muted">
              <CalendarSync className="size-4" />
            </span>
            <div className="min-w-0 flex-1">
              <div className="truncate text-sm font-medium">Google Calendar</div>
              <div className="truncate text-xs text-muted-foreground">{connected ? "Two-way sync · 3 calendars" : "Not connected"}</div>
            </div>
            <Button size="sm" variant={connected ? "outline" : "default"} onClick={() => setConnected((c) => !c)}>
              {connected ? "Disconnect" : "Connect"}
            </Button>
          </GlowBorder>

          <GlowBorder colors={colors} duration={5} restOpacity={0.1} innerClassName="p-3">
            <label className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground" htmlFor="glow-prompt">
              <Sparkles className="size-3.5" /> Ask your assistant
            </label>
            <textarea
              id="glow-prompt"
              rows={3}
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Draft a reminder for clients booked tomorrow…"
              className="mt-1.5 w-full resize-none bg-transparent text-sm outline-none placeholder:text-muted-foreground"
            />
          </GlowBorder>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-3">
        <span className="text-sm text-muted-foreground">Hover or focus a card</span>
        <div className="inline-flex rounded-lg border p-0.5" role="group" aria-label="Glow palette">
          {(Object.keys(PALETTES) as PaletteKey[]).map((k) => (
            <Button key={k} size="sm" variant={palette === k ? "secondary" : "ghost"} aria-pressed={palette === k} onClick={() => setPalette(k)}>
              {PALETTES[k].label}
            </Button>
          ))}
        </div>
      </div>
    </div>
  )
}
