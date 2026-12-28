"use client"

import * as React from "react"
import { TrendingUp } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { GradientText, type GradientTextPalette } from "@/registry/components/text/gradient-text"

const PALETTES: { value: GradientTextPalette; label: string }[] = [
  { value: "ink", label: "Ink" },
  { value: "metal", label: "Metal" },
  { value: "accent", label: "Accent" },
  { value: "aurora", label: "Aurora" },
  { value: "sunset", label: "Sunset" },
]

export default function GradientTextDemo() {
  const [palette, setPalette] = React.useState<GradientTextPalette>("metal")
  const [animate, setAnimate] = React.useState(true)

  return (
    <div className="flex w-full max-w-2xl flex-col items-center gap-8 text-center">
      <h2 className="text-4xl font-semibold tracking-tight text-balance sm:text-6xl">
        Fill <GradientText palette={palette} animate={animate}>every empty slot</GradientText> on your calendar.
      </h2>

      <div className="grid w-full max-w-lg gap-3 sm:grid-cols-2">
        <div className="rounded-xl bg-card p-4 text-start shadow-[var(--pc-e2)]">
          <div className="text-sm text-muted-foreground">Booked this month</div>
          <GradientText palette={palette} animate={animate} duration={6} className="text-3xl font-semibold tracking-tight tabular-nums">
            $128,400
          </GradientText>
          <div className="mt-1 inline-flex items-center gap-1 text-xs text-emerald-700 dark:text-emerald-400">
            <TrendingUp className="size-3.5" /> +18.2% vs October
          </div>
        </div>
        <div className="rounded-xl bg-card p-4 text-start shadow-[var(--pc-e2)]">
          <div className="text-sm text-muted-foreground">Gaps filled by waitlist</div>
          <GradientText palette={palette} animate={animate} duration={6} className="text-3xl font-semibold tracking-tight tabular-nums">
            312 slots
          </GradientText>
          <div className="mt-1 text-xs text-muted-foreground">Auto-offered within 4 min on average</div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-4">
        <div className="inline-flex flex-wrap rounded-lg border p-0.5" role="group" aria-label="Palette">
          {PALETTES.map((p) => (
            <Button key={p.value} size="sm" variant={palette === p.value ? "secondary" : "ghost"} aria-pressed={palette === p.value} onClick={() => setPalette(p.value)}>
              {p.label}
            </Button>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <Switch id="gt-animate" checked={animate} onCheckedChange={(v) => setAnimate(v)} />
          <Label htmlFor="gt-animate">Animate</Label>
        </div>
      </div>
    </div>
  )
}
