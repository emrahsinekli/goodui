"use client"

import * as React from "react"
import { ArrowDown, Plus, RotateCcw } from "lucide-react"
import { Button } from "@/components/ui/button"
import { CounterUp } from "@/registry/components/numbers/counter-up"

const STATS = [
  { label: "Bookings this year", value: 12480 },
  { label: "Revenue", value: 384920, format: { style: "currency", currency: "USD", maximumFractionDigits: 0 } as Intl.NumberFormatOptions },
  { label: "Average rating", value: 4.9, suffix: " / 5" },
  { label: "Clients who rebook", value: 68, suffix: "%" },
]

export default function CounterUpDemo() {
  const [run, setRun] = React.useState(0)
  const [clients, setClients] = React.useState(2847)
  const scroller = React.useRef<HTMLDivElement>(null)

  return (
    <div className="flex w-full max-w-3xl flex-col items-center gap-6">
      <div key={run} className="grid w-full grid-cols-2 gap-3 sm:grid-cols-4">
        {STATS.map((s, i) => (
          <div key={s.label} className="rounded-xl border bg-card p-4">
            <div className="text-xs text-muted-foreground">{s.label}</div>
            <CounterUp
              value={s.value}
              format={s.format}
              suffix={s.suffix}
              delay={i * 0.08}
              className="mt-1 text-2xl font-semibold tracking-tight"
            />
          </div>
        ))}
      </div>

      <div className="grid w-full gap-3 sm:grid-cols-2">
        <div className="rounded-xl border bg-card p-4">
          <div className="text-xs text-muted-foreground">Active clients</div>
          <CounterUp value={clients} from={2600} duration={0.9} className="mt-1 text-2xl font-semibold tracking-tight" />
          <p className="mt-1 text-xs text-muted-foreground">Changing the value counts from where it is.</p>
        </div>
        <div
          ref={scroller}
          tabIndex={0}
          role="region"
          aria-label="Hours saved, scroll to replay"
          className="relative h-[112px] overflow-y-auto rounded-xl border bg-card p-4 outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          <div className="flex h-[120px] flex-col items-start gap-1 text-xs text-muted-foreground">
            <span className="flex items-center gap-1">
              <ArrowDown className="size-3.5" /> Scroll inside this card
            </span>
            <span>The count replays each time it comes back into view.</span>
          </div>
          <div className="text-xs text-muted-foreground">Hours saved on scheduling</div>
          <CounterUp value={1260} suffix=" h" once={false} root={scroller} amount={0.9} className="text-2xl font-semibold tracking-tight" />
          <div className="h-6" />
        </div>
      </div>

      <div className="flex flex-wrap justify-center gap-2">
        <Button variant="outline" size="sm" onClick={() => setClients((c) => c + 37)}>
          <Plus /> 37 clients
        </Button>
        <Button size="sm" onClick={() => setRun((r) => r + 1)}>
          <RotateCcw /> Replay
        </Button>
      </div>
    </div>
  )
}
