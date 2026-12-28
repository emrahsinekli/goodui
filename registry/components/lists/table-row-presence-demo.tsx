"use client"

import * as React from "react"
import { ArrowDownUp, Pause, Play, Plus, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { TableRowPresence, type TableRowPresenceColumn } from "@/registry/components/lists/table-row-presence"

type Booking = {
  id: string
  client: string
  service: string
  staff: string
  time: string // "HH:MM", 24h
  price: number
  status: "Confirmed" | "Pending" | "Paid"
}

const POOL: Omit<Booking, "id">[] = [
  { client: "Ava Thompson", service: "Balayage", staff: "Leo", time: "14:30", price: 180, status: "Paid" },
  { client: "Noah Kim", service: "Men's cut", staff: "Sam", time: "10:15", price: 38, status: "Confirmed" },
  { client: "Lucía Romero", service: "Gloss treatment", staff: "Maya", time: "16:00", price: 55, status: "Pending" },
  { client: "Ethan Brooks", service: "Beard trim", staff: "Sam", time: "12:45", price: 25, status: "Confirmed" },
  { client: "Priya Natarajan", service: "Women's haircut", staff: "Inès", time: "09:30", price: 65, status: "Paid" },
  { client: "Oliver Smith", service: "Blow-dry & style", staff: "Maya", time: "17:15", price: 40, status: "Pending" },
  { client: "Chloé Bernard", service: "Color retouch", staff: "Leo", time: "11:00", price: 95, status: "Confirmed" },
  { client: "Mateo García", service: "Men's cut", staff: "Inès", time: "15:30", price: 38, status: "Paid" },
  { client: "Hannah Weber", service: "Keratin smoothing", staff: "Leo", time: "13:00", price: 220, status: "Confirmed" },
]

const INITIAL: Booking[] = POOL.slice(0, 4).map((b, i) => ({ ...b, id: `bk-${1040 + i}` }))

const STATUS: Record<Booking["status"], string> = {
  Paid: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400",
  Confirmed: "bg-sky-500/10 text-sky-700 dark:text-sky-400",
  Pending: "bg-amber-500/10 text-amber-700 dark:text-amber-400",
}

const SORTS = {
  newest: { label: "Newest", fn: (a: Booking, b: Booking) => b.id.localeCompare(a.id) },
  time: { label: "Time", fn: (a: Booking, b: Booking) => a.time.localeCompare(b.time) },
  price: { label: "Price", fn: (a: Booking, b: Booking) => b.price - a.price },
} as const
type SortKey = keyof typeof SORTS

function to12h(t: string) {
  const [h, m] = t.split(":").map(Number)
  return `${((h + 11) % 12) + 1}:${String(m).padStart(2, "0")} ${h < 12 ? "AM" : "PM"}`
}

export default function TableRowPresenceDemo() {
  const [rows, setRows] = React.useState(INITIAL)
  const [sort, setSort] = React.useState<SortKey>("newest")
  const [live, setLive] = React.useState(true)
  const next = React.useRef(INITIAL.length)

  const add = React.useCallback(() => {
    const n = next.current++
    const b: Booking = { ...POOL[n % POOL.length], id: `bk-${1040 + n}` }
    setRows((r) => {
      const withNew = [b, ...r]
      // Keep the demo table short: the oldest booking leaves when there are more than 6.
      if (withNew.length <= 6) return withNew
      const oldest = withNew.reduce((o, x) => (x.id < o.id ? x : o))
      return withNew.filter((x) => x !== oldest)
    })
  }, [])

  const cancel = (id: string) => setRows((r) => r.filter((x) => x.id !== id))

  React.useEffect(() => {
    if (!live) return
    const timer = setInterval(() => {
      if (!document.hidden) add()
    }, 2800)
    return () => clearInterval(timer)
  }, [live, add])

  const sorted = React.useMemo(() => [...rows].sort(SORTS[sort].fn), [rows, sort])
  const total = rows.reduce((s, r) => s + r.price, 0)

  const columns: TableRowPresenceColumn<Booking>[] = [
    {
      key: "client",
      header: "Client",
      cell: (b) => (
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-muted text-[10px] font-semibold text-foreground/75">
            {b.client
              .split(" ")
              .map((p) => p[0])
              .join("")}
          </span>
          <div className="min-w-0">
            <div className="truncate font-medium">{b.client}</div>
            <div className="truncate text-xs text-muted-foreground sm:hidden">
              {b.service} · {to12h(b.time)}
            </div>
          </div>
        </div>
      ),
    },
    { key: "service", header: "Service", className: "hidden sm:table-cell", cell: (b) => <span className="whitespace-nowrap">{b.service}</span> },
    { key: "staff", header: "Staff", className: "hidden md:table-cell", cell: (b) => <span className="text-muted-foreground">{b.staff}</span> },
    { key: "time", header: "Time", className: "hidden sm:table-cell", cell: (b) => <span className="whitespace-nowrap tabular-nums">{to12h(b.time)}</span> },
    {
      key: "status",
      header: "Status",
      className: "hidden md:table-cell",
      cell: (b) => <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${STATUS[b.status]}`}>{b.status}</span>,
    },
    { key: "price", header: "Amount", align: "right", cell: (b) => <span className="font-medium tabular-nums">${b.price}</span> },
    {
      key: "actions",
      header: <span className="sr-only">Actions</span>,
      align: "right",
      className: "w-10",
      cell: (b) => (
        <Button variant="ghost" size="icon-sm" aria-label={`Cancel booking for ${b.client}`} onClick={() => cancel(b.id)}>
          <X />
        </Button>
      ),
    },
  ]

  return (
    <div className="w-full max-w-4xl space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="relative flex size-2.5">
            {live && <span className="absolute inset-0 animate-ping rounded-full bg-emerald-500/60 motion-reduce:hidden" />}
            <span className={`relative size-2.5 rounded-full ${live ? "bg-emerald-500" : "bg-muted-foreground/40"}`} />
          </span>
          <h2 className="text-sm font-semibold">Incoming bookings</h2>
          <span className="text-xs text-muted-foreground tabular-nums">
            {rows.length} today · ${total}
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          <div className="flex items-center rounded-lg border p-0.5" role="group" aria-label="Sort by">
            <ArrowDownUp className="mx-1.5 size-3.5 text-muted-foreground" aria-hidden="true" />
            {(Object.keys(SORTS) as SortKey[]).map((k) => (
              <button
                key={k}
                type="button"
                aria-pressed={sort === k}
                onClick={() => setSort(k)}
                className="rounded-md px-2 py-1 text-xs font-medium text-muted-foreground transition-colors outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 aria-pressed:bg-muted aria-pressed:text-foreground"
              >
                {SORTS[k].label}
              </button>
            ))}
          </div>
          <Button variant="outline" size="sm" onClick={() => setLive((l) => !l)} aria-pressed={live}>
            {live ? <Pause /> : <Play />}
            {live ? "Pause" : "Live"}
          </Button>
          <Button size="sm" onClick={add}>
            <Plus /> Booking
          </Button>
        </div>
      </div>
      <div className="overflow-x-auto rounded-xl border bg-card">
        <TableRowPresence
          rows={sorted}
          columns={columns}
          getRowId={(b) => b.id}
          empty={
            <span>
              No bookings left.{" "}
              <button type="button" className="font-medium text-foreground underline underline-offset-4" onClick={add}>
                Add one
              </button>
            </span>
          }
        />
      </div>
    </div>
  )
}
