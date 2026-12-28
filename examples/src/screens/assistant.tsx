"use client"

// npx shadcn@latest add @goodui/chat-message @goodui/chat-composer @goodui/tool-call @goodui/reasoning-block \
//   @goodui/agent-plan @goodui/token-meter @goodui/suggestion-chips
import * as React from "react"
import { AgentPlan, type PlanStep } from "@/components/goodui/agent-plan"
import { ChatComposer } from "@/components/goodui/chat-composer"
import { ChatMessage } from "@/components/goodui/chat-message"
import { ReasoningBlock } from "@/components/goodui/reasoning-block"
import { SuggestionChips } from "@/components/goodui/suggestion-chips"
import { TokenMeter } from "@/components/goodui/token-meter"
import { ToolCall } from "@/components/goodui/tool-call"

// A scripted answer. Swap `answer` for your own stream and keep the rest.
const REPLY = "Refunds take **3 to 5 working days**.\n\n- Order 1042 was refunded on Friday\n- The bank has not booked it yet\n\nIf it is not there by Thursday, ask the bank about reference `RF-1042`."
const PLAN = ["Find the order", "Check the payment", "Write the answer"]
type Turn = { ask: string; phase: number; said: number }

export default function Assistant() {
  const [turns, setTurns] = React.useState<Turn[]>([])
  const [text, setText] = React.useState("")
  const last = turns.at(-1)
  const busy = !!last && last.phase < 4
  const end = React.useRef<HTMLDivElement>(null)
  const change = (f: (t: Turn) => Turn) => setTurns((all) => all.map((t, i) => (i === all.length - 1 ? f(t) : t)))

  React.useEffect(() => {
    if (!last || last.phase > 3) return
    // 0 thinking, 1 and 2 tools, 3 writing, 4 done
    const t = last.phase < 3
      ? window.setTimeout(() => change((x) => ({ ...x, phase: x.phase + 1 })), 1300)
      : window.setTimeout(() => change((x) => ({ ...x, said: x.said + 4, phase: x.said + 4 >= REPLY.length ? 4 : 3 })), 30)
    return () => window.clearTimeout(t)
  }, [last])
  React.useEffect(() => void end.current?.scrollIntoView({ block: "end" }), [turns.length, last?.phase])

  const ask = (q: string) => {
    if (busy || !q.trim()) return
    setText("")
    setTurns((t) => [...t, { ask: q, phase: 0, said: 0 }])
  }
  const step = !last ? -1 : last.phase === 0 ? 0 : last.phase < 3 ? 1 : last.phase === 3 ? 2 : 3
  const steps: PlanStep[] = PLAN.map((title, i) => ({ id: title, title, status: i < step ? "done" : i === step ? "active" : "pending" }))

  return (
    <div className="mx-auto grid max-w-6xl gap-8 p-4 sm:p-8 lg:grid-cols-[1fr_280px]">
      <div className="flex min-h-[calc(100svh-7.5rem)] min-w-0 flex-col">
        <div className="flex flex-1 flex-col gap-6 pb-6" aria-live="polite">
          {!turns.length && (
            <div className="my-auto">
              <h2 className="mb-5 text-3xl font-semibold tracking-tight">What should I look up?</h2>
              <SuggestionChips onSelect={ask} suggestions={["Where is my refund for order 1042?", "Which orders are late?", "Write a reply to Ada"]} />
            </div>
          )}
          {turns.map((t, i) => (
            <React.Fragment key={i}>
              <ChatMessage role="user" variant="bubble" content={t.ask} actions={false} />
              <ReasoningBlock thinking={t.phase === 0} duration={1.3} steps={[{ title: "The question names an order", detail: "Look it up first, then its payment." }]} />
              {t.phase > 0 && <ToolCall name="find_order" args={{ id: 1042 }} status={t.phase === 1 ? "running" : "success"} output="Linen shirt, €58, refunded" duration={420} />}
              {t.phase > 1 && <ToolCall name="check_payment" args={{ order: 1042 }} status={t.phase === 2 ? "running" : "success"} output="Refund sent on Friday, reference RF-1042" duration={610} />}
              {t.phase > 2 && <ChatMessage role="assistant" name="Assistant" content={REPLY.slice(0, t.said)} streaming={t.phase === 3} />}
            </React.Fragment>
          ))}
          <div ref={end} />
        </div>
        <div className="sticky bottom-0 bg-background pb-4">
          <ChatComposer value={text} onValueChange={setText} onSubmit={ask} streaming={busy} onStop={() => change((t) => ({ ...t, phase: 4 }))} placeholder="Ask about an order" />
        </div>
      </div>
      <aside className="flex flex-col gap-6 lg:sticky lg:top-22 lg:self-start">
        <AgentPlan title="What it is doing" steps={steps} />
        <TokenMeter label="Context" max={8000} used={620 + turns.reduce((n, t) => n + t.ask.length + 900 + t.said * 2, 0)} />
      </aside>
    </div>
  )
}
