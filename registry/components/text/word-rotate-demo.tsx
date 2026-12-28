"use client"

import * as React from "react"
import { CalendarCheck2, ChevronLeft, ChevronRight, Pause, Play, RefreshCw } from "lucide-react"
import { Button } from "@/components/ui/button"
import { WordRotate } from "@/registry/components/text/word-rotate"

const BUSINESSES = ["hair salons", "dental clinics", "dog groomers", "personal trainers", "tutors"]
const SLOTS = ["Today, 2:30 PM", "Tomorrow, 9:00 AM", "Fri, 11:15 AM", "Sat, 10:45 AM"]
const CALENDARS = ["Google Calendar", "Outlook", "iCloud", "Calendly"]

export default function WordRotateDemo() {
  const [index, setIndex] = React.useState(0)
  const [paused, setPaused] = React.useState(false)
  const n = BUSINESSES.length

  return (
    <div className="flex w-full max-w-2xl flex-col items-center gap-8 text-center">
      <h2 className="text-3xl font-semibold tracking-tight sm:text-5xl">
        Online booking for
        <br />
        <WordRotate
          words={BUSINESSES}
          index={index}
          onIndexChange={setIndex}
          paused={paused}
          align="center"
          className="text-sky-600 dark:text-sky-400"
        />
      </h2>

      <div className="flex flex-wrap items-center justify-center gap-3 text-sm">
        <div className="inline-flex items-center gap-2 rounded-lg border bg-card px-3 py-2 shadow-xs">
          <CalendarCheck2 className="size-4 text-emerald-600 dark:text-emerald-400" />
          <span className="text-muted-foreground">Next opening</span>
          <WordRotate words={SLOTS} interval={2000} paused={paused} className="font-medium" />
        </div>
        <div className="inline-flex items-center gap-2 rounded-full border bg-muted/40 px-3 py-1.5 text-muted-foreground">
          <RefreshCw className="size-3.5" />
          Syncing with
          <WordRotate words={CALENDARS} interval={1700} paused={paused} className="font-medium text-foreground" />
        </div>
      </div>

      <div className="flex items-center gap-2">
        <Button size="icon-sm" variant="outline" aria-label="Previous word" onClick={() => setIndex((i) => (i - 1 + n) % n)}>
          <ChevronLeft />
        </Button>
        <Button size="sm" variant="outline" onClick={() => setPaused((p) => !p)}>
          {paused ? <Play /> : <Pause />} {paused ? "Resume" : "Pause"}
        </Button>
        <Button size="icon-sm" variant="outline" aria-label="Next word" onClick={() => setIndex((i) => (i + 1) % n)}>
          <ChevronRight />
        </Button>
      </div>
    </div>
  )
}
