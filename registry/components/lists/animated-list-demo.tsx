"use client"

import * as React from "react"
import { CalendarCheck, CalendarX, CreditCard, Pause, Play, Star, Trash2, UserPlus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { AnimatedList } from "@/registry/components/lists/animated-list"

type Kind = "booking" | "payment" | "review" | "cancel" | "client"

type Note = { id: number; kind: Kind; title: string; body: string; time: string }

const KINDS: Record<Kind, { icon: React.ElementType; tint: string }> = {
  booking: { icon: CalendarCheck, tint: "bg-sky-500/15 text-sky-600 dark:text-sky-400" },
  payment: { icon: CreditCard, tint: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400" },
  review: { icon: Star, tint: "bg-amber-500/15 text-amber-600 dark:text-amber-400" },
  cancel: { icon: CalendarX, tint: "bg-rose-500/15 text-rose-600 dark:text-rose-400" },
  client: { icon: UserPlus, tint: "bg-violet-500/15 text-violet-600 dark:text-violet-400" },
}

const SCRIPT: Omit<Note, "id" | "time">[] = [
  { kind: "booking", title: "New booking", body: "Ava Thompson · Balayage, Fri 2:30 PM" },
  { kind: "payment", title: "Payment received", body: "$65.00 from Priya Natarajan" },
  { kind: "review", title: "New 5-star review", body: "“Maya is a magician with curls.”" },
  { kind: "client", title: "New client signed up", body: "Mateo García via Instagram" },
  { kind: "booking", title: "New booking", body: "Noah Kim · Men's cut, Sat 10:15 AM" },
  { kind: "cancel", title: "Booking cancelled", body: "Oliver Smith · Blow-dry, today 5:15 PM" },
  { kind: "payment", title: "Deposit captured", body: "$36.00 from Ava Thompson" },
  { kind: "review", title: "New 4-star review", body: "“Great cut, a short wait at check-in.”" },
]

function clock(n: number) {
  const mins = 9 * 60 + 41 + n * 3
  const h = Math.floor(mins / 60) % 24
  return `${((h + 11) % 12) + 1}:${String(mins % 60).padStart(2, "0")} ${h < 12 ? "AM" : "PM"}`
}

const SEED: Note[] = [2, 1, 0].map((i) => ({ ...SCRIPT[i], id: i, time: clock(i) }))

type Payment = { id: number; client: string; amount: number; method: string }
const PAYERS = ["Lucía Romero", "Ethan Brooks", "Hannah Weber", "Chloé Bernard", "Sam Okafor", "Priya Natarajan"]
const METHODS = ["Visa ·· 4242", "Apple Pay", "Mastercard ·· 8812", "Cash"]

export default function AnimatedListDemo() {
  const [notes, setNotes] = React.useState<Note[]>(SEED)
  const [running, setRunning] = React.useState(true)
  const counter = React.useRef(SEED.length)

  const push = React.useCallback((kind?: Kind) => {
    const n = counter.current++
    const pick = kind ? SCRIPT.find((s, i) => s.kind === kind && i >= n % SCRIPT.length) ?? SCRIPT.find((s) => s.kind === kind)! : SCRIPT[n % SCRIPT.length]
    setNotes((list) => [{ ...pick, id: n, time: clock(n) }, ...list].slice(0, 12))
  }, [])

  React.useEffect(() => {
    if (!running) return
    let t: ReturnType<typeof setInterval> | undefined
    // Let the seeded list settle for a moment before the feed starts ticking.
    const start = setTimeout(() => {
      t = setInterval(() => {
        if (!document.hidden) push()
      }, 2200)
    }, 1800)
    return () => {
      clearTimeout(start)
      clearInterval(t)
    }
  }, [running, push])

  const [payments, setPayments] = React.useState<Payment[]>([
    { id: 1, client: "Hannah Weber", amount: 220, method: "Visa ·· 4242" },
    { id: 0, client: "Ethan Brooks", amount: 25, method: "Apple Pay" },
  ])
  const payId = React.useRef(2)
  const addPayment = () => {
    const n = payId.current++
    setPayments((p) => [
      { id: n, client: PAYERS[n % PAYERS.length], amount: [38, 65, 180, 55, 95, 40][n % 6], method: METHODS[n % METHODS.length] },
      ...p,
    ].slice(0, 10))
  }
  const today = payments.slice(0, 5).reduce((s, p) => s + p.amount, 0)

  return (
    <div className="grid w-full max-w-4xl items-start gap-8 md:grid-cols-[1.2fr_1fr]">
      <section className="min-w-0 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-sm font-semibold">Activity</h2>
          <div className="flex gap-1.5">
            <Button variant="outline" size="sm" onClick={() => setRunning((r) => !r)} aria-pressed={running}>
              {running ? <Pause /> : <Play />}
              {running ? "Pause" : "Auto"}
            </Button>
            <Button variant="outline" size="icon-sm" aria-label="Clear notifications" onClick={() => setNotes([])}>
              <Trash2 />
            </Button>
          </div>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {(["booking", "payment", "review", "cancel"] as Kind[]).map((k) => {
            const Icon = KINDS[k].icon
            return (
              <Button key={k} variant="secondary" size="xs" onClick={() => push(k)} className="capitalize">
                <Icon /> {k}
              </Button>
            )
          })}
        </div>
        <div className="h-[340px]">
          <AnimatedList
            items={notes}
            getKey={(n) => String(n.id)}
            maxItems={4}
            depth
            label="Activity notifications"
            renderItem={(n) => {
              const { icon: Icon, tint } = KINDS[n.kind]
              return (
                <div className="flex items-start gap-3 rounded-2xl border bg-card/90 p-3 shadow-sm backdrop-blur">
                  <span className={`flex size-9 shrink-0 items-center justify-center rounded-xl ${tint}`}>
                    <Icon className="size-4" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="truncate text-sm font-medium">{n.title}</span>
                      <span className="shrink-0 text-[11px] text-foreground/75 tabular-nums">{n.time}</span>
                    </div>
                    <p className="truncate text-xs text-foreground/75">{n.body}</p>
                  </div>
                </div>
              )
            }}
          />
          {notes.length === 0 && <p className="py-10 text-center text-sm text-muted-foreground">You're all caught up.</p>}
        </div>
      </section>

      <section className="min-w-0 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h2 className="text-sm font-semibold">Payments</h2>
            <p className="text-xs text-muted-foreground tabular-nums">Last 5: ${today}</p>
          </div>
          <Button size="sm" onClick={addPayment}>
            <CreditCard /> Take payment
          </Button>
        </div>
        <AnimatedList
          items={payments}
          getKey={(p) => String(p.id)}
          maxItems={5}
          fadeEdge
          label="Recent payments"
          className="gap-0 rounded-xl border bg-card px-3 py-1"
          renderItem={(p) => (
            <div className="flex items-center gap-3 border-b py-2.5 text-sm">
              <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-muted text-[10px] font-semibold text-foreground/75">
                {p.client
                  .split(" ")
                  .map((s) => s[0])
                  .join("")}
              </span>
              <div className="min-w-0 flex-1">
                <div className="truncate font-medium">{p.client}</div>
                <div className="truncate text-xs text-muted-foreground">{p.method}</div>
              </div>
              <span className="font-medium text-emerald-700 tabular-nums dark:text-emerald-400">+${p.amount}.00</span>
            </div>
          )}
        />
      </section>
    </div>
  )
}
