"use client"

import * as React from "react"
import { Pause, Play, Radio, RotateCcw } from "lucide-react"
import { Button } from "@/components/ui/button"
import { GooduiTokens } from "@/lib/goodui-motion"
import { StreamingText } from "@/registry/components/ai/streaming-text"

const SUMMARY =
  "This week you took $4,280 across 38 appointments, up 12% on last week. Saturday was the busiest day with 11 bookings, and balayage brought in the most revenue at $1,260. Two clients cancelled inside 24 hours, so the deposit rule saved you $90. Next week already has 29 bookings on the calendar, which is 4 more than this time last week."

const CHUNKS = ["Looking at ", "the last 30 ", "days, no-shows ", "dropped from 9 to 3 ", "after you switched on ", "SMS reminders. ", "The three that still ", "happened were all ", "first-time clients ", "who booked through ", "Instagram, so a small ", "deposit for new ", "clients would likely ", "close the gap ", "entirely."]

type Speed = "slow" | "normal" | "fast"
const SPEEDS: Record<Speed, number> = { slow: 25, normal: 60, fast: 160 }

export default function StreamingTextDemo() {
  const [playing, setPlaying] = React.useState(true)
  const [speed, setSpeed] = React.useState<Speed>("normal")
  const [by, setBy] = React.useState<"char" | "word">("char")
  const [resetKey, setResetKey] = React.useState(0)
  const [done, setDone] = React.useState(false)

  // A fake SSE stream: chunks of uneven size arrive at uneven intervals; the component smooths them out.
  const [live, setLive] = React.useState("")
  const [liveOn, setLiveOn] = React.useState(false)
  const timer = React.useRef<number | undefined>(undefined)
  const startLive = () => {
    window.clearTimeout(timer.current)
    setLive("")
    setLiveOn(true)
    let i = 0
    const next = () => {
      setLive((t) => t + (CHUNKS[i] ?? ""))
      i++
      if (i < CHUNKS.length) timer.current = window.setTimeout(next, 80 + Math.random() * 420)
      else setLiveOn(false)
    }
    timer.current = window.setTimeout(next, 200)
  }
  React.useEffect(() => () => window.clearTimeout(timer.current), [])

  const replay = () => {
    setResetKey((k) => k + 1)
    setPlaying(true)
    setDone(false)
  }

  return (
    <div className="flex w-full max-w-xl flex-col gap-5">
      <GooduiTokens />
      <div className="rounded-xl bg-card p-4 text-card-foreground shadow-[var(--pc-e2)]">
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <Button variant="outline" size="sm" onClick={() => setPlaying((p) => !p)} disabled={done}>
            {playing ? <Pause /> : <Play />} {playing ? "Stop" : "Resume"}
          </Button>
          <Button variant="outline" size="sm" onClick={replay}>
            <RotateCcw /> Replay
          </Button>
          <div role="radiogroup" aria-label="Speed" className="ms-auto flex rounded-lg border bg-muted/40 p-0.5">
            {(Object.keys(SPEEDS) as Speed[]).map((s) => (
              <button
                key={s}
                type="button"
                role="radio"
                aria-checked={speed === s}
                onClick={() => setSpeed(s)}
                className="rounded-md px-2 py-1 text-xs font-medium text-foreground/65 capitalize outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 aria-checked:bg-background aria-checked:text-foreground aria-checked:shadow-sm"
              >
                {s}
              </button>
            ))}
          </div>
          <div role="radiogroup" aria-label="Reveal by" className="flex rounded-lg border bg-muted/40 p-0.5">
            {(["char", "word"] as const).map((b) => (
              <button
                key={b}
                type="button"
                role="radio"
                aria-checked={by === b}
                onClick={() => {
                  setBy(b)
                  replay()
                }}
                className="rounded-md px-2 py-1 text-xs font-medium text-foreground/65 capitalize outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 aria-checked:bg-background aria-checked:text-foreground aria-checked:shadow-sm"
              >
                {b}
              </button>
            ))}
          </div>
        </div>
        <p className="min-h-[7.5rem] text-[15px] leading-7">
          <StreamingText text={SUMMARY} speed={SPEEDS[speed]} by={by} playing={playing} resetKey={resetKey} onComplete={() => setDone(true)} />
        </p>
      </div>

      <div className="rounded-xl bg-card p-4 text-card-foreground shadow-[var(--pc-e2)]">
        <div className="mb-2 flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={startLive} disabled={liveOn}>
            <Radio /> {liveOn ? "Receiving chunks…" : "Simulate a live stream"}
          </Button>
          <span className="text-xs text-muted-foreground">{live ? `${live.length} chars received` : "Uneven chunks, smooth reveal"}</span>
        </div>
        <p className="min-h-[5rem] text-[15px] leading-7">
          {live || liveOn ? <StreamingText text={live} streaming={liveOn} speed={70} /> : <span className="text-muted-foreground">Press the button: chunks of different sizes arrive at random intervals and the text still flows evenly.</span>}
        </p>
      </div>
    </div>
  )
}
