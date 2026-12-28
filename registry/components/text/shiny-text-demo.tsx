"use client"

import * as React from "react"
import { AnimatePresence, motion } from "motion/react"
import { ArrowRight, ChevronRight, Loader2, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { GooduiTokens } from "@/lib/goodui-motion"
import { ShinyText } from "@/registry/components/text/shiny-text"

const SPEEDS = [
  { label: "Slow", value: 4.2 },
  { label: "Normal", value: 2.8 },
  { label: "Fast", value: 1.8 },
]

export default function ShinyTextDemo() {
  const [speed, setSpeed] = React.useState(1)
  const [open, setOpen] = React.useState(false)
  const [shown, setShown] = React.useState(4)
  const d = SPEEDS[speed].value

  return (
    <div className="flex w-full max-w-xl flex-col items-center gap-7 text-center">
      <GooduiTokens />
      <div className="flex flex-col items-center gap-2">
        <button
          type="button"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
          className="inline-flex items-center gap-2 rounded-full bg-background px-3 py-1 text-sm pc-press shadow-[var(--pc-e1)] outline-none hover:bg-muted/60 focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          <Sparkles className="size-3.5 text-amber-500" />
          <ShinyText duration={d}>New: AI receptionist</ShinyText>
          <ArrowRight className="size-3.5 text-muted-foreground" />
        </button>
        <AnimatePresence initial={false}>
          {open && (
            <motion.p
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="max-w-sm overflow-hidden text-sm text-muted-foreground"
            >
              Answers calls 24/7, books into your real availability and texts the client a confirmation.
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      <h2 className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
        <ShinyText tone="metal" duration={d * 1.5} spread={12}>Booked solid, without the back-and-forth.</ShinyText>
      </h2>

      <div className="flex w-full max-w-sm flex-col gap-2 rounded-xl bg-card p-3 text-start text-sm shadow-[var(--pc-e2)]">
        <div className="flex items-center gap-2">
          <Loader2 className="size-4 animate-spin text-muted-foreground motion-reduce:animate-none" />
          <ShinyText duration={d * 0.8}>Syncing 3 calendars…</ShinyText>
        </div>
        <ul className="divide-y text-sm">
          {["Maya Patel · Balayage · 10:00", "Jonah Reed · Beard trim · 11:30", "Ana Silva · Cut & style · 13:15", "Leo Park · Colour refresh · 15:00", "Priya Shah · Blow-dry · 16:30"]
            .slice(0, shown)
            .map((row) => (
              <li key={row} className="py-1.5 text-muted-foreground">
                {row}
              </li>
            ))}
        </ul>
        <button
          type="button"
          onClick={() => setShown((s) => (s === 4 ? 5 : 4))}
          className="inline-flex items-center gap-1 self-start rounded-md text-sm font-medium outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          <ShinyText trigger="hover" duration={1.6}>
            {shown === 4 ? "View all 5 bookings today" : "Show fewer"}
          </ShinyText>
          <ChevronRight className="size-3.5 text-muted-foreground" />
        </button>
      </div>

      <div className="inline-flex rounded-lg border p-0.5" role="group" aria-label="Sweep speed">
        {SPEEDS.map((o, i) => (
          <Button key={o.label} size="sm" variant={speed === i ? "secondary" : "ghost"} aria-pressed={speed === i} onClick={() => setSpeed(i)}>
            {o.label}
          </Button>
        ))}
      </div>
    </div>
  )
}
