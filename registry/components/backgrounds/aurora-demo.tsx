"use client"

import * as React from "react"
import { CalendarCheck2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Aurora, type AuroraPalette } from "@/registry/components/backgrounds/aurora"

const PALETTES: { value: AuroraPalette; label: string }[] = [
  { value: "aurora", label: "Aurora" },
  { value: "sunset", label: "Sunset" },
  { value: "ocean", label: "Ocean" },
  { value: "brand", label: "Theme" },
]

const SPEEDS = [
  { label: "Calm", value: 1 },
  { label: "Lively", value: 2.5 },
]

export default function AuroraDemo() {
  const [palette, setPalette] = React.useState<AuroraPalette>("aurora")
  const [speed, setSpeed] = React.useState(0)
  const [synced, setSynced] = React.useState<string[]>(["Google Calendar"])

  const toggle = (name: string) => setSynced((s) => (s.includes(name) ? s.filter((x) => x !== name) : [...s, name]))

  return (
    <div className="flex w-full max-w-4xl flex-col gap-5">
      <section className="relative flex h-[360px] flex-col items-center justify-center gap-4 overflow-hidden rounded-2xl border bg-background px-6 text-center">
        <Aurora palette={palette} speed={SPEEDS[speed].value} />
        <span className="relative inline-flex items-center gap-1.5 rounded-full border bg-background/60 px-3 py-1 text-xs font-medium backdrop-blur">
          <CalendarCheck2 className="size-3.5" /> Calendar sync
        </span>
        <h2 className="relative max-w-lg text-3xl font-semibold tracking-tight text-balance sm:text-5xl">Every appointment, perfectly in sync.</h2>
        <p className="relative max-w-md text-sm text-balance text-muted-foreground">
          Two-way sync keeps your booking page, your team and your personal calendar on the same page.
        </p>
        <div className="relative flex flex-wrap justify-center gap-2">
          {["Google Calendar", "Outlook", "iCloud"].map((name) => {
            const on = synced.includes(name)
            return (
              <Button key={name} size="sm" variant={on ? "default" : "outline"} aria-pressed={on} onClick={() => toggle(name)} className={on ? "" : "bg-background/60 backdrop-blur"}>
                {on ? "Synced" : "Connect"} {name}
              </Button>
            )
          })}
        </div>
      </section>

      <div className="flex flex-wrap items-center justify-center gap-3">
        <div className="inline-flex flex-wrap rounded-lg border p-0.5" role="group" aria-label="Palette">
          {PALETTES.map((p) => (
            <Button key={p.value} size="sm" variant={palette === p.value ? "secondary" : "ghost"} aria-pressed={palette === p.value} onClick={() => setPalette(p.value)}>
              {p.label}
            </Button>
          ))}
        </div>
        <div className="inline-flex rounded-lg border p-0.5" role="group" aria-label="Speed">
          {SPEEDS.map((s, i) => (
            <Button key={s.label} size="sm" variant={speed === i ? "secondary" : "ghost"} aria-pressed={speed === i} onClick={() => setSpeed(i)}>
              {s.label}
            </Button>
          ))}
        </div>
      </div>
    </div>
  )
}
