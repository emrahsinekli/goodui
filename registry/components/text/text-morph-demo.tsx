"use client"

import * as React from "react"
import { Check, ChevronRight, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { TextMorph } from "@/registry/components/text/text-morph"
import { cn } from "@/lib/utils"

const STATUSES = [
  { label: "Pending", dot: "bg-amber-500" },
  { label: "Confirmed", dot: "bg-sky-500" },
  { label: "Checked in", dot: "bg-violet-500" },
  { label: "Completed", dot: "bg-emerald-500" },
]

export default function TextMorphDemo() {
  const [phase, setPhase] = React.useState<"idle" | "busy" | "done">("idle")
  const [status, setStatus] = React.useState(0)
  const [yearly, setYearly] = React.useState(false)
  const timer = React.useRef<ReturnType<typeof setTimeout>>(undefined)

  React.useEffect(() => () => clearTimeout(timer.current), [])

  const confirm = () => {
    if (phase === "busy") return
    if (phase === "done") return setPhase("idle")
    setPhase("busy")
    timer.current = setTimeout(() => setPhase("done"), 1200)
  }

  const label = phase === "idle" ? "Confirm booking" : phase === "busy" ? "Confirming" : "Booked"

  return (
    <div className="flex w-full max-w-md flex-col gap-4">
      <div className="flex items-center justify-between gap-4 rounded-xl border bg-card p-4 shadow-xs">
        <div className="min-w-0">
          <div className="truncate text-sm font-medium">Deep tissue massage</div>
          <div className="text-sm text-muted-foreground">Thu, Nov 14 · 14:30 · 60 min</div>
        </div>
        <Button
          onClick={confirm}
          className={cn("w-40 shrink-0", phase === "done" && "bg-emerald-600 text-white hover:bg-emerald-600/90 dark:bg-emerald-500")}
        >
          {phase === "busy" ? <Loader2 className="animate-spin motion-reduce:animate-none" /> : phase === "done" ? <Check /> : null}
          <TextMorph text={label} />
        </Button>
      </div>

      <div className="flex items-center justify-between gap-4 rounded-xl border bg-card p-4 shadow-xs">
        <div className="min-w-0">
          <div className="truncate text-sm font-medium">Maya Patel · Balayage</div>
          <span className="mt-1 inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-xs font-medium">
            <span className={cn("size-1.5 rounded-full transition-colors", STATUSES[status].dot)} />
            <TextMorph text={STATUSES[status].label} />
          </span>
        </div>
        <Button variant="outline" size="sm" onClick={() => setStatus((s) => (s + 1) % STATUSES.length)}>
          Advance <ChevronRight />
        </Button>
      </div>

      <div className="flex items-center justify-between gap-4 rounded-xl border bg-card p-4 shadow-xs">
        <div>
          <div className="text-sm text-muted-foreground">Growth plan</div>
          <TextMorph text={yearly ? "$470 / year" : "$49 / month"} className="text-2xl font-semibold tracking-tight tabular-nums" />
        </div>
        <label className="flex items-center gap-2 text-sm">
          <Switch checked={yearly} onCheckedChange={(v) => setYearly(v)} aria-label="Bill yearly" />
          Yearly
        </label>
      </div>
    </div>
  )
}
