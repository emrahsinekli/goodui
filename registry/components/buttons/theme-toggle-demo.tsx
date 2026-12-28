"use client"

import * as React from "react"
import { CalendarDays, TrendingUp } from "lucide-react"
import { Switch } from "@/components/ui/switch"
import { ThemeToggle } from "@/registry/components/buttons/theme-toggle"

const BARS = [38, 52, 44, 70, 62, 84, 76]

export default function ThemeToggleDemo() {
  const [circle, setCircle] = React.useState(true)
  const [supported, setSupported] = React.useState<boolean | null>(null)
  const [theme, setTheme] = React.useState<string>("")

  React.useEffect(() => {
    setSupported(typeof (document as Document & { startViewTransition?: unknown }).startViewTransition === "function")
  }, [])

  const transition = circle ? "circle" : "none"

  return (
    <div className="flex w-full max-w-md flex-col gap-4">
      <div className="rounded-xl border bg-card shadow-sm">
        <div className="flex items-center gap-2 border-b px-4 py-2.5">
          <CalendarDays className="size-4 text-muted-foreground" />
          <span className="me-auto text-sm font-semibold">Bright Clean · Dashboard</span>
          <ThemeToggle transition={transition} onThemeChange={setTheme} />
        </div>
        <div className="grid grid-cols-2 gap-3 p-4">
          <div className="rounded-lg border bg-background p-3">
            <div className="text-xs text-muted-foreground">Bookings this week</div>
            <div className="mt-1 text-2xl font-semibold tabular-nums">128</div>
            <div className="mt-1 inline-flex items-center gap-1 text-xs text-emerald-700 dark:text-emerald-400">
              <TrendingUp className="size-3" /> 12% vs last week
            </div>
          </div>
          <div className="flex items-end gap-1 rounded-lg border bg-background p-3" aria-hidden="true">
            {BARS.map((h, i) => (
              <div key={i} className="flex-1 rounded-sm bg-[var(--chart-1)]" style={{ height: `${h}%`, opacity: 0.35 + i * 0.1 }} />
            ))}
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-4">
        <ThemeToggle transition={transition} className="border bg-background shadow-xs" />
        <ThemeToggle transition={transition} variant="pill" />
        <ThemeToggle transition={transition} duration={1100} className="size-11 bg-foreground text-background hover:bg-foreground/90" />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
        <label className="flex items-center gap-2">
          <Switch checked={circle} onCheckedChange={setCircle} /> Circular reveal
        </label>
        <span aria-live="polite">
          {supported === null ? "" : supported ? "View Transitions supported" : "No View Transitions · instant switch"}
          {theme && ` · now ${theme}`}
        </span>
      </div>
    </div>
  )
}
