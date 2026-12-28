"use client"

import * as React from "react"
import { RotateCcw, TriangleAlert } from "lucide-react"
import { Button } from "@/components/ui/button"
import { AgentPlan, type PlanStep, type PlanStepStatus } from "@/registry/components/ai/agent-plan"

type Leaf = { id: string; title: string; detail?: string }
const PLAN: (Leaf & { steps?: Leaf[] })[] = [
  { id: "read", title: "Read the current booking rules", detail: "lib/pricing.ts, deposits.md" },
  {
    id: "deposit",
    title: "Add a deposit for first-time Instagram bookings",
    steps: [
      { id: "schema", title: "Add `source` to the bookings table", detail: "migration 0042_booking_source.sql" },
      { id: "rule", title: "Charge 20% when source is instagram and the client is new" },
      { id: "copy", title: "Update the checkout copy", detail: "Explain the refund window" },
    ],
  },
  { id: "tests", title: "Run the pricing tests", detail: "vitest run tests/pricing" },
  { id: "preview", title: "Open a preview link for Lena to approve" },
  { id: "deploy", title: "Deploy to production" },
]

// Leaves in execution order, so the simulation can tick through them.
const ORDER = PLAN.flatMap((s) => (s.steps ? s.steps.map((c) => c.id) : [s.id]))

export default function AgentPlanDemo() {
  const [tick, setTick] = React.useState(0)
  const [fail, setFail] = React.useState(false)
  const [run, setRun] = React.useState(0)

  React.useEffect(() => {
    setTick(0)
    const timers: number[] = []
    for (let i = 1; i <= ORDER.length + 1; i++) timers.push(window.setTimeout(() => setTick(i), 500 + i * 1100))
    return () => timers.forEach((t) => window.clearTimeout(t))
  }, [run, fail])

  const statusOf = (id: string): PlanStepStatus => {
    const i = ORDER.indexOf(id)
    const failAt = fail ? ORDER.indexOf("tests") : -1
    if (failAt >= 0 && i > failAt && tick > failAt) return "skipped"
    if (failAt >= 0 && i === failAt && tick > failAt) return "error"
    if (tick > i) return "done"
    if (tick === i) return "active"
    return "pending"
  }
  const parentStatus = (kids: Leaf[]): PlanStepStatus => {
    const s = kids.map((k) => statusOf(k.id))
    if (s.every((x) => x === "done")) return "done"
    if (s.some((x) => x === "error")) return "error"
    if (s.some((x) => x === "active" || x === "done")) return "active"
    if (s.every((x) => x === "skipped")) return "skipped"
    return "pending"
  }
  const steps: PlanStep[] = PLAN.map((s) => ({
    ...s,
    status: s.steps ? parentStatus(s.steps) : statusOf(s.id),
    steps: s.steps?.map((c) => ({ ...c, status: statusOf(c.id) })),
  }))

  return (
    <div className="flex w-full max-w-xl flex-col gap-3">
      <div className="flex flex-wrap items-center gap-2">
        <Button variant="outline" size="sm" onClick={() => setRun((r) => r + 1)}>
          <RotateCcw /> Replay
        </Button>
        <Button variant={fail ? "secondary" : "outline"} size="sm" aria-pressed={fail} onClick={() => setFail((f) => !f)}>
          <TriangleAlert /> {fail ? "Tests fail" : "Tests pass"}
        </Button>
      </div>
      <AgentPlan title="Deposit for Instagram bookings" steps={steps} />
    </div>
  )
}
