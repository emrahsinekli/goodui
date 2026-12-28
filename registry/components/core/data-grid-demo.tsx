"use client"

import * as React from "react"
import { Bell, CalendarCheck, Mail, Trash2, X } from "lucide-react"
import {
  DataGrid,
  type DataGridAnimation,
  type DataGridColumn,
  type DataGridDensity,
  type DataGridQuery,
  type DataGridTone,
  type DataGridVariant,
} from "@/registry/components/core/data-grid"

/* Deterministic sample data (same on the server and in the browser). */
function rng(seed: number) {
  return () => {
    seed |= 0
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}
const FIRST = ["Maya", "Jonas", "Aisha", "Lena", "Omar", "Priya", "Tom", "Sara", "Noah", "Elif", "Lucas", "Mia", "Kenji", "Zoe", "Ivan", "Nora", "Diego", "Hana", "Ravi", "Chloe"]
const LAST = ["Chen", "Weber", "Khan", "Park", "Diaz", "Shah", "Becker", "Ali", "Fischer", "Demir", "Moreau", "Rossi", "Sato", "Novak", "Silva", "Berg", "Costa", "Kim", "Nair", "Dubois"]
const SERVICES = ["Balayage", "Skin fade", "Cut & style", "Beard trim", "Keratin", "Color refresh", "Blow-dry", "Brow tint"]
const PRICES = [160, 40, 75, 35, 210, 120, 45, 25]
const STYLISTS = ["Maya", "Leo", "Ana", "Sam", "Kai"]
const STATUSES = ["confirmed", "pending", "cancelled", "noshow"] as const

type Booking = {
  id: string
  client: string
  email: string
  service: string
  stylist: string
  status: (typeof STATUSES)[number]
  date: string
  price: number
  discount: number
  deposit: boolean
  notes: string
}

function makeBookings(count: number): Booking[] {
  const r = rng(42)
  const out: Booking[] = new Array(count)
  const start = Date.UTC(2026, 0, 1)
  for (let i = 0; i < count; i++) {
    const f = FIRST[Math.floor(r() * FIRST.length)]!
    const l = LAST[Math.floor(r() * LAST.length)]!
    const s = Math.floor(r() * SERVICES.length)
    const d = new Date(start + Math.floor(r() * 365) * 86400000)
    const st = r()
    out[i] = {
      id: `BK-${String(100000 + i)}`,
      client: `${f} ${l}`,
      email: `${f}.${l}@mail.com`.toLowerCase(),
      service: SERVICES[s]!,
      stylist: STYLISTS[Math.floor(r() * STYLISTS.length)]!,
      status: st < 0.62 ? "confirmed" : st < 0.82 ? "pending" : st < 0.94 ? "cancelled" : "noshow",
      date: d.toISOString().slice(0, 10),
      price: PRICES[s]! + Math.floor(r() * 4) * 5,
      discount: r() < 0.7 ? 0 : Math.round(r() * 4) * 0.05,
      deposit: r() < 0.55,
      notes: ["Prefers quiet appointments.", "Allergic to ammonia-based dyes.", "Always runs 5 minutes late.", "Loyalty member since 2023.", "Asked for the window chair."][i % 5]!,
    }
  }
  return out
}

const seg = "rounded-md px-2.5 py-1 text-xs font-medium outline-none transition-colors hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50 aria-pressed:bg-foreground aria-pressed:text-background"

function Segmented<V extends string>({ label, value, options, onChange }: { label: string; value: V; options: readonly V[]; onChange: (v: V) => void }) {
  return (
    <div className="flex items-center gap-2">
      <span className="font-mono text-[11px] text-muted-foreground">{label}</span>
      <div className="flex flex-wrap gap-0.5 rounded-lg border p-0.5" role="group" aria-label={label}>
        {options.map((o) => (
          <button key={o} type="button" aria-pressed={value === o} className={seg} onClick={() => onChange(o)}>
            {o}
          </button>
        ))}
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------------------------------------------------------ */

function BookingsGrid() {
  const [size, setSize] = React.useState<"1k" | "100k">("100k")
  const [variant, setVariant] = React.useState<DataGridVariant>("lined")
  const [density, setDensity] = React.useState<DataGridDensity>("normal")
  const [tone, setTone] = React.useState<DataGridTone>("primary")
  const [animation, setAnimation] = React.useState<DataGridAnimation>("spring")
  const [data, setData] = React.useState<Booking[]>(() => makeBookings(100_000))
  const [selected, setSelected] = React.useState<string[]>([])
  const [notice, setNotice] = React.useState("")

  const resize = (s: "1k" | "100k") => {
    setSize(s)
    setData(makeBookings(s === "1k" ? 1000 : 100_000))
    setSelected([])
  }
  const patch = React.useCallback((ids: Set<string>, change: Partial<Booking>) => setData((rows) => rows.map((b) => (ids.has(b.id) ? { ...b, ...change } : b))), [])

  const columns = React.useMemo<DataGridColumn<Booking>[]>(
    () => [
      { id: "client", header: "Client", type: "avatar", subtitle: (b) => b.email, pin: "start", width: 220, aggregate: "count" },
      { id: "service", header: "Service", editable: true, validate: (v) => (String(v ?? "").trim() ? null : "Service can't be empty") },
      { id: "stylist", header: "Stylist", width: 120, options: STYLISTS.map((s) => ({ value: s, label: s })) },
      {
        id: "status",
        header: "Status",
        type: "badge",
        editable: true,
        options: [
          { value: "confirmed", label: "Confirmed", tone: "success" },
          { value: "pending", label: "Pending", tone: "warning" },
          { value: "cancelled", label: "Cancelled", tone: "neutral" },
          { value: "noshow", label: "No-show", tone: "danger" },
        ],
      },
      { id: "date", header: "Date", type: "date", editable: true },
      {
        id: "price",
        header: "Price",
        type: "currency",
        editable: true,
        aggregate: "sum",
        validate: (v) => (typeof v !== "number" || v <= 0 ? "Price must be above $0" : null),
      },
      { id: "discount", header: "Discount", type: "percent", aggregate: "avg", width: 110 },
      { id: "deposit", header: "Deposit", type: "boolean", editable: true },
      {
        id: "actions",
        header: "",
        type: "actions",
        pin: "end",
        actions: (b) => [
          { label: "Send reminder", icon: <Bell />, onClick: () => setNotice(`Reminder sent to ${b.client}.`) },
          { label: "Cancel booking", icon: <X />, tone: "danger", disabled: () => b.status === "cancelled", onClick: () => patch(new Set([b.id]), { status: "cancelled" }) },
        ],
      },
    ],
    [patch],
  )

  return (
    <section className="flex min-w-0 flex-col gap-3">
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
        <div>
          <h3 className="text-sm font-semibold">Bookings · {size === "1k" ? "1,000" : "100,000"} rows</h3>
          <p className="text-xs text-muted-foreground">Shift-click headers to multi-sort · double-click or Enter to edit · Shift-click checkboxes for ranges</p>
        </div>
        <Segmented label="rows" value={size} options={["1k", "100k"] as const} onChange={resize} />
      </div>
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
        <Segmented label="variant" value={variant} options={["lined", "striped", "bordered", "minimal"] as const} onChange={setVariant} />
        <Segmented label="density" value={density} options={["compact", "normal", "relaxed"] as const} onChange={setDensity} />
        <Segmented label="tone" value={tone} options={["primary", "neutral", "success", "warning", "danger", "info"] as const} onChange={setTone} />
        <Segmented label="animation" value={animation} options={["none", "fade", "spring"] as const} onChange={setAnimation} />
      </div>
      <DataGrid
        aria-label="Bookings"
        columns={columns}
        data={data}
        variant={variant}
        density={density}
        tone={tone}
        animation={animation}
        height={460}
        selectable
        selectedKeys={selected}
        onSelectionChange={setSelected}
        exportFileName="bookings"
        defaultSort={[{ id: "date", desc: true }]}
        rowTone={(b) => (b.status === "noshow" ? "danger" : "none")}
        bulkActions={[
          {
            label: "Confirm",
            icon: <CalendarCheck />,
            onClick: (_, keys) => {
              patch(new Set(keys), { status: "confirmed" })
              setNotice(`${keys.length} bookings confirmed.`)
            },
          },
          { label: "Remind", icon: <Mail />, onClick: (rows) => setNotice(`Reminders sent to ${rows.length} clients.`) },
          {
            label: "Cancel",
            icon: <Trash2 />,
            tone: "danger",
            onClick: (_, keys) => {
              patch(new Set(keys), { status: "cancelled" })
              setSelected([])
              setNotice(`${keys.length} bookings cancelled.`)
            },
          },
        ]}
        renderExpanded={(b) => (
          <div className="grid gap-3 text-sm sm:grid-cols-3">
            <div>
              <div className="text-xs text-muted-foreground">Booking</div>
              <div className="font-mono text-xs">{b.id}</div>
            </div>
            <div>
              <div className="text-xs text-muted-foreground">Contact</div>
              <div>{b.email}</div>
            </div>
            <div>
              <div className="text-xs text-muted-foreground">Notes</div>
              <div>{b.notes}</div>
            </div>
          </div>
        )}
        onCellEdit={({ rowKey, columnId, value }) => {
          const apply = () => setData((rows) => rows.map((b) => (b.id === rowKey ? { ...b, [columnId]: value } : b)))
          if (columnId !== "price") return apply()
          // Prices "save" to a fake server: 350 ms, and amounts above $5,000 are rejected.
          return new Promise<string | null>((resolve) =>
            setTimeout(() => {
              if (typeof value === "number" && value > 5000) return resolve("Prices above $5,000 need owner approval")
              apply()
              resolve(null)
            }, 350),
          )
        }}
      />
      <p role="status" className="min-h-4 text-xs text-muted-foreground">
        {notice}
      </p>
    </section>
  )
}

/* ------------------------------------------------------------------------------------------------------------------ */

type Invoice = { id: string; number: number; client: string; issued: string; amount: number; status: "paid" | "open" | "overdue"; paid: boolean }
const INVOICES: Invoice[] = (() => {
  const r = rng(7)
  return Array.from({ length: 2480 }, (_, i) => {
    const s = r()
    const status: Invoice["status"] = s < 0.6 ? "paid" : s < 0.85 ? "open" : "overdue"
    return {
      id: `inv-${i}`,
      number: 1000 + i,
      client: `${FIRST[Math.floor(r() * FIRST.length)]} ${LAST[Math.floor(r() * LAST.length)]}`,
      issued: new Date(Date.UTC(2026, 0, 1) + Math.floor(r() * 300) * 86400000).toISOString().slice(0, 10),
      amount: Math.round(40 + r() * 2400),
      status,
      paid: status === "paid",
    }
  })
})()

/** Pretends to be an API: filters, sorts and pages on "the server". */
function queryServer(q: DataGridQuery) {
  let rows = INVOICES
  const s = q.search.trim().toLowerCase()
  if (s) rows = rows.filter((x) => x.client.toLowerCase().includes(s) || String(x.number).includes(s))
  for (const [id, f] of Object.entries(q.filters)) {
    if (f.kind === "select") rows = rows.filter((x) => f.values.includes(String(x[id as keyof Invoice])))
    if (f.kind === "number") rows = rows.filter((x) => (f.min == null || x.amount >= f.min) && (f.max == null || x.amount <= f.max))
    if (f.kind === "date") rows = rows.filter((x) => (!f.from || x.issued >= f.from) && (!f.to || x.issued <= f.to))
    if (f.kind === "text") rows = rows.filter((x) => x.client.toLowerCase().includes(f.value.toLowerCase()))
  }
  if (q.sort.length)
    rows = [...rows].sort((a, b) => {
      for (const { id, desc } of q.sort) {
        const x = a[id as keyof Invoice]
        const y = b[id as keyof Invoice]
        const d = typeof x === "number" && typeof y === "number" ? x - y : String(x).localeCompare(String(y))
        if (d) return desc ? -d : d
      }
      return 0
    })
  const total = rows.length
  const sum = rows.reduce((a, x) => a + x.amount, 0)
  return { rows: rows.slice((q.page - 1) * q.pageSize, q.page * q.pageSize), total, sum }
}

function InvoicesServerGrid() {
  const [query, setQuery] = React.useState<DataGridQuery>({ sort: [{ id: "issued", desc: true }], filters: {}, search: "", page: 1, pageSize: 10 })
  const [res, setRes] = React.useState<{ rows: Invoice[]; total: number; sum: number }>({ rows: [], total: 0, sum: 0 })
  const [loading, setLoading] = React.useState(true)
  const [outage, setOutage] = React.useState(false)
  const [failed, setFailed] = React.useState(false)
  const [attempt, setAttempt] = React.useState(0)

  React.useEffect(() => {
    setLoading(true)
    const t = setTimeout(() => {
      if (outage) setFailed(true)
      else {
        setFailed(false)
        setRes(queryServer(query))
      }
      setLoading(false)
    }, 450)
    return () => clearTimeout(t)
  }, [query, outage, attempt])

  const columns = React.useMemo<DataGridColumn<Invoice>[]>(
    () => [
      { id: "number", header: "Invoice", type: "number", width: 110, numberFormat: { useGrouping: false }, align: "start" },
      { id: "client", header: "Client", width: 190 },
      { id: "issued", header: "Issued", type: "date" },
      {
        id: "status",
        header: "Status",
        type: "badge",
        options: [
          { value: "paid", label: "Paid", tone: "success" },
          { value: "open", label: "Open", tone: "info" },
          { value: "overdue", label: "Overdue", tone: "danger" },
        ],
      },
      { id: "amount", header: "Amount", type: "currency", currency: "EUR", aggregate: "sum" },
    ],
    [],
  )

  return (
    <section className="flex min-w-0 flex-col gap-3">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h3 className="text-sm font-semibold">Invoices · server mode</h3>
          <p className="text-xs text-muted-foreground">Sort, filter, search and pages go to a fake API (450 ms)</p>
        </div>
        <button
          type="button"
          aria-pressed={outage}
          onClick={() => setOutage((o) => !o)}
          className="rounded-md border px-2.5 py-1 text-xs font-medium outline-none hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50 aria-pressed:border-rose-500 aria-pressed:text-rose-600 dark:aria-pressed:text-rose-400"
        >
          {outage ? "Outage on" : "Simulate outage"}
        </button>
      </div>
      <DataGrid
        aria-label="Invoices"
        mode="server"
        columns={columns}
        data={res.rows}
        rowCount={res.total}
        loading={loading}
        error={failed && !loading}
        onRetry={() => {
          setOutage(false)
          setAttempt((a) => a + 1)
        }}
        aggregates={{ amount: <span suppressHydrationWarning>{res.sum.toLocaleString("en-US", { style: "currency", currency: "EUR" })}</span> }}
        sort={query.sort}
        filters={query.filters}
        page={query.page}
        pageSize={query.pageSize}
        onQueryChange={setQuery}
        pageSizeOptions={[10, 25, 50]}
        variant="striped"
        density="compact"
        tone="info"
        height={420}
        exportFileName="invoices-page"
      />
    </section>
  )
}

/* ------------------------------------------------------------------------------------------------------------------ */

type Member = { id: string; name: string; role: string; joined: string; utilization: number; active: boolean }
const MEMBERS: Member[] = [
  { id: "m1", name: "Maya Chen", role: "Owner", joined: "2021-03-14", utilization: 0.92, active: true },
  { id: "m2", name: "Leo Park", role: "Barber", joined: "2022-07-01", utilization: 0.81, active: true },
  { id: "m3", name: "Ana Ruiz", role: "Stylist", joined: "2023-01-09", utilization: 0.67, active: true },
  { id: "m4", name: "Sam Okafor", role: "Junior", joined: "2025-09-22", utilization: 0.38, active: false },
  { id: "m5", name: "Kai Novak", role: "Colorist", joined: "2024-05-30", utilization: 0.74, active: true },
]

function TeamGrid() {
  const [rtl, setRtl] = React.useState(false)
  const [members, setMembers] = React.useState(MEMBERS)
  const columns = React.useMemo<DataGridColumn<Member>[]>(
    () => [
      { id: "name", header: rtl ? "الاسم" : "Name", type: "avatar", subtitle: (m) => m.role, width: 200 },
      { id: "joined", header: rtl ? "انضم" : "Joined", type: "date" },
      { id: "utilization", header: rtl ? "الإشغال" : "Utilization", type: "percent", editable: true, validate: (v) => (typeof v === "number" && v >= 0 && v <= 1 ? null : rtl ? "بين 0 و 100٪" : "Between 0 and 100%") },
      { id: "active", header: rtl ? "نشط" : "Active", type: "boolean", editable: true },
    ],
    [rtl],
  )
  return (
    <section className="flex min-w-0 flex-col gap-3" dir={rtl ? "rtl" : "ltr"}>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h3 className="text-sm font-semibold">{rtl ? "الفريق" : "Team"}</h3>
          <p className="text-xs text-muted-foreground">{rtl ? "اتجاه من اليمين لليسار، الأسهم تنعكس" : "Minimal variant, Space toggles Active"}</p>
        </div>
        <button type="button" aria-pressed={rtl} onClick={() => setRtl((v) => !v)} className={seg + " border"}>
          RTL
        </button>
      </div>
      <DataGrid
        aria-label={rtl ? "الفريق" : "Team"}
        columns={columns}
        data={members}
        variant="minimal"
        tone="success"
        shadow="none"
        locale={rtl ? "ar-EG" : "en-US"}
        toolbar={false}
        showStatus={false}
        exportable={false}
        onCellEdit={({ rowKey, columnId, value }) => setMembers((rows) => rows.map((m) => (m.id === rowKey ? { ...m, [columnId]: value } : m)))}
        labels={rtl ? { yes: "نعم", no: "لا", grid: "الفريق", editHint: "اضغط Enter للتعديل", invalidNumber: "أدخل رقمًا", columnMenu: (h) => `خيارات ${h}`, sortAscending: "ترتيب تصاعدي", sortDescending: "ترتيب تنازلي", pinStart: "تثبيت في البداية", pinEnd: "تثبيت في النهاية", hideColumn: "إخفاء العمود", filter: "تصفية" } : undefined}
      />
    </section>
  )
}

export default function DataGridDemo() {
  return (
    <div className="flex w-full max-w-5xl flex-col gap-10">
      <BookingsGrid />
      <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
        <InvoicesServerGrid />
        <TeamGrid />
      </div>
    </div>
  )
}
