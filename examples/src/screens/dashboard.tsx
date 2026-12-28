"use client"

// npx shadcn@latest add @goodui/number-flow @goodui/delta-badge @goodui/sparkline-draw @goodui/segmented-control \
//   @goodui/area-chart @goodui/donut-chart @goodui/funnel-chart @goodui/animated-list
import * as React from "react"
import { AnimatedList } from "@/components/goodui/animated-list"
import { AreaChart } from "@/components/goodui/area-chart"
import { DeltaBadge } from "@/components/goodui/delta-badge"
import { DonutChart } from "@/components/goodui/donut-chart"
import { FunnelChart } from "@/components/goodui/funnel-chart"
import { NumberFlow } from "@/components/goodui/number-flow"
import { SegmentedControl } from "@/components/goodui/segmented-control"
import { SparklineDraw } from "@/components/goodui/sparkline-draw"

type Span = "7" | "30" | "90"
const eur = { style: "currency", currency: "EUR", maximumFractionDigits: 0 } as const

// Example data: a steady wave with a weekend dip, the same on every load.
const day = (i: number, base: number, swing: number) => Math.round(base + Math.sin(i * 1.7) * swing + Math.sin(i / 5) * swing * 0.8 - (i % 7 > 4 ? swing : 0) + i * swing * 0.03)
const series = (span: Span, base: number, swing: number) => Array.from({ length: +span }, (_, i) => day(i + 90 - +span, base, swing))
const label = (i: number, span: Span) => new Date(Date.UTC(2026, 11, 28) - (+span - 1 - i) * 864e5).toLocaleDateString("en", { month: "short", day: "numeric", timeZone: "UTC" })
const sum = (v: number[]) => v.reduce((a, b) => a + b, 0)

const FIGURES = [
  { name: "Revenue", base: 1840, swing: 320, format: eur },
  { name: "Orders", base: 38, swing: 8, format: undefined },
  { name: "Returns", base: 3, swing: 1, format: undefined },
] as const
const PEOPLE = ["Ada", "Mert", "Priya", "Jonas", "Lin", "Sofia", "Omar"]
const GOODS = ["Linen shirt", "Desk lamp", "Coffee grinder", "Wool blanket", "Ceramic bowl"]
type Order = { id: number; who: string; what: string; price: number }
const order = (id: number): Order => ({ id, who: PEOPLE[id % PEOPLE.length]!, what: GOODS[(id * 3) % GOODS.length]!, price: 24 + ((id * 37) % 160) })

export default function Dashboard() {
  const [span, setSpan] = React.useState<Span>("30")
  const [orders, setOrders] = React.useState(() => [4, 3, 2, 1].map(order))
  React.useEffect(() => {
    const t = window.setInterval(() => setOrders((o) => [order(o[0]!.id + 1), ...o].slice(0, 5)), 5000)
    return () => window.clearInterval(t)
  }, [])
  const revenue = series(span, 1840, 320)
  // Compared with the days before, which start as many days earlier.
  const before = (base: number, swing: number) => sum(Array.from({ length: +span }, (_, i) => day(i + 90 - 2 * +span, base, swing)))
  const visitors = sum(series(span, 1210, 180))

  return (
    <div className="mx-auto max-w-6xl p-4 sm:p-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <h2 className="text-2xl font-semibold tracking-tight">How the shop is doing</h2>
        <SegmentedControl aria-label="Period" value={span} onValueChange={(v) => setSpan(v as Span)} options={[{ value: "7", label: "7 days" }, { value: "30", label: "30 days" }, { value: "90", label: "90 days" }]} />
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        {FIGURES.map((f) => {
          const data = series(span, f.base, f.swing)
          return (
            <section key={f.name} className="rounded-xl border bg-card p-5">
              <div className="flex items-center justify-between text-sm text-muted-foreground">
                {f.name}
                <DeltaBadge value={(sum(data) / before(f.base, f.swing) - 1) * 100} goodWhen={f.name === "Returns" ? "down" : "up"} />
              </div>
              <NumberFlow value={sum(data)} format={f.format} className="mt-2 text-3xl font-semibold tracking-tight" />
              <SparklineDraw data={data} height={44} className="mt-3" aria-label={f.name + " by day"} />
            </section>
          )
        })}
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-[2fr_1fr]">
        <AreaChart className="rounded-xl border bg-card p-5" title="Revenue by day" showChange={false} data={revenue.map((value, i) => ({ label: label(i, span), value }))} format={eur} height={260} />
        <section className="rounded-xl border bg-card p-5">
          <h3 className="mb-4 font-medium">New orders</h3>
          <AnimatedList
            label="New orders"
            items={orders}
            maxItems={5}
            getKey={(o) => String(o.id)}
            renderItem={(o) => (
              <div className="flex items-center justify-between gap-3 border-b py-2.5 text-sm">
                <span className="min-w-0 truncate"><b className="font-medium">{o.who}</b> bought a {o.what.toLowerCase()}</span>
                <span className="tabular-nums">€{o.price}</span>
              </div>
            )}
          />
        </section>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <FunnelChart className="rounded-xl border bg-card p-5" title="From visit to order" stages={[{ label: "Visited", value: visitors }, { label: "Saw a product", value: Math.round(visitors * 0.54) }, { label: "Filled a basket", value: Math.round(visitors * 0.12) }, { label: "Paid", value: Math.round(visitors * 0.032) }]} />
        <DonutChart className="rounded-xl border bg-card p-5" title="Where orders come from" data={[{ label: "Search", value: 412 }, { label: "Newsletter", value: 268 }, { label: "Instagram", value: 197 }, { label: "Friends", value: 84 }]} />
      </div>
    </div>
  )
}
