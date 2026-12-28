"use client"

import * as React from "react"
import { CalendarDays, Clock, MapPin, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { TiltCard, TiltCardLayer } from "@/registry/components/cards/tilt-card"

// Deterministic "QR" pattern so server and client render the same squares.
const QR = Array.from({ length: 49 }, (_, i) => ((i * 37 + (i % 7) * 11) % 5 < 2 ? 1 : 0))

const LEVELS = [
  { label: "Subtle", tilt: 8 },
  { label: "Bold", tilt: 16 },
]

export default function TiltCardDemo() {
  const [level, setLevel] = React.useState(0)
  const [glare, setGlare] = React.useState(true)
  const [foil, setFoil] = React.useState(true)
  const tilt = LEVELS[level].tilt

  return (
    <div className="flex w-full max-w-3xl flex-col items-center gap-8">
      <div className="grid w-full gap-8 sm:grid-cols-2">
        <TiltCard
          maxTilt={tilt}
          glare={glare}
          foil={foil}
          autoplay
          className="aspect-[1.6/1] border-white/10 bg-gradient-to-br from-zinc-900 via-zinc-800 to-zinc-950 p-5 text-white"
        >
          <div className="flex h-full flex-col justify-between">
            <TiltCardLayer depth={30} className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm font-medium">
                <span className="flex size-7 items-center justify-center rounded-full bg-amber-300/90 text-zinc-900">
                  <Sparkles className="size-4" />
                </span>
                Lumen Spa
              </div>
              <span className="rounded-full border border-amber-300/40 px-2 py-0.5 text-[11px] font-medium tracking-wide text-amber-200 uppercase">Gold</span>
            </TiltCardLayer>
            <TiltCardLayer depth={45}>
              <div className="text-xs text-white/60">Member</div>
              <div className="text-xl font-semibold tracking-tight">Maya Patel</div>
            </TiltCardLayer>
            <TiltCardLayer depth={20} className="flex items-end justify-between text-xs text-white/60">
              <span>Member since 2024</span>
              <span className="tabular-nums">12 visits · 1,240 pts</span>
            </TiltCardLayer>
          </div>
        </TiltCard>

        <TiltCard maxTilt={tilt} glare={glare} foil={foil} foilOpacity={0.4} autoplay className="p-5">
          <TiltCardLayer depth={25} className="flex items-start justify-between gap-4">
            <div>
              <div className="text-xs font-medium tracking-wide text-emerald-700 uppercase dark:text-emerald-400">Confirmed</div>
              <div className="mt-1 text-lg font-semibold tracking-tight">Deep tissue massage</div>
              <div className="text-sm text-muted-foreground">with Jonah Reed · 60 min</div>
            </div>
            <div className="grid shrink-0 grid-cols-7 gap-px rounded-md border bg-background p-1.5" aria-hidden="true">
              {QR.map((on, i) => (
                <span key={i} className={on ? "size-1.5 bg-foreground" : "size-1.5"} />
              ))}
            </div>
          </TiltCardLayer>
          <TiltCardLayer depth={15} className="mt-4 grid gap-1.5 border-t border-dashed pt-4 text-sm">
            <div className="flex items-center gap-2"><CalendarDays className="size-4 text-muted-foreground" /> Thu, Nov 14</div>
            <div className="flex items-center gap-2"><Clock className="size-4 text-muted-foreground" /> 14:30 – 15:30</div>
            <div className="flex items-center gap-2"><MapPin className="size-4 text-muted-foreground" /> Lumen Spa, Room 2</div>
          </TiltCardLayer>
        </TiltCard>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-4">
        <span className="text-sm text-muted-foreground">Hover a card</span>
        <div className="inline-flex rounded-lg border p-0.5" role="group" aria-label="Tilt intensity">
          {LEVELS.map((l, i) => (
            <Button key={l.label} size="sm" variant={level === i ? "secondary" : "ghost"} aria-pressed={level === i} onClick={() => setLevel(i)}>
              {l.label}
            </Button>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <Switch id="tilt-glare" checked={glare} onCheckedChange={(v) => setGlare(v)} />
          <Label htmlFor="tilt-glare">Glare</Label>
        </div>
        <div className="flex items-center gap-2">
          <Switch id="tilt-foil" checked={foil} onCheckedChange={(v) => setFoil(v)} />
          <Label htmlFor="tilt-foil">Foil</Label>
        </div>
      </div>
    </div>
  )
}
