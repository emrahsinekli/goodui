"use client"

import * as React from "react"
import { CalendarDays, Clock, MapPin, RefreshCw } from "lucide-react"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { SkeletonCircle, SkeletonLine, SkeletonSwap } from "@/registry/components/feedback/skeleton-auto"

const BOOKINGS = [
  { client: "Maya Chen", service: "Balayage + gloss", time: "2:30 PM", staff: "Priya" },
  { client: "Diego Alvarez", service: "Skin fade", time: "3:15 PM", staff: "Sam" },
  { client: "Lena Fischer", service: "Brow lamination", time: "4:00 PM", staff: "Maya" },
]

export default function SkeletonAutoDemo() {
  const [loading, setLoading] = React.useState(true)
  const [hold, setHold] = React.useState(false)
  const timer = React.useRef<number | undefined>(undefined)

  const reload = React.useCallback(() => {
    window.clearTimeout(timer.current)
    setLoading(true)
    timer.current = window.setTimeout(() => setLoading(false), 1800)
  }, [])

  React.useEffect(() => {
    reload()
    return () => window.clearTimeout(timer.current)
  }, [reload])

  const isLoading = loading || hold

  return (
    <div className="flex w-full max-w-3xl flex-col items-center gap-6">
      <div className="grid w-full gap-4 md:grid-cols-[1fr_1.25fr]">
        {/* Traced automatically from the real markup. */}
        <SkeletonSwap loading={isLoading} className="rounded-xl border bg-card p-5">
          <div className="flex items-center gap-3">
            <Avatar className="size-12" data-skeleton>
              <AvatarFallback className="text-foreground/75">MC</AvatarFallback>
            </Avatar>
            <div className="min-w-0">
              <div className="font-semibold">Maya Chen</div>
              <div className="text-sm text-muted-foreground">maya.chen@hey.com</div>
            </div>
            <Badge variant="secondary" className="ml-auto" data-skeleton>
              VIP
            </Badge>
          </div>
          <div className="mt-5 grid grid-cols-3 gap-3 text-center">
            {[
              ["Visits", "24"],
              ["Spent", "$2,140"],
              ["No-shows", "0"],
            ].map(([k, v]) => (
              <div key={k} className="rounded-lg bg-muted/50 p-2">
                <div className="text-lg font-semibold">{v}</div>
                <div className="text-xs text-muted-foreground">{k}</div>
              </div>
            ))}
          </div>
          <p className="mt-4 text-sm text-muted-foreground">Prefers Priya for color. Allergic to PPD, patch test before every appointment.</p>
        </SkeletonSwap>

        <SkeletonSwap loading={isLoading} className="rounded-xl border bg-card p-5">
          <div className="mb-3 flex items-center gap-2 text-sm font-semibold">
            <CalendarDays className="size-4" /> Today
          </div>
          <ul className="divide-y">
            {BOOKINGS.map((b) => (
              <li key={b.client} className="flex items-center gap-3 py-2.5">
                <Avatar className="size-8" data-skeleton>
                  <AvatarFallback className="text-xs text-foreground/75">
                    {b.client
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </AvatarFallback>
                </Avatar>
                <div className="min-w-0 flex-1">
                  <div className="truncate text-sm font-medium">{b.client}</div>
                  <div className="truncate text-xs text-muted-foreground">
                    {b.service} · with {b.staff}
                  </div>
                </div>
                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Clock className="size-3.5" /> {b.time}
                </div>
              </li>
            ))}
          </ul>
        </SkeletonSwap>
      </div>

      {/* Hand-made skeleton through `fallback`, built from the primitives. */}
      <SkeletonSwap
        loading={isLoading}
        className="w-full rounded-xl border bg-card p-4"
        fallback={
          <div className="flex items-center gap-3">
            <SkeletonCircle size={36} />
            <div className="flex flex-1 flex-col gap-2">
              <SkeletonLine width="45%" />
              <SkeletonLine width="70%" className="h-2.5" />
            </div>
          </div>
        }
      >
        <div className="flex items-center gap-3">
          <div className="grid size-9 place-items-center rounded-full bg-primary/10 text-primary">
            <MapPin className="size-4" />
          </div>
          <div className="text-sm">
            <div className="font-medium">Glow Studio · Downtown</div>
            <div className="text-muted-foreground">418 Market St · open until 8 PM · 3 chairs free</div>
          </div>
        </div>
      </SkeletonSwap>

      <div className="flex flex-wrap items-center justify-center gap-4">
        <Button size="sm" onClick={reload} disabled={hold}>
          <RefreshCw /> Reload
        </Button>
        <div className="flex items-center gap-2">
          <Switch id="sk-hold" checked={hold} onCheckedChange={(v) => setHold(v)} />
          <Label htmlFor="sk-hold" className="text-sm">
            Keep loading
          </Label>
        </div>
      </div>
    </div>
  )
}
