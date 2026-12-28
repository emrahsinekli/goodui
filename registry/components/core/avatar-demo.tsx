"use client"

import * as React from "react"
import { Avatar, AvatarGroup, type AvatarShape, type AvatarSize, type AvatarStatus } from "@/registry/components/core/avatar"
import { Button } from "@/registry/components/core/button"

const SIZES: AvatarSize[] = ["xs", "sm", "md", "lg", "xl", "2xl"]
const SHAPES: AvatarShape[] = ["circle", "rounded", "square", "squircle"]
const STATUSES: Exclude<AvatarStatus, "none">[] = ["online", "away", "busy", "offline"]
const photo = (n: number) => `https://i.pravatar.cc/160?img=${n}`

const TEAM = [
  { name: "Ana Ruiz", role: "Senior colorist", img: 47, status: "online" as const, today: 6 },
  { name: "Leo Park", role: "Barber", img: 12, status: "busy" as const, today: 9 },
  { name: "Maya Chen", role: "Stylist", img: 0, status: "away" as const, today: 4 },
  { name: "Sam Okafor", role: "Front desk", img: 0, status: "offline" as const, today: 0 },
]
const CLIENTS = ["Priya Patel", "Jonas Weber", "Chloé Martin", "Diego Alvarez", "Hana Sato", "Omar Haddad", "Grace Lee", "Ivan Petrov", "Zoe Brooks"]
const STORIES = [
  { name: "Studio Lumen", img: 32, seen: false },
  { name: "Ana Ruiz", img: 47, seen: false },
  { name: "Leo Park", img: 12, seen: true },
  { name: "Hana Sato", img: 0, seen: true },
]

export default function AvatarDemo() {
  const [shown, setShown] = React.useState(4)
  const [seen, setSeen] = React.useState<string[]>([])
  const [replay, setReplay] = React.useState(0)

  return (
    <div className="flex w-full max-w-4xl flex-col gap-8">
      {/* Sizes, shapes, statuses */}
      <div className="grid gap-4 md:grid-cols-2">
        <div className="flex flex-col gap-3 rounded-lg border bg-card p-4 md:col-span-2">
          <span className="font-mono text-[11px] text-muted-foreground">size</span>
          <div className="flex flex-wrap items-end gap-3">
            {SIZES.map((s) => (
              <Avatar key={s} size={s} name="Maya Chen" />
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-3 rounded-lg border bg-card p-4">
          <span className="font-mono text-[11px] text-muted-foreground">shape</span>
          <div className="flex flex-wrap items-center gap-3">
            {SHAPES.map((s, i) => (
              <Avatar key={s} size="lg" shape={s} name={CLIENTS[i]} status={STATUSES[i]} />
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-3 rounded-lg border bg-card p-4">
          <span className="font-mono text-[11px] text-muted-foreground">status · statusPulse</span>
          <div className="flex flex-wrap items-center gap-3">
            {STATUSES.map((s, i) => (
              <Avatar key={s} size="lg" src={i < 2 ? photo([47, 12][i]) : undefined} name={TEAM[i].name} status={s} statusPulse={s === "online"} />
            ))}
          </div>
        </div>
      </div>

      {/* Rings + animations + fallbacks */}
      <div className="grid gap-4 md:grid-cols-[1.2fr_1fr]">
        <div className="flex flex-col gap-3 rounded-lg border bg-card p-4">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[11px] text-muted-foreground">ring · animation</span>
            <Button size="xs" variant="ghost" tone="neutral" onClick={() => setReplay((r) => r + 1)}>
              Replay pop-in
            </Button>
          </div>
          <div className="flex flex-wrap items-center gap-5 px-1 py-1 [--pc-av-gap:var(--card)]">
            <Avatar size="xl" ring="solid" tone="info" name="Ana Ruiz" src={photo(47)} />
            <Avatar size="xl" ring="gradient" tone="info" animation="spin" name="Leo Park" shape="squircle" />
            <Avatar size="xl" ring="story" animation="spin" name="Studio Lumen" src={photo(32)} />
            <Avatar size="xl" ring="solid" tone="success" animation="pulse" name="Hana Sato" shape="rounded" />
            <Avatar key={replay} size="xl" animation="pop-in" name="Grace Lee" shadow="md" />
          </div>
        </div>
        <div className="flex flex-col gap-3 rounded-lg border bg-card p-4">
          <span className="font-mono text-[11px] text-muted-foreground">fallback · same name, same colors</span>
          <div className="flex flex-wrap items-center gap-2">
            {CLIENTS.map((n) => (
              <Avatar key={n} name={n} title={n} />
            ))}
            <Avatar title="Unknown" />
          </div>
        </div>
      </div>

      {/* Compositions */}
      <div className="grid gap-4 md:grid-cols-[1fr_1.2fr]">
        <div className="flex flex-col gap-5 rounded-xl border bg-card p-4">
          <div className="flex flex-col gap-2">
            <span className="text-sm font-medium">Stories</span>
            <div className="flex gap-4 overflow-x-auto px-1 pt-1 pb-1 [--pc-av-gap:var(--card)]">
              {STORIES.map((s) => {
                const isSeen = s.seen || seen.includes(s.name)
                return (
                  <button key={s.name} type="button" onClick={() => setSeen((all) => [...all, s.name])} className="flex w-16 shrink-0 flex-col items-center gap-1.5 rounded-lg p-1 outline-none focus-visible:ring-3 focus-visible:ring-ring/50">
                    <Avatar size="lg" ring={isSeen ? "solid" : "story"} tone="neutral" animation={isSeen ? "none" : "spin"} name={s.name} src={s.img ? photo(s.img) : undefined} className={isSeen ? "opacity-70 [&_.pc-avatar-ring]:opacity-25" : undefined} />
                    <span className="w-full truncate text-center text-[11px] text-muted-foreground">{s.name.split(" ")[0]}</span>
                  </button>
                )
              })}
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Booked this week</span>
              <div className="flex gap-1">
                <Button size="xs" variant="outline" tone="neutral" onClick={() => setShown((n) => Math.max(2, n - 1))} aria-label="Show fewer">−</Button>
                <Button size="xs" variant="outline" tone="neutral" onClick={() => setShown((n) => Math.min(CLIENTS.length, n + 1))} aria-label="Show more">+</Button>
              </div>
            </div>
            <div className="flex flex-col items-start gap-4 pt-7 [--pc-av-gap:var(--card)]">
              <AvatarGroup max={shown} tooltips>
                {CLIENTS.map((n) => (
                  <Avatar key={n} name={n} />
                ))}
              </AvatarGroup>
              <AvatarGroup size="sm" overlap="sm" shape="squircle" max={3}>
                {CLIENTS.slice(3).map((n) => (
                  <Avatar key={n} name={n} />
                ))}
              </AvatarGroup>
            </div>
            <span className="text-xs text-muted-foreground">Hover the groups: they fan out, names show on top.</span>
          </div>
        </div>

        <div className="overflow-hidden rounded-xl border bg-card">
          <div className="border-b px-4 py-3 text-sm font-medium">Team today</div>
          <ul className="divide-y [--pc-av-gap:var(--card)]">
            {TEAM.map((m) => (
              <li key={m.name} className="flex items-center gap-3 px-4 py-3">
                <Avatar size="md" name={m.name} src={m.img ? photo(m.img) : undefined} status={m.status} statusPulse={m.status === "online"} />
                <div className="min-w-0 flex-1">
                  <div className="truncate text-sm font-medium">{m.name}</div>
                  <div className="truncate text-xs text-muted-foreground">{m.role}</div>
                </div>
                <span className="shrink-0 text-xs text-muted-foreground tabular-nums">{m.today ? `${m.today} bookings` : "Off today"}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
