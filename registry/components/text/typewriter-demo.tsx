"use client"

import * as React from "react"
import { Check, RotateCcw, Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Typewriter } from "@/registry/components/text/typewriter"

const SEARCH = ["Search “Sarah Chen”", "Find invoice INV-2041", "Show bookings next Friday", "Clients who haven't rebooked"]
const SCRIPT = [
  { cmd: "git push origin main", out: ["Enumerating 214 objects, done.", "main -> main"] },
  { cmd: "npm run deploy -- --env production", out: ["Built booking-app in 18.4s", "Migrated 3 tables"] },
  { cmd: "curl -I bookings.lumenspa.com", out: ["HTTP/2 200", "Live in 2 regions"] },
]

export default function TypewriterDemo() {
  const [run, setRun] = React.useState(0)
  const [step, setStep] = React.useState(0)
  const [query, setQuery] = React.useState("")
  const [focused, setFocused] = React.useState(false)
  const timer = React.useRef<number | undefined>(undefined)
  React.useEffect(() => () => window.clearTimeout(timer.current), [])

  const restart = () => {
    window.clearTimeout(timer.current)
    setStep(0)
    setRun((r) => r + 1)
  }
  const next = () => {
    timer.current = window.setTimeout(() => setStep((s) => s + 1), 750)
  }
  React.useEffect(() => {
    if (step < SCRIPT.length) return
    timer.current = window.setTimeout(restart, 3200)
  }, [step])

  return (
    <div className="flex w-full max-w-2xl flex-col gap-6">
      <div dir="ltr" className="overflow-hidden rounded-xl bg-zinc-950 text-zinc-100 shadow-[var(--pc-e3)] ring-1 ring-white/10">
        <div className="flex h-9 items-center gap-1.5 border-b border-white/10 px-3.5">
          <span className="size-2.5 rounded-full bg-white/15" />
          <span className="size-2.5 rounded-full bg-white/15" />
          <span className="size-2.5 rounded-full bg-white/15" />
          <span className="ms-2 text-xs text-zinc-400">booking-app</span>
        </div>
        <div className="flex h-72 flex-col gap-1 overflow-hidden p-4 font-mono text-[13px] leading-6">
          {SCRIPT.slice(0, step + 1).map((line, i) => (
            <React.Fragment key={`${run}-${i}`}>
              <Typewriter phrases={line.cmd} loop={false} typeSpeed={34} startDelay={350} prompt="$" caretStyle="block" caret={i === step} onPhraseComplete={i === step ? next : undefined} className="block truncate" />
              {i < step &&
                line.out.map((o, j) => (
                  <span key={o} className="flex items-center gap-2 truncate text-zinc-400">
                    {j === line.out.length - 1 && <Check className="size-3.5 shrink-0 text-emerald-400" aria-hidden="true" />}
                    {o}
                  </span>
                ))}
            </React.Fragment>
          ))}
        </div>
      </div>

      <div className="relative">
        <Search className="pointer-events-none absolute start-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
        <Input
          aria-label="Search clients, invoices and bookings"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          className="h-9 ps-8"
        />
        {!query && (
          <span className="pointer-events-none absolute start-8 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">
            <Typewriter phrases={SEARCH} paused={focused} typeSpeed={46} deleteSpeed={22} pause={1300} caret={!focused} />
          </span>
        )}
      </div>

      <div className="flex justify-center">
        <Button size="sm" variant="outline" onClick={restart}>
          <RotateCcw /> Restart
        </Button>
      </div>
    </div>
  )
}
