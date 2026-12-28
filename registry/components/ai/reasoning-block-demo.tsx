"use client"

import * as React from "react"
import { RotateCcw } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ReasoningBlock, type ReasoningStep } from "@/registry/components/ai/reasoning-block"

const STEPS: ReasoningStep[] = [
  { id: "1", title: "Reading the last 90 days of bookings", detail: "412 appointments, 188 clients" },
  { id: "2", title: "Working out each client's usual interval", detail: "Median gap between visits per service" },
  { id: "3", title: "Flagging clients who are overdue by 2× their interval" },
  { id: "4", title: "Ranking the list by lifetime value", detail: "Maya Chen, Diego Alvarez and Priya Nair come out on top" },
  { id: "5", title: "Drafting a short, friendly summary" },
]

export default function ReasoningBlockDemo() {
  const [count, setCount] = React.useState(0)
  const [thinking, setThinking] = React.useState(true)
  const [run, setRun] = React.useState(0)

  React.useEffect(() => {
    setCount(0)
    setThinking(true)
    const timers = STEPS.map((_, i) => window.setTimeout(() => setCount(i + 1), 400 + i * 1100))
    timers.push(window.setTimeout(() => setThinking(false), 400 + STEPS.length * 1100))
    return () => timers.forEach((t) => window.clearTimeout(t))
  }, [run])

  return (
    <div className="flex w-full max-w-xl flex-col gap-5">
      <div className="rounded-xl border bg-card p-4 text-card-foreground">
        <div className="mb-3 flex items-center gap-2">
          <p className="text-sm text-muted-foreground">Live: steps arrive while the model thinks.</p>
          <Button variant="outline" size="sm" className="ms-auto" onClick={() => setRun((r) => r + 1)}>
            <RotateCcw /> Replay
          </Button>
        </div>
        <ReasoningBlock key={run} thinking={thinking} steps={STEPS.slice(0, count)} />
        {!thinking && <p className="mt-3 text-[15px] leading-7">14 clients are overdue. The three worth a personal message first are Maya, Diego and Priya; together they're about $540 a month when they visit on schedule.</p>}
      </div>

      <div className="rounded-xl border bg-card p-4 text-card-foreground">
        <p className="mb-2 text-sm text-muted-foreground">Finished, with the duration from the API and the reasoning expanded:</p>
        <ReasoningBlock duration={8.7} defaultOpen steps={[{ title: "Checked Saturday's capacity: Lena has one 150-minute gap" }, { title: "Balayage needs 150 minutes including processing time" }, { title: "11:15 keeps the lunch break intact" }]}>
          The 11:15 slot is the only one that fits a full balayage without pushing Lena's 14:00 client. I will hold it for ten minutes while the SMS goes out.
        </ReasoningBlock>
      </div>
    </div>
  )
}
