"use client"

import * as React from "react"
import { CalendarCheck, Check, Layers, ListChecks, Pause, Play, RotateCcw } from "lucide-react"
import { Button } from "@/components/ui/button"
import { MultiStepLoader } from "@/registry/components/feedback/multi-step-loader"

const BOOKING_STEPS = [
  { label: "Checking availability…", description: "Thu, Nov 6 · 2:30 PM with Priya" },
  { label: "Reserving your slot…", description: "Held for you for 10 minutes" },
  { label: "Charging the $40 deposit…", description: "Visa ending 4242" },
  { label: "Sending confirmation…", description: "Email and SMS to Maya Chen" },
]

const IMPORT_STEPS = ["Reading clients.csv", "Matching 1,240 clients", "Merging 18 duplicates", "Importing visit history", "Rebuilding search index"]

export default function MultiStepLoaderDemo() {
  const [run, setRun] = React.useState(0)
  const [running, setRunning] = React.useState(true)
  const [open, setOpen] = React.useState(false)
  const [overlayRun, setOverlayRun] = React.useState(0)
  const [added, setAdded] = React.useState(false)
  const [list, setList] = React.useState(false)
  const [finished, setFinished] = React.useState(0)

  // Replays by itself so the moment is never missed, unless the visitor took the action.
  React.useEffect(() => {
    if (!finished || added) return
    const id = window.setTimeout(() => setRun((r) => r + 1), 3200)
    return () => window.clearTimeout(id)
  }, [finished, added])

  return (
    <div className="flex w-full max-w-md flex-col items-center gap-5">
      <div className="grid min-h-36 w-full place-items-center rounded-2xl bg-muted/50 p-4 shadow-[var(--pc-well)]">
      <MultiStepLoader
        key={run}
        display={list ? "list" : "line"}
        onComplete={() => setFinished((f) => f + 1)}
        steps={BOOKING_STEPS}
        running={running}
        stepDuration={[1100, 900, 1300, 1000]}
        title="Booking Balayage + gloss"
        successTitle="You're booked"
        successDescription="Thu, Nov 6 · 2:30 PM · Glow Studio"
        successAction={
          <Button size="sm" variant="outline" onClick={() => setAdded(true)} disabled={added}>
            {added ? <Check /> : <CalendarCheck />} {added ? "Added to calendar" : "Add to calendar"}
          </Button>
        }
      />
      </div>
      <div className="flex flex-wrap justify-center gap-2">
        <Button variant="outline" size="sm" onClick={() => setList((v) => !v)}>
          <ListChecks /> {list ? "As one line" : "As a list"}
        </Button>
        <Button variant="outline" size="sm" onClick={() => setRunning((r) => !r)}>
          {running ? <Pause /> : <Play />} {running ? "Pause" : "Resume"}
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={() => {
            setRunning(true)
            setAdded(false)
            setRun((r) => r + 1)
          }}
        >
          <RotateCcw /> Run again
        </Button>
        <Button
          size="sm"
          onClick={() => {
            setOverlayRun((r) => r + 1)
            setOpen(true)
          }}
        >
          <Layers /> Open as overlay
        </Button>
      </div>
      <MultiStepLoader
        key={`overlay-${overlayRun}`}
        variant="overlay"
        open={open}
        onOpenChange={setOpen}
        steps={IMPORT_STEPS}
        stepDuration={850}
        title="Importing from Square"
        successTitle="1,222 clients imported"
        successDescription="18 duplicates were merged into existing profiles."
        successAction={
          <Button size="sm" onClick={() => setOpen(false)}>
            Done
          </Button>
        }
      />
    </div>
  )
}
