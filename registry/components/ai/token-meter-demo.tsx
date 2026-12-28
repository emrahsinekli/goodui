"use client"

import * as React from "react"
import { MessageSquarePlus, Scissors } from "lucide-react"
import { Button } from "@/components/ui/button"
import { TokenMeter } from "@/registry/components/ai/token-meter"

const BASE = { system: 1_240, history: 38_400, tools: 6_120, response: 2_310 }

export default function TokenMeterDemo() {
  const [ctx, setCtx] = React.useState(BASE)
  const turn = () => setCtx((c) => ({ ...c, history: c.history + 9_000 + Math.round(Math.random() * 14_000), tools: c.tools + Math.round(Math.random() * 3_000), response: 800 + Math.round(Math.random() * 2_500) }))
  const compact = () => setCtx((c) => ({ ...c, history: Math.round(c.history * 0.35), tools: 0 }))

  return (
    <div className="flex w-full max-w-xl flex-col gap-5">
      <div className="flex flex-col gap-3 rounded-xl border bg-card p-4 text-card-foreground">
        <TokenMeter
          label="Context window"
          max={200_000}
          segments={[
            { label: "System prompt", value: ctx.system },
            { label: "History", value: ctx.history },
            { label: "Tool results", value: ctx.tools },
            { label: "Response", value: ctx.response },
          ]}
        />
        <div className="flex flex-wrap gap-2">
          <Button variant="outline" size="sm" onClick={turn}>
            <MessageSquarePlus /> Add a turn
          </Button>
          <Button variant="outline" size="sm" onClick={compact}>
            <Scissors /> Compact history
          </Button>
        </div>
      </div>
      <div className="grid gap-4 rounded-xl border bg-card p-4 text-card-foreground sm:grid-cols-2">
        <TokenMeter label="Near the limit" used={171_300} max={200_000} size="sm" />
        <TokenMeter label="Over the limit" used={8_900} max={8_000} size="sm" format="full" />
        <TokenMeter label="Remaining" used={62_500} max={128_000} size="lg" showRemaining />
        <TokenMeter label="Fresh chat" used={1_240} max={200_000} size="lg" />
      </div>
    </div>
  )
}
