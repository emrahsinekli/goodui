"use client"

import * as React from "react"
import { CalendarDays, Heart, LayoutList, Map, Share2, Users } from "lucide-react"
import { Switch } from "@/components/ui/switch"
import { LiquidGlassButton, LiquidGlassToolbar, LiquidGlassToolbarItem } from "@/registry/components/buttons/liquid-glass-button"

const CSS = `
@keyframes pc-lg-demo-drift { 0%, 100% { transform: translate(0, 0) scale(1) } 50% { transform: translate(14%, 10%) scale(1.15) } }
.pc-lg-demo-blob { animation: pc-lg-demo-drift 12s ease-in-out infinite }
@media (prefers-reduced-motion: reduce) { .pc-lg-demo-blob { animation: none } }
`

const EVENTS = [
  { col: 0, row: 0, span: 2, c: "bg-sky-400", t: "Deep clean · Maya" },
  { col: 1, row: 1, span: 1, c: "bg-amber-400", t: "Quote call" },
  { col: 2, row: 0, span: 3, c: "bg-violet-500", t: "Move-out · Leo" },
  { col: 3, row: 2, span: 2, c: "bg-emerald-400", t: "Windows · Ana" },
  { col: 0, row: 3, span: 2, c: "bg-rose-400", t: "Carpet · Iris" },
  { col: 1, row: 3, span: 2, c: "bg-orange-400", t: "Office · Sam" },
  { col: 3, row: 0, span: 1, c: "bg-fuchsia-400", t: "Team sync" },
  { col: 2, row: 4, span: 1, c: "bg-cyan-400", t: "Restock" },
]

type Scene = "aurora" | "calendar" | "night"

function Backdrop({ scene }: { scene: Scene }) {
  if (scene === "calendar") {
    return (
      <div className="absolute inset-0 bg-white p-3">
        <div className="grid h-full grid-cols-4 grid-rows-5 gap-1.5">
          {EVENTS.map((e) => (
            <div
              key={e.t}
              className={`${e.c} rounded-md p-1.5 text-[10px] leading-tight font-semibold text-white/95`}
              style={{ gridColumn: e.col + 1, gridRow: `${e.row + 1} / span ${e.span}` }}
            >
              {e.t}
            </div>
          ))}
        </div>
      </div>
    )
  }
  const night = scene === "night"
  return (
    <div className={night ? "absolute inset-0 bg-[#0b0b1a]" : "absolute inset-0 bg-[#f6d6ff]"}>
      <div className={`pc-lg-demo-blob absolute -top-1/4 -left-1/4 size-[70%] rounded-full blur-2xl ${night ? "bg-indigo-600/70" : "bg-fuchsia-400"}`} />
      <div className={`pc-lg-demo-blob absolute top-1/4 -right-1/4 size-[65%] rounded-full blur-2xl [animation-delay:-4s] ${night ? "bg-cyan-500/50" : "bg-sky-400"}`} />
      <div className={`pc-lg-demo-blob absolute -bottom-1/3 left-1/4 size-[60%] rounded-full blur-2xl [animation-delay:-8s] ${night ? "bg-pink-600/50" : "bg-amber-300"}`} />
      <div className="absolute inset-0 bg-[repeating-linear-gradient(90deg,rgb(255_255_255/0.08)_0_2px,transparent_2px_28px)]" />
      <div className={`absolute inset-x-0 top-1/2 -translate-y-1/2 text-center text-5xl font-black tracking-tighter sm:text-7xl ${night ? "text-white/25" : "text-white/70"}`}>
        Saturday
      </div>
    </div>
  )
}

export default function LiquidGlassButtonDemo() {
  const [scene, setScene] = React.useState<Scene>("aurora")
  const [view, setView] = React.useState("calendar")
  const [fallback, setFallback] = React.useState(false)
  const [liked, setLiked] = React.useState(false)
  const [booked, setBooked] = React.useState(false)
  const [status, setStatus] = React.useState("Hover the glass to move the highlight")
  const tone = scene === "night" ? "dark" : "light"

  return (
    <div className="flex w-full max-w-xl flex-col gap-3">
      <style href="pc-liquid-glass-button-demo" precedence="default">
        {CSS}
      </style>
      <div className="relative h-80 w-full overflow-hidden rounded-2xl border">
        <Backdrop scene={scene} />
        <div className="relative flex h-full flex-col items-center justify-between p-4">
          <LiquidGlassToolbar tone={tone} fallback={fallback} value={view}
            onValueChange={(v) => {
              setView(v)
              setStatus(`Switched to ${v} view`)
            }}
            aria-label="View"
          >
            <LiquidGlassToolbarItem value="calendar" compact>
              <CalendarDays />
              <span>Calendar</span>
            </LiquidGlassToolbarItem>
            <LiquidGlassToolbarItem value="list" compact>
              <LayoutList />
              <span>List</span>
            </LiquidGlassToolbarItem>
            <LiquidGlassToolbarItem value="map" compact>
              <Map />
              <span>Map</span>
            </LiquidGlassToolbarItem>
            <LiquidGlassToolbarItem value="team" compact>
              <Users />
              <span>Team</span>
            </LiquidGlassToolbarItem>
          </LiquidGlassToolbar>
          <div className="flex items-center gap-3">
            <LiquidGlassButton tone={tone} fallback={fallback} size="icon" aria-label="Share schedule" onClick={() => setStatus("Share link for Saturday copied")}>
              <Share2 />
            </LiquidGlassButton>
            <LiquidGlassButton tone={tone} fallback={fallback} size="lg" onClick={() => setBooked((b) => !b)}>
              {booked ? "Booked · Sat 10:00" : "Book Saturday"}
            </LiquidGlassButton>
            <LiquidGlassButton tone={tone} fallback={fallback} size="icon" aria-label={liked ? "Remove favorite" : "Add to favorites"} aria-pressed={liked} onClick={() => setLiked((l) => !l)}>
              <Heart className={liked ? "fill-rose-500 text-rose-500" : ""} />
            </LiquidGlassButton>
          </div>
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div role="radiogroup" aria-label="Backdrop" className="inline-flex rounded-lg border bg-muted/50 p-0.5 text-xs">
          {(["aurora", "calendar", "night"] as Scene[]).map((s) => (
            <button
              key={s}
              type="button"
              role="radio"
              aria-checked={scene === s}
              onClick={() => setScene(s)}
              className={
                scene === s
                  ? "rounded-md bg-background px-3 py-1 font-medium capitalize shadow-xs outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
                  : "rounded-md px-3 py-1 text-muted-foreground capitalize outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
              }
            >
              {s}
            </button>
          ))}
        </div>
        <label className="flex items-center gap-2 text-xs text-muted-foreground">
          <Switch checked={fallback} onCheckedChange={setFallback} />
          No backdrop-filter
        </label>
      </div>
      <p className="text-xs text-muted-foreground" aria-live="polite">
        {status}
      </p>
    </div>
  )
}
