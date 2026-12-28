"use client"

import * as React from "react"
import { Bell, CalendarPlus, ChevronLeft, ChevronRight, Copy, Filter, Info, Printer, RotateCcw, Search, Star } from "lucide-react"
import { Button } from "@/registry/components/core/button"
import { Tooltip, TooltipGroup, type TooltipAlign, type TooltipAnimation, type TooltipSide, type TooltipVariant } from "@/registry/components/core/tooltip"

const VARIANTS: TooltipVariant[] = ["dark", "light", "tone", "glass", "neo"]
const TONES = ["primary", "neutral", "success", "warning", "danger", "info"] as const
const ANIMATIONS: TooltipAnimation[] = ["scale", "fade", "slide", "spring", "none"]
const PLACEMENTS: { side: TooltipSide; align: TooltipAlign; cls: string }[] = [
  { side: "top", align: "start", cls: "col-start-2 row-start-1" },
  { side: "top", align: "center", cls: "col-start-3 row-start-1" },
  { side: "top", align: "end", cls: "col-start-4 row-start-1" },
  { side: "start", align: "center", cls: "col-start-1 row-start-2" },
  { side: "end", align: "center", cls: "col-start-5 row-start-2" },
  { side: "bottom", align: "start", cls: "col-start-2 row-start-3" },
  { side: "bottom", align: "center", cls: "col-start-3 row-start-3" },
  { side: "bottom", align: "end", cls: "col-start-4 row-start-3" },
]
const TONE_TEXT: Record<(typeof TONES)[number], string> = {
  primary: "12 bookings today",
  neutral: "Draft, not sent yet",
  success: "Paid · $120.00",
  warning: "Deposit missing",
  danger: "No-show twice",
  info: "Synced 2 min ago",
}
// Chairs booked per hour, 09:00–18:00.
const LOAD = [2, 4, 6, 8, 7, 3, 5, 8, 8, 6, 4, 2, 3, 5, 7, 8, 6, 3]

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="flex flex-col gap-3">
      <h3 className="text-xs font-medium tracking-wide text-muted-foreground uppercase">{title}</h3>
      {children}
    </section>
  )
}

export default function TooltipDemo() {
  const [slot, setSlot] = React.useState(0)
  const [copied, setCopied] = React.useState(false)
  const hour = (i: number) => `${String(9 + Math.floor(i / 2)).padStart(2, "0")}:${i % 2 ? "30" : "00"}`

  return (
    <div className="flex w-full max-w-4xl flex-col gap-8">
      <Section title="Variants · hover or Tab">
        <div className="flex flex-wrap items-center gap-3">
          {VARIANTS.map((v) =>
            v === "glass" ? (
              <div key={v} className="rounded-xl bg-violet-400 bg-[radial-gradient(circle_at_20%_30%,#f472b6,transparent_60%),radial-gradient(circle_at_80%_70%,#38bdf8,transparent_60%)] p-2">
                <Tooltip variant="glass" content="Glass on a colorful hero">
                  <Button variant="glass" size="sm">
                    glass
                  </Button>
                </Tooltip>
              </div>
            ) : (
              <Tooltip key={v} variant={v} tone={v === "neo" ? "warning" : "primary"} content={`The ${v} tooltip`}>
                <Button variant={v === "neo" ? "neo" : "outline"} tone="neutral" size="sm">
                  {v}
                </Button>
              </Tooltip>
            ),
          )}
          <Tooltip content="Arrow off, small, pill" arrow={false} size="sm" shape="pill">
            <Button variant="ghost" tone="neutral" size="sm">
              no arrow
            </Button>
          </Tooltip>
          <Tooltip size="lg" variant="light" shadow="lg" content="Large tooltips fit a sentence or two of help text without feeling cramped.">
            <Button variant="ghost" tone="neutral" size="sm">
              large
            </Button>
          </Tooltip>
        </div>
      </Section>

      <Section title="Tones">
        <div className="flex flex-wrap gap-2">
          {TONES.map((t) => (
            <Tooltip key={t} variant="tone" tone={t} content={TONE_TEXT[t]} side="bottom">
              <span tabIndex={0} className="inline-flex h-7 cursor-default items-center rounded-full border bg-card px-3 text-xs font-medium outline-none focus-visible:ring-3 focus-visible:ring-ring/50">
                {t}
              </span>
            </Tooltip>
          ))}
        </div>
      </Section>

      <div className="grid gap-8 md:grid-cols-2">
        <Section title="Placement · flips at the screen edge">
          <div className="grid w-fit grid-cols-[repeat(5,auto)] grid-rows-3 place-items-center gap-2 rounded-xl border bg-card p-4">
            {PLACEMENTS.map(({ side, align, cls }) => (
              <Tooltip key={side + align} side={side} align={align} content={`${side} · ${align}`} delay={150}>
                <Button size="xs" variant="soft" tone="neutral" className={cls}>
                  {side[0]}
                  {align[0]}
                </Button>
              </Tooltip>
            ))}
            <span className="col-start-3 row-start-2 text-xs text-muted-foreground">anchor</span>
          </div>
        </Section>

        <Section title="Animation">
          <div className="flex flex-wrap gap-2">
            {ANIMATIONS.map((a) => (
              <Tooltip key={a} animation={a} content={`${a} in, quick fade out`} delay={100}>
                <Button size="sm" variant="outline" tone="neutral" shape="pill">
                  {a}
                </Button>
              </Tooltip>
            ))}
          </div>
        </Section>
      </div>

      <Section title="Calendar toolbar · rich content · instant after the first">
        <TooltipGroup delay={600}>
          <div role="toolbar" aria-label="Calendar" className="flex w-fit flex-wrap items-center gap-1 rounded-xl border bg-card p-1.5">
            <Tooltip title="New booking" content="Opens the booking form for the selected slot" shortcut="Mod+N">
              <Button size="sm" iconLeft={<CalendarPlus />}>
                New
              </Button>
            </Tooltip>
            <Tooltip title="Previous week" shortcut="J" content="Nov 3 – 9">
              <Button size="sm" variant="ghost" tone="neutral" iconOnly aria-label="Previous week">
                <ChevronLeft className="rtl:rotate-180" />
              </Button>
            </Tooltip>
            <Tooltip title="Next week" shortcut="K" content="Nov 17 – 23">
              <Button size="sm" variant="ghost" tone="neutral" iconOnly aria-label="Next week">
                <ChevronRight className="rtl:rotate-180" />
              </Button>
            </Tooltip>
            <Tooltip title="Search clients" shortcut="/" content="By name, phone or email">
              <Button size="sm" variant="ghost" tone="neutral" iconOnly aria-label="Search clients">
                <Search />
              </Button>
            </Tooltip>
            <Tooltip title="Filter" shortcut="Shift+F" content="Staff, service, status">
              <Button size="sm" variant="ghost" tone="neutral" iconOnly aria-label="Filter">
                <Filter />
              </Button>
            </Tooltip>
            <Tooltip title="Print day sheet" shortcut="Mod+P">
              <Button size="sm" variant="ghost" tone="neutral" iconOnly aria-label="Print day sheet">
                <Printer />
              </Button>
            </Tooltip>
            <Tooltip content="3 unread: 2 bookings, 1 cancellation" variant="tone" tone="danger">
              <Button size="sm" variant="ghost" tone="neutral" iconOnly aria-label="Notifications">
                <Bell />
              </Button>
            </Tooltip>
          </div>
        </TooltipGroup>
      </Section>

      <div className="grid gap-8 md:grid-cols-2">
        <Section title="Follows the cursor · chair occupancy">
          <Tooltip
            followCursor
            side="top"
            animation="fade"
            delay={0}
            title={hour(slot)}
            content={`${LOAD[slot]} of 8 chairs booked${(LOAD[slot] ?? 0) >= 8 ? " · full" : ""}`}
          >
            <div
              tabIndex={0}
              role="img"
              aria-label="Chair occupancy today, 09:00 to 18:00"
              className="flex h-24 items-end gap-1 rounded-xl border bg-card p-3 outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
              onPointerMove={(e) => {
                const r = e.currentTarget.getBoundingClientRect()
                const x = e.currentTarget.matches(":dir(rtl)") ? r.right - e.clientX : e.clientX - r.left
                setSlot(Math.min(LOAD.length - 1, Math.max(0, Math.floor((x / r.width) * LOAD.length))))
              }}
            >
              {LOAD.map((n, i) => (
                <span
                  key={i}
                  className={"flex-1 rounded-sm transition-colors " + (i === slot ? "bg-primary" : n >= 8 ? "bg-primary/45" : "bg-primary/20")}
                  style={{ height: `${(n / 8) * 100}%` }}
                />
              ))}
            </div>
          </Tooltip>
        </Section>

        <Section title="Disabled · touch · state">
          <div className="flex flex-wrap items-center gap-2">
            {/* Disabled buttons get no pointer events: wrap them in a focusable span. */}
            <Tooltip content="Refunds open after the payout clears (Nov 8)" variant="light">
              <span tabIndex={0} className="inline-flex rounded-lg outline-none focus-visible:ring-3 focus-visible:ring-ring/50">
                <Button size="sm" variant="outline" tone="neutral" disabled iconLeft={<RotateCcw />}>
                  Refund
                </Button>
              </span>
            </Tooltip>
            <Tooltip
              content={copied ? "Copied!" : "Copy booking link"}
              variant={copied ? "tone" : "dark"}
              tone="success"
              longPressDelay={400}
              // Clicking closes a tooltip; holding it open while "Copied!" shows makes the feedback visible.
              open={copied ? true : undefined}
            >
              <Button
                size="sm"
                variant="outline"
                tone="neutral"
                iconLeft={<Copy />}
                onClick={() => {
                  setCopied(true)
                  setTimeout(() => setCopied(false), 1400)
                }}
              >
                Copy link
              </Button>
            </Tooltip>
            <Tooltip content="VIP: 40+ visits, prefers Maya" variant="neo" tone="warning" animation="spring">
              <Button size="sm" variant="ghost" tone="warning" iconOnly aria-label="VIP client">
                <Star />
              </Button>
            </Tooltip>
            <Tooltip content="Long-press on touch screens" side="bottom">
              <span tabIndex={0} className="inline-flex items-center gap-1 text-xs text-muted-foreground underline decoration-dotted underline-offset-4 outline-none">
                <Info className="size-3.5" /> Touch?
              </span>
            </Tooltip>
          </div>
        </Section>
      </div>
    </div>
  )
}
