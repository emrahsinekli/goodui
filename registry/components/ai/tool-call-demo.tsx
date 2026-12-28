"use client"

import * as React from "react"
import { Calendar, MessageSquareText, RotateCcw, Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ToolCall, type ToolCallStatus } from "@/registry/components/ai/tool-call"

type Call = { name: string; icon: React.ReactNode; args: Record<string, unknown>; output?: string; error?: string; ms: number }

const CALLS: Call[] = [
  {
    name: "search_bookings",
    icon: <Search />,
    args: { client: "Maya Chen", range: "last 90 days", status: "completed" },
    output: `[
  { "id": "bk_8841", "service": "Balayage", "starts_at": "2026-09-02T11:15", "total": 180 },
  { "id": "bk_8402", "service": "Gloss + trim", "starts_at": "2026-07-19T10:00", "total": 95 },
  { "id": "bk_8017", "service": "Balayage", "starts_at": "2026-06-07T11:15", "total": 180 }
]`,
    ms: 1400,
  },
  {
    name: "find_free_slot",
    icon: <Calendar />,
    args: { stylist: "Lena", duration: 150, after: "2026-11-07", prefer: "weekend morning" },
    output: "Sat 8 Nov · 11:15–13:45 with Lena (held for 10 minutes)",
    ms: 900,
  },
  {
    name: "send_sms",
    icon: <MessageSquareText />,
    args: { to: "+1 415 555 0142", template: "win_back", slot: "Sat 8 Nov 11:15" },
    error: "Carrier rejected the message: this number opted out of marketing SMS on 12 Oct. Try email instead.",
    ms: 1100,
  },
]

export default function ToolCallDemo() {
  const [status, setStatus] = React.useState<ToolCallStatus[]>(() => CALLS.map(() => "pending"))
  const [run, setRun] = React.useState(0)

  React.useEffect(() => {
    const timers: number[] = []
    let at = 300
    setStatus(CALLS.map(() => "pending"))
    CALLS.forEach((c, i) => {
      timers.push(window.setTimeout(() => setStatus((s) => s.map((x, j) => (j === i ? "running" : x))), at))
      at += c.ms
      timers.push(window.setTimeout(() => setStatus((s) => s.map((x, j) => (j === i ? (c.error ? "error" : "success") : x))), at))
      at += 250
    })
    return () => timers.forEach((t) => window.clearTimeout(t))
  }, [run])

  return (
    <div className="flex w-full max-w-xl flex-col gap-4">
      <div className="flex items-center gap-2">
        <p className="text-sm text-muted-foreground">Aiko is booking Maya's win-back appointment.</p>
        <Button variant="outline" size="sm" className="ms-auto" onClick={() => setRun((r) => r + 1)}>
          <RotateCcw /> Run again
        </Button>
      </div>
      <div className="flex flex-col gap-2">
        {CALLS.map((c, i) => (
          <ToolCall key={`${run}-${c.name}`} name={c.name} icon={c.icon} args={c.args} status={status[i] ?? "pending"} output={status[i] === "success" ? c.output : undefined} error={c.error} defaultOpen={i === 2} />
        ))}
      </div>
      <div className="rounded-xl border bg-card p-3 text-sm text-card-foreground">
        <p className="mb-2 text-muted-foreground">Inline variant, inside a message:</p>
        <ToolCall variant="inline" name="get_client" args={{ id: "cl_2291" }} status="success" duration={312} output={`{ "name": "Maya Chen", "lifetime_value": 2140, "visits": 14, "last_visit": "2026-09-02" }`} />
        <ToolCall variant="inline" name="read_policy" title="Reading the cancellation policy" args="deposits.md" status="success" duration={88} output="Deposits: 20% for new clients, refundable up to 24h before." />
      </div>
    </div>
  )
}
