"use client"

import * as React from "react"
import { RotateCcw } from "lucide-react"
import { Avatar } from "@/registry/components/core/avatar"
import { Badge } from "@/registry/components/core/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  type TableColumn,
  type TableRowTone,
  type TableSort,
  type TableTone,
  type TableVariant,
} from "@/registry/components/core/table"

const VARIANTS: TableVariant[] = ["lined", "striped", "bordered", "cards", "minimal"]
const TONES: TableTone[] = ["primary", "neutral", "success", "warning", "danger", "info"]

type Invoice = { id: string; client: string; issued: string; due: string; amount: number; status: "paid" | "pending" | "overdue" | "draft" }
const INVOICES: Invoice[] = [
  { id: "INV-1042", client: "Maya Chen", issued: "Oct 02", due: "Oct 16", amount: 640, status: "paid" },
  { id: "INV-1043", client: "Northside Barbers", issued: "Oct 05", due: "Oct 19", amount: 1280, status: "overdue" },
  { id: "INV-1044", client: "Aisha Khan", issued: "Oct 11", due: "Oct 25", amount: 210, status: "pending" },
  { id: "INV-1045", client: "Studio Lumen", issued: "Oct 14", due: "Oct 28", amount: 2450, status: "paid" },
  { id: "INV-1046", client: "Jonas Weber", issued: "Oct 21", due: "Nov 04", amount: 95, status: "draft" },
  { id: "INV-1047", client: "Elif Demir", issued: "Oct 24", due: "Nov 07", amount: 380, status: "pending" },
]
const STATUS: Record<Invoice["status"], { tone: "success" | "warning" | "danger" | "neutral"; row: TableRowTone; label: string }> = {
  paid: { tone: "success", row: "none", label: "Paid" },
  pending: { tone: "warning", row: "none", label: "Pending" },
  overdue: { tone: "danger", row: "danger", label: "Overdue" },
  draft: { tone: "neutral", row: "neutral", label: "Draft" },
}
const usd = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 })

const TEAM = [
  { id: "maya", name: "Maya Chen", role: "Color specialist", bookings: 38, rating: 4.9, status: "online" as const },
  { id: "leo", name: "Leo Park", role: "Barber", bookings: 44, rating: 4.8, status: "busy" as const },
  { id: "ana", name: "Ana Ruiz", role: "Senior stylist", bookings: 29, rating: 5.0, status: "online" as const },
  { id: "sam", name: "Sam Okafor", role: "Junior stylist", bookings: 12, rating: 4.6, status: "offline" as const },
]

const SLOTS = Array.from({ length: 14 }, (_, i) => {
  const services = ["Balayage", "Skin fade", "Cut & style", "Beard trim", "Keratin", "Color refresh", "Blow-dry"]
  const clients = ["Maya C.", "Omar D.", "Priya S.", "Tom B.", "Sara A.", "Noah F.", "Lena P."]
  const staff = ["Maya", "Leo", "Ana"]
  const h = 9 + Math.floor(i / 2)
  return { id: `s${i}`, time: `${String(h).padStart(2, "0")}:${i % 2 ? "30" : "00"}`, client: clients[i % clients.length]!, service: services[(i * 3) % services.length]!, staff: staff[i % 3]!, room: `Chair ${(i % 4) + 1}` }
})

export default function TableDemo() {
  const [tone, setTone] = React.useState<TableTone>("primary")
  const [replay, setReplay] = React.useState(0)
  const [picked, setPicked] = React.useState<string[]>(["maya"])
  const [sort, setSort] = React.useState<TableSort | null>({ key: "rating", direction: "desc" })

  const invoiceColumns: TableColumn<Invoice>[] = [
    { key: "id", header: "Invoice", primary: true, render: (r) => <span className="font-mono text-xs">{r.id}</span> },
    { key: "client", header: "Client", sortable: true, render: (r) => <span className="font-medium">{r.client}</span> },
    { key: "due", header: "Due", sortable: true, sortValue: (r) => INVOICES.indexOf(r) },
    {
      key: "status",
      header: "Status",
      sortable: true,
      sortValue: (r) => ["overdue", "pending", "draft", "paid"].indexOf(r.status),
      render: (r) => (
        <Badge size="xs" shape="pill" variant="soft" tone={STATUS[r.status].tone}>
          {STATUS[r.status].label}
        </Badge>
      ),
    },
    { key: "amount", header: "Amount", numeric: true, sortable: true, render: (r) => usd(r.amount), footer: usd(INVOICES.reduce((a, r) => a + r.amount, 0)) },
  ]

  // Team table: sort is controlled, so the demo sorts the rows itself.
  const team = [...TEAM].sort((a, b) => {
    if (!sort) return 0
    const k = sort.key as "name" | "bookings" | "rating"
    const d = typeof a[k] === "number" ? (a[k] as number) - (b[k] as number) : String(a[k]).localeCompare(String(b[k]))
    return sort.direction === "asc" ? d : -d
  })

  return (
    <div className="flex w-full max-w-5xl flex-col gap-8">
      {/* Variant gallery */}
      <div className="grid gap-4 md:grid-cols-2">
        {VARIANTS.map((v) => (
          <div key={v} className="flex min-w-0 flex-col gap-2">
            <span className="font-mono text-[11px] text-muted-foreground">{v}</span>
            <Table variant={v} density="compact" shadow={v === "cards" ? "sm" : "none"} hover={v === "cards" ? "lift" : "tint"} aria-label={`${v} invoices`}>
              <TableHeader>
                <TableRow>
                  <TableHead>Client</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead numeric>Amount</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {INVOICES.slice(0, 3).map((r) => (
                  <TableRow key={r.id} tone={STATUS[r.status].row}>
                    <TableCell className="font-medium">{r.client}</TableCell>
                    <TableCell>
                      <Badge size="xs" shape="pill" variant="dot" tone={STATUS[r.status].tone}>
                        {STATUS[r.status].label}
                      </Badge>
                    </TableCell>
                    <TableCell numeric>{usd(r.amount)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        ))}
        <div className="flex min-w-0 flex-col justify-center gap-3 rounded-xl border border-dashed p-4">
          <span className="font-mono text-[11px] text-muted-foreground">tone (applies to the billing table)</span>
          <div className="flex flex-wrap gap-1.5" role="radiogroup" aria-label="Table tone">
            {TONES.map((t) => (
              <button
                key={t}
                type="button"
                role="radio"
                aria-checked={tone === t}
                onClick={() => setTone(t)}
                className="rounded-full border px-3 py-1 text-xs font-medium transition-colors outline-none hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50 aria-checked:border-foreground aria-checked:bg-foreground aria-checked:text-background"
              >
                {t}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setReplay((n) => n + 1)}
            className="inline-flex w-fit items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-medium outline-none hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            <RotateCcw className="size-3.5" aria-hidden="true" /> Replay row entrance
          </button>
        </div>
      </div>

      {/* Billing: columns + data, client sort, row tones, footer total, caption, stacks into cards under 640px. */}
      <section className="flex flex-col gap-2">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="text-sm font-semibold">Billing</h3>
          <span className="text-xs text-muted-foreground">Click a header to sort · narrow the window to stack</span>
        </div>
        <Table
          key={"billing" + replay}
          columns={invoiceColumns}
          data={INVOICES}
          tone={tone}
          shadow="sm"
          animation="stagger"
          hover="accent"
          stack="md"
          rowTone={(r) => STATUS[r.status].row}
          defaultSort={{ key: "status", direction: "asc" }}
          caption="October invoices · overdue rows are tinted red"
          aria-label="Invoices"
        />
      </section>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Team: cards variant, controlled sort, click to select. */}
        <section className="flex min-w-0 flex-col gap-2">
          <div className="flex items-baseline justify-between gap-3">
            <h3 className="text-sm font-semibold">Team this month</h3>
            <span className="text-xs text-muted-foreground">{picked.length} selected</span>
          </div>
          <Table
            key={"team" + replay}
            variant="cards"
            hover="lift"
            tone={tone}
            shadow="sm"
            shape="soft"
            animation="fade"
            stack="sm"
            sort={sort}
            onSortChange={setSort}
            selectedKeys={picked}
            onRowClick={(r) => setPicked((p) => (p.includes(r.id) ? p.filter((x) => x !== r.id) : [...p, r.id]))}
            data={team}
            columns={[
              {
                key: "name",
                header: "Stylist",
                sortable: true,
                primary: true,
                render: (r) => (
                  <span className="flex items-center gap-2.5">
                    <Avatar size="sm" name={r.name} status={r.status} aria-hidden="true" />
                    <span className="flex min-w-0 flex-col leading-tight">
                      <span className="truncate font-medium">{r.name}</span>
                      <span className="truncate text-xs text-muted-foreground">{r.role}</span>
                    </span>
                  </span>
                ),
              },
              { key: "bookings", header: "Bookings", numeric: true, sortable: true },
              { key: "rating", header: "Rating", numeric: true, sortable: true, render: (r) => `★ ${r.rating.toFixed(1)}` },
            ]}
            aria-label="Team"
          />
        </section>

        {/* Schedule: sticky header in a scroll box, striped, compact. */}
        <section className="flex min-w-0 flex-col gap-2">
          <div className="flex items-baseline justify-between gap-3">
            <h3 className="text-sm font-semibold">Today&apos;s schedule</h3>
            <span className="text-xs text-muted-foreground">Scroll, the header stays</span>
          </div>
          <Table
            key={"schedule" + replay}
            variant="striped"
            density="compact"
            tone={tone}
            stickyHeader
            maxHeight={248}
            hover="accent"
            stack="sm"
            animation="fade"
            data={SLOTS}
            rowTone={(r) => (r.time === "11:30" ? "info" : "none")}
            columns={[
              { key: "time", header: "Time", primary: true, render: (r) => <span className="font-mono tabular-nums">{r.time}</span> },
              { key: "client", header: "Client" },
              { key: "service", header: "Service" },
              { key: "staff", header: "With", hideWhenStacked: true },
            ]}
            aria-label="Schedule"
          />
        </section>
      </div>
    </div>
  )
}
