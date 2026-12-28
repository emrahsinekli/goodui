"use client"

import * as React from "react"
import { RotateCcw } from "lucide-react"
import { Button } from "@/components/ui/button"
import { EvalScore } from "@/registry/components/ai/eval-score"

type Run = { tone: number; accuracy: number; brevity: number; compliance: number }
const FIRST: Run = { tone: 90, accuracy: 78, brevity: 66, compliance: 96 }
const overall = (r: Run) => Math.round((r.tone + r.accuracy * 2 + r.brevity + r.compliance * 2) / 6)

export default function EvalScoreDemo() {
  const [run, setRun] = React.useState<Run>(FIRST)
  const [history, setHistory] = React.useState<number[]>([74, 81, 69])
  const rerun = () => {
    const jitter = (v: number) => Math.max(40, Math.min(100, v + Math.round((Math.random() - 0.45) * 22)))
    const next = { tone: jitter(run.tone), accuracy: jitter(run.accuracy), brevity: jitter(run.brevity), compliance: jitter(run.compliance) }
    setRun(next)
    setHistory((h) => [...h.slice(-2), overall(next)])
  }

  return (
    <div className="flex w-full max-w-xl flex-col gap-4">
      <div className="flex items-center gap-2">
        <p className="text-sm text-muted-foreground">Win-back SMS draft, judged by the eval model.</p>
        <Button variant="outline" size="sm" className="ms-auto shrink-0" onClick={rerun}>
          <RotateCcw /> Re-run eval
        </Button>
      </div>
      <EvalScore
        label="Win-back SMS · Maya Chen"
        score={overall(run)}
        threshold={70}
        criteria={[
          { label: "Tone", score: run.tone, note: "Warm, not pushy" },
          { label: "Accuracy", score: run.accuracy, note: "Service, price and stylist match the records" },
          { label: "Brevity", score: run.brevity, threshold: 75, note: "Fits one SMS segment" },
          { label: "Compliance", score: run.compliance, threshold: 90, note: "Opt-out line present, no claims about results" },
        ]}
      />
      <div className="flex flex-col gap-2 rounded-xl border bg-card p-4 text-card-foreground">
        <div className="text-[11px] font-medium tracking-wide text-muted-foreground uppercase">Previous runs</div>
        {history.map((s, i) => (
          <EvalScore key={i} variant="inline" label={`Run ${i + 1}`} score={s} threshold={70} size="sm" />
        ))}
        <div className="mt-1 flex flex-wrap items-center gap-2 text-sm">
          <span className="text-muted-foreground">Badges:</span>
          <EvalScore variant="badge" score={0.93} max={1} threshold={0.8} percent />
          <EvalScore variant="badge" score={67} threshold={70} />
          <EvalScore variant="badge" score={41} threshold={70} size="sm" />
          <EvalScore variant="badge" score={4.6} max={5} />
        </div>
      </div>
    </div>
  )
}
