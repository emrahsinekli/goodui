"use client"

import * as React from "react"
import { Bell, Check, Clock, Crown, Sparkles, Zap } from "lucide-react"
import { Badge, type BadgeTone, type BadgeVariant } from "@/registry/components/core/badge"
import { Button } from "@/registry/components/core/button"

const VARIANTS: BadgeVariant[] = ["solid", "soft", "outline", "dot", "gradient", "glass", "neo"]
const TONES: BadgeTone[] = ["primary", "neutral", "success", "warning", "danger", "info"]

const BOOKINGS = [
  { client: "Maya Chen", service: "Balayage · 2h", time: "09:30", status: "Confirmed", tone: "success" },
  { client: "Leo Park", service: "Beard trim · 30m", time: "11:00", status: "Pending", tone: "warning" },
  { client: "Ana Ruiz", service: "Color consult · 45m", time: "13:15", status: "No-show", tone: "danger" },
  { client: "Sam Okafor", service: "Haircut · 1h", time: "15:00", status: "Checked in", tone: "info" },
] as const

const FILTERS = ["Today", "Stylists", "Paid", "Walk-ins", "VIP"]

export default function BadgeDemo() {
  const [tags, setTags] = React.useState(["Haircut", "Color", "Late cancel", "VIP"])
  const [active, setActive] = React.useState<string[]>(["Today", "Paid"])
  const [unread, setUnread] = React.useState(3)
  const [replay, setReplay] = React.useState(0)

  return (
    <div className="flex w-full max-w-4xl flex-col gap-8">
      {/* Variant gallery */}
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {VARIANTS.map((v, i) => (
          <div
            key={v}
            className={
              v === "glass"
                ? "flex flex-col gap-2.5 rounded-lg border bg-[radial-gradient(at_15%_20%,#f472b6_0,transparent_55%),radial-gradient(at_85%_80%,#60a5fa_0,transparent_55%)] p-3"
                : "flex flex-col gap-2.5 rounded-lg border bg-card p-3"
            }
          >
            <span className={v === "glass" ? "font-mono text-[11px] text-foreground/80" : "font-mono text-[11px] text-muted-foreground"}>{v}</span>
            <div className="flex flex-wrap items-center gap-1.5">
              <Badge variant={v} tone={TONES[(i + 2) % TONES.length]}>
                Confirmed
              </Badge>
              <Badge variant={v} tone="warning" icon={<Clock />}>
                Pending
              </Badge>
              <Badge variant={v} tone="danger" size="xs" shape="rounded">
                3
              </Badge>
            </div>
          </div>
        ))}
        <div className="flex flex-col gap-2.5 rounded-lg border bg-card p-3">
          <span className="font-mono text-[11px] text-muted-foreground">sizes · shapes</span>
          <div className="flex flex-wrap items-center gap-1.5">
            <Badge size="xs" shape="square" variant="solid">xs</Badge>
            <Badge size="sm" shape="rounded" variant="solid">sm</Badge>
            <Badge size="md" shape="pill" variant="solid">md</Badge>
          </div>
        </div>
      </div>

      {/* Tones */}
      <div className="flex flex-col gap-2">
        {(["soft", "dot"] as const).map((v) => (
          <div key={v} className="flex flex-wrap items-center gap-2">
            {TONES.map((t) => (
              <Badge key={t} tone={t} variant={v}>
                {t}
              </Badge>
            ))}
          </div>
        ))}
      </div>

      {/* Animations */}
      <div className="flex flex-wrap items-center gap-x-6 gap-y-3 rounded-lg border bg-card p-4">
        <div className="flex items-center gap-2">
          <Badge variant="solid" tone="danger" animation="pulse" size="xs" shape="rounded">
            LIVE
          </Badge>
          <Badge variant="dot" tone="success" animation="pulse">
            3 stylists online
          </Badge>
        </div>
        <Badge variant="gradient" animation="shine" icon={<Sparkles />} shadow="glow" tone="info">
          New: AI scheduling
        </Badge>
        <div className="flex items-center gap-2">
          <Badge key={replay} variant="neo" tone="warning" animation="bounce-in" icon={<Crown />}>
            Top client
          </Badge>
          <Button size="xs" variant="ghost" tone="neutral" onClick={() => setReplay((r) => r + 1)}>
            Replay
          </Button>
        </div>
        <div className="flex items-center gap-2">
          <span className="relative inline-flex">
            <Button iconOnly size="sm" variant="outline" tone="neutral" aria-label="Notifications" onClick={() => setUnread(0)}>
              <Bell />
            </Button>
            {unread > 0 && (
              <Badge variant="solid" tone="danger" size="xs" animation="count" max={9} className="absolute -top-1.5 -end-2 min-w-5 px-1 ring-2 ring-background">
                {unread}
              </Badge>
            )}
          </span>
          <Button size="xs" variant="soft" onClick={() => setUnread((n) => n + 1)}>
            +1 booking
          </Button>
        </div>
      </div>

      {/* Compositions */}
      <div className="grid gap-4 md:grid-cols-[1.4fr_1fr]">
        <div className="overflow-hidden rounded-xl border bg-card">
          <div className="flex items-center justify-between border-b px-4 py-3">
            <span className="text-sm font-medium">Today&apos;s bookings</span>
            <Badge variant="outline" tone="neutral" size="xs" icon={<Zap />}>
              4 of 12 slots
            </Badge>
          </div>
          <ul className="divide-y">
            {BOOKINGS.map((b) => (
              <li key={b.client} className="flex items-center gap-3 px-4 py-2.5">
                <span className="w-11 shrink-0 font-mono text-xs text-muted-foreground">{b.time}</span>
                <div className="min-w-0 flex-1">
                  <div className="truncate text-sm font-medium">{b.client}</div>
                  <div className="truncate text-xs text-muted-foreground">{b.service}</div>
                </div>
                <Badge variant="dot" tone={b.tone} animation={b.tone === "info" ? "pulse" : "none"}>
                  {b.status}
                </Badge>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-2 rounded-xl border bg-card p-4">
            <span className="text-sm font-medium">Filters</span>
            <div className="flex flex-wrap gap-1.5">
              {FILTERS.map((f) => {
                const on = active.includes(f)
                return (
                  <Badge
                    key={f}
                    clickable
                    aria-pressed={on}
                    variant={on ? "solid" : "outline"}
                    tone={on ? "primary" : "neutral"}
                    icon={on ? <Check /> : undefined}
                    onClick={() => setActive((a) => (on ? a.filter((x) => x !== f) : [...a, f]))}
                  >
                    {f}
                  </Badge>
                )
              })}
            </div>
          </div>
          <div className="flex flex-col gap-2 rounded-xl border bg-card p-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Client tags</span>
              <button
                type="button"
                className="text-xs text-muted-foreground hover:text-foreground"
                onClick={() => setTags(["Haircut", "Color", "Late cancel", "VIP"])}
              >
                Reset
              </button>
            </div>
            <div className="flex min-h-7 flex-wrap gap-1.5">
              {tags.map((t) => (
                <Badge
                  key={t}
                  tone={t === "Late cancel" ? "danger" : t === "VIP" ? "warning" : "info"}
                  removable
                  onRemove={() => setTags((all) => all.filter((x) => x !== t))}
                >
                  {t}
                </Badge>
              ))}
              {tags.length === 0 && <span className="text-xs text-muted-foreground">No tags</span>}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
