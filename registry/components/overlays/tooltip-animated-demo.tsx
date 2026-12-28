"use client"

import * as React from "react"
import { CalendarDays, ChevronLeft, ChevronRight, Download, Filter, Printer } from "lucide-react"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { TooltipAnimated, TooltipGroup, type TooltipSide } from "@/registry/components/overlays/tooltip-animated"

const TEAM = [
  { name: "Maya Chen", role: "Senior colourist", next: "3:15 PM", tone: "from-rose-400 to-orange-300" },
  { name: "Jonas Weber", role: "Massage therapist", next: "4:00 PM", tone: "from-emerald-400 to-teal-300" },
  { name: "Aisha Khan", role: "Nail technician", next: "Now", tone: "from-violet-400 to-fuchsia-300" },
  { name: "Leo Park", role: "Stylist", next: "5:30 PM", tone: "from-sky-400 to-indigo-300" },
  { name: "Grace Okafor", role: "Front desk", next: "On shift", tone: "from-amber-400 to-yellow-300" },
]
const MORE = ["Tom Becker", "Nina Rossi", "Sam Hughes"]
const SIDES: TooltipSide[] = ["top", "right", "bottom", "left"]
const BASE = Date.UTC(2026, 10, 9) // Mon 9 Nov 2026

function weekLabel(offset: number) {
  const fmt = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", timeZone: "UTC" })
  const start = new Date(BASE + offset * 7 * 864e5)
  const end = new Date(BASE + (offset * 7 + 6) * 864e5)
  return `${fmt.format(start)} – ${fmt.format(end)}`
}

const iconBtn =
  "inline-flex size-8 sm:size-9 items-center justify-center rounded-lg text-muted-foreground transition-colors outline-none hover:bg-muted hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 aria-pressed:bg-primary aria-pressed:text-primary-foreground [&_svg]:size-4"

function Kbd({ children }: { children: React.ReactNode }) {
  return <kbd className="ms-1.5 rounded bg-background/20 px-1 font-sans text-[10px] font-medium">{children}</kbd>
}

export default function TooltipAnimatedDemo() {
  const [follow, setFollow] = React.useState(true)
  const [side, setSide] = React.useState<TooltipSide>("bottom")
  const [week, setWeek] = React.useState(0)
  const [filtered, setFiltered] = React.useState(false)
  const [message, setMessage] = React.useState("Hover the team, then glide along the toolbar.")

  return (
    <div className="flex w-full max-w-xl flex-col items-center gap-10 py-6">
      <div className="flex flex-col items-center gap-3">
        <div className="text-xs font-medium tracking-wide text-muted-foreground uppercase">On shift today</div>
        <div className="flex items-center">
          {TEAM.map((m) => (
            <TooltipAnimated
              key={m.name}
              followPointer={follow}
              delay={0}
              className="-ml-3 first:ml-0 hover:z-10 focus-within:z-10"
              content={
                <span className="flex flex-col items-center leading-tight">
                  <span className="font-semibold">{m.name}</span>
                  <span className="text-[11px] opacity-70">
                    {m.role} · free {m.next}
                  </span>
                </span>
              }
            >
              <button
                type="button"
                onClick={() => setMessage(`Opened ${m.name}'s calendar.`)}
                className={`grid size-12 place-items-center rounded-full border-2 border-background bg-gradient-to-br text-sm font-semibold text-white shadow-sm transition-transform duration-200 outline-none hover:-translate-y-1 hover:scale-105 focus-visible:ring-3 focus-visible:ring-ring/50 ${m.tone}`}
              >
                {m.name
                  .split(" ")
                  .map((p) => p[0])
                  .join("")}
              </button>
            </TooltipAnimated>
          ))}
          <TooltipAnimated content={MORE.join(", ")} className="-ml-3" delay={0}>
            <button
              type="button"
              onClick={() => setMessage(`${MORE.length} more people are off today.`)}
              className="grid size-12 place-items-center rounded-full border-2 border-background bg-muted text-xs font-semibold text-foreground/75 outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              +{MORE.length}
            </button>
          </TooltipAnimated>
        </div>
        <div className="flex items-center gap-2">
          <Switch id="pc-tt-follow" checked={follow} onCheckedChange={setFollow} />
          <Label htmlFor="pc-tt-follow" className="text-sm font-normal text-muted-foreground">
            Lean toward pointer
          </Label>
        </div>
      </div>

      <div className="flex flex-col items-center gap-3">
        <TooltipGroup delay={450}>
          <div className="flex items-center gap-1 rounded-xl border bg-card p-1 shadow-xs">
            <TooltipAnimated side={side} content={<>Today<Kbd>T</Kbd></>}>
              <button type="button" aria-label="Today" className={iconBtn} onClick={() => setWeek(0)}>
                <CalendarDays />
              </button>
            </TooltipAnimated>
            <TooltipAnimated side={side} content={<>Previous week<Kbd>←</Kbd></>}>
              <button type="button" aria-label="Previous week" className={iconBtn} onClick={() => setWeek((w) => w - 1)}>
                <ChevronLeft />
              </button>
            </TooltipAnimated>
            <span className="min-w-24 px-1 text-center text-xs font-medium sm:min-w-28 sm:text-sm tabular-nums">{weekLabel(week)}</span>
            <TooltipAnimated side={side} content={<>Next week<Kbd>→</Kbd></>}>
              <button type="button" aria-label="Next week" className={iconBtn} onClick={() => setWeek((w) => w + 1)}>
                <ChevronRight />
              </button>
            </TooltipAnimated>
            <span className="mx-0.5 h-5 w-px bg-border" />
            <TooltipAnimated side={side} content={filtered ? "Showing confirmed only" : "Show confirmed only"}>
              <button type="button" aria-label="Filter" aria-pressed={filtered} className={iconBtn} onClick={() => setFiltered((f) => !f)}>
                <Filter />
              </button>
            </TooltipAnimated>
            <TooltipAnimated side={side} content="Print day sheet">
              <button type="button" aria-label="Print" className={iconBtn} onClick={() => setMessage(`Day sheet for ${weekLabel(week)} sent to printer.`)}>
                <Printer />
              </button>
            </TooltipAnimated>
            <TooltipAnimated side={side} content={<>Export CSV<Kbd>⌘E</Kbd></>}>
              <button
                type="button"
                aria-label="Export CSV"
                className={iconBtn}
                onClick={() => setMessage(`Exported ${filtered ? 38 : 42} bookings for ${weekLabel(week)}.`)}
              >
                <Download />
              </button>
            </TooltipAnimated>
          </div>
        </TooltipGroup>
        <div role="radiogroup" aria-label="Toolbar tooltip side" className="flex gap-1 rounded-lg bg-muted p-1 text-xs">
          {SIDES.map((s) => (
            <button
              key={s}
              type="button"
              role="radio"
              aria-checked={side === s}
              onClick={() => setSide(s)}
              className="rounded-md px-2.5 py-1 capitalize text-foreground/65 outline-none focus-visible:ring-3 focus-visible:ring-ring/50 aria-checked:bg-background aria-checked:text-foreground aria-checked:shadow-xs"
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <p role="status" className="text-center text-sm text-muted-foreground">
        {message}
      </p>
    </div>
  )
}
