"use client"

import * as React from "react"
import { CalendarDays, CheckCircle2, Eye, EyeOff, FileText, LayoutDashboard, RotateCcw, Users } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ScrambleText } from "@/registry/components/text/scramble-text"

const NAV = [
  { label: "Dashboard", icon: LayoutDashboard },
  { label: "Bookings", icon: CalendarDays },
  { label: "Clients", icon: Users },
  { label: "Invoices", icon: FileText },
]

export default function ScrambleTextDemo() {
  const [run, setRun] = React.useState(0)
  const [revealed, setRevealed] = React.useState(false)
  const [active, setActive] = React.useState("Bookings")

  return (
    <div className="flex w-full max-w-xl flex-col gap-6">
      <div className="rounded-xl border bg-card p-5 shadow-xs">
        <div className="flex items-center gap-2 text-sm text-emerald-700 dark:text-emerald-400">
          <CheckCircle2 className="size-4" />
          <ScrambleText text="Booking confirmed" replay={run} className="font-mono text-xs tracking-wider uppercase" />
        </div>
        <ScrambleText
          text="Thu 14:30 · Dr. Amelia Hart · Room 3"
          trigger="view"
          replay={run}
          duration={1200}
          className="mt-2 block font-mono text-lg font-medium tracking-tight sm:text-xl"
        />
        <div className="mt-1 text-sm text-muted-foreground">Ref BK-20419 · reminder sent by SMS</div>
      </div>

      <div className="rounded-xl border bg-card p-4 shadow-xs">
        <div className="text-sm font-medium">Live API key</div>
        <div className="mt-2 flex items-center gap-2">
          <code className="min-w-0 flex-1 truncate rounded-md bg-muted px-2.5 py-1.5 font-mono text-sm">
            {revealed ? <ScrambleText text="pk_live_51NfQ8x2KcA9vRm" trigger="mount" duration={700} /> : "pk_live_••••••••••••••••"}
          </code>
          <Button size="sm" variant="outline" onClick={() => setRevealed((r) => !r)}>
            {revealed ? <EyeOff /> : <Eye />} {revealed ? "Hide" : "Reveal"}
          </Button>
        </div>
      </div>

      <nav aria-label="Demo navigation" className="flex flex-wrap gap-1 rounded-xl border bg-card p-1 shadow-xs">
        {NAV.map(({ label, icon: Icon }) => (
          <button
            key={label}
            type="button"
            aria-current={active === label ? "page" : undefined}
            onClick={() => setActive(label)}
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg px-3 py-1.5 text-sm text-muted-foreground transition-colors outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 aria-[current=page]:bg-muted aria-[current=page]:text-foreground"
          >
            <Icon className="size-4" />
            <ScrambleText text={label} trigger="hover" duration={450} speed={35} scrambledClassName="text-current opacity-60" />
          </button>
        ))}
      </nav>

      <div className="flex justify-center">
        <Button size="sm" variant="outline" onClick={() => setRun((r) => r + 1)}>
          <RotateCcw /> Replay
        </Button>
      </div>
    </div>
  )
}
