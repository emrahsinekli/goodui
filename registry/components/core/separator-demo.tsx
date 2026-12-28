"use client"

import * as React from "react"
import { Bold, CalendarDays, Italic, Link2, List, Star, Underline } from "lucide-react"
import { Separator, type SeparatorVariant } from "@/registry/components/core/separator"

const VARIANTS: SeparatorVariant[] = ["line", "dashed", "dotted", "gradient", "double", "glow", "ornament"]
const TONES = ["neutral", "primary", "success", "warning", "danger", "info"] as const

const DAYS = [
  { day: "Today", items: [["09:30", "Maya Chen", "Balayage"], ["14:30", "Aisha Khan", "Cut & style"]] },
  { day: "Tomorrow", items: [["11:00", "Jonas Weber", "Beard trim"]] },
]

export default function SeparatorDemo() {
  const [run, setRun] = React.useState(0)
  const [fmt, setFmt] = React.useState<string[]>(["Bold"])
  const toggle = (k: string) => setFmt((f) => (f.includes(k) ? f.filter((x) => x !== k) : [...f, k]))
  const tool = (k: string, Icon: React.ComponentType<{ className?: string }>) => (
    <button
      key={k}
      type="button"
      aria-label={k}
      aria-pressed={fmt.includes(k)}
      onClick={() => toggle(k)}
      className="grid size-8 place-items-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground aria-pressed:bg-muted aria-pressed:text-foreground"
    >
      <Icon className="size-4" />
    </button>
  )
  return (
    <div className="flex w-full max-w-4xl flex-col gap-8">
      <div className="flex flex-col gap-3 rounded-lg border bg-card p-4">
        <div className="flex items-center justify-between gap-3">
          <span className="text-sm font-medium">Variants</span>
          <button type="button" onClick={() => setRun((r) => r + 1)} className="rounded-md border px-2.5 py-1 text-xs hover:bg-muted">
            Replay draw
          </button>
        </div>
        <div key={run} className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
          {VARIANTS.map((v, i) => (
            <div key={v} className="flex items-center gap-3">
              <span className="w-16 shrink-0 font-mono text-[11px] text-muted-foreground">{v}</span>
              <Separator variant={v} animation="draw" tone={v === "glow" ? "info" : "neutral"} thickness={v === "double" ? "thin" : i % 3 === 2 ? "medium" : "thin"} />
            </div>
          ))}
          <div className="flex items-center gap-3">
            <span className="w-16 shrink-0 font-mono text-[11px] text-muted-foreground">shimmer</span>
            <Separator variant="gradient" animation="shimmer" tone="primary" thickness="medium" ornament="dot" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-x-8 gap-y-5 sm:grid-cols-3">
        {TONES.map((t) => (
          <Separator key={t} tone={t} variant="gradient" label={t} labelStyle="caps" thickness="medium" />
        ))}
      </div>

      <div className="grid gap-x-8 gap-y-5 sm:grid-cols-3">
        <Separator variant="ornament" ornament="icon" icon={<Star />} tone="warning" />
        <Separator variant="dashed" label="Pill label" labelStyle="pill" tone="info" />
        <Separator variant="dotted" ornament="dots" thickness="medium" />
        <Separator variant="line" thickness="thick" tone="success" label="Start" labelPosition="start" />
        <Separator variant="double" tone="primary" ornament="diamond" />
        <Separator variant="glow" tone="danger" label="End" labelPosition="end" labelStyle="caps" />
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {/* Sign-in card: "or continue with" divider. */}
        <div className="flex flex-col gap-3 rounded-xl border bg-card p-5">
          <span className="text-sm font-semibold">Sign in to Studio Nord</span>
          <div className="h-9 rounded-md border bg-background px-3 text-sm leading-9 text-muted-foreground">you@studio.com</div>
          <div className="h-9 rounded-md bg-primary text-center text-sm leading-9 font-medium text-primary-foreground">Continue</div>
          <Separator label="or continue with" className="my-1" />
          <div className="grid grid-cols-2 gap-2">
            <div className="h-9 rounded-md border text-center text-sm leading-9">Google</div>
            <div className="h-9 rounded-md border text-center text-sm leading-9">Apple</div>
          </div>
        </div>

        {/* Agenda: day separators with a label at the start. */}
        <div className="flex flex-col gap-3 rounded-xl border bg-card p-5">
          <span className="flex items-center gap-2 text-sm font-semibold">
            <CalendarDays className="size-4 text-muted-foreground" /> Agenda
          </span>
          {DAYS.map((d) => (
            <div key={d.day} className="flex flex-col gap-2">
              <Separator label={d.day} labelPosition="start" labelStyle="caps" ornament="dot" tone={d.day === "Today" ? "info" : "neutral"} variant="gradient" />
              {d.items.map(([time, name, service]) => (
                <div key={name} className="flex items-center gap-3 text-sm">
                  <span className="w-11 font-mono text-xs text-muted-foreground">{time}</span>
                  <span className="truncate">
                    <span className="font-medium">{name}</span> <span className="text-muted-foreground">· {service}</span>
                  </span>
                </div>
              ))}
            </div>
          ))}
        </div>

        {/* Receipt: dashed tear line and a double rule above the total. */}
        <div className="flex flex-col gap-2.5 rounded-xl border bg-card p-5 text-sm">
          <span className="font-semibold">Receipt #1042</span>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Balayage</span>
            <span className="tabular-nums">$160.00</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Gloss treatment</span>
            <span className="tabular-nums">$20.00</span>
          </div>
          <Separator variant="dashed" />
          <div className="flex justify-between">
            <span className="text-muted-foreground">Tip</span>
            <span className="tabular-nums">$27.00</span>
          </div>
          <Separator variant="double" />
          <div className="flex justify-between font-semibold">
            <span>Total</span>
            <span className="tabular-nums">$207.00</span>
          </div>
        </div>
      </div>

      {/* Toolbar: vertical separators between button groups. */}
      <div className="flex h-11 items-center gap-1 self-start rounded-lg border bg-card px-2">
        {tool("Bold", Bold)}
        {tool("Italic", Italic)}
        {tool("Underline", Underline)}
        <Separator orientation="vertical" className="mx-1 h-6 min-h-0 self-center" />
        {tool("Bulleted list", List)}
        {tool("Link", Link2)}
        <Separator orientation="vertical" variant="gradient" className="mx-1 h-6 min-h-0 self-center" />
        <span className="px-2 text-xs text-muted-foreground">{fmt.length ? fmt.join(", ") : "Plain text"}</span>
      </div>
    </div>
  )
}
