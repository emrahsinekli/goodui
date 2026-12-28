"use client"

import * as React from "react"
import { Star } from "lucide-react"
import { Pagination, type PaginationVariant } from "@/registry/components/core/pagination"

const VARIANTS: PaginationVariant[] = ["outline", "soft", "ghost", "pill", "neo", "minimal", "dots"]
const TONES = ["primary", "neutral", "success", "warning", "danger", "info"] as const

const NAMES = ["Maya Chen", "Jonas Weber", "Aisha Khan", "Lena Park", "Omar Diaz", "Priya Shah", "Tom Becker", "Sara Ali", "Noah Fischer", "Elif Demir", "Lucas Moreau"]
const SERVICES = ["Balayage", "Beard trim", "Cut & style", "Color refresh", "Skin fade", "Keratin"]
const PRICES = [160, 35, 75, 120, 40, 210]
const TOTAL = 248
const row = (i: number) => ({
  id: 1000 + i,
  name: NAMES[(i * 7) % NAMES.length],
  service: SERVICES[i % SERVICES.length],
  price: PRICES[i % PRICES.length],
  day: `Nov ${1 + (i % 28)}`,
})

const REVIEWS = [
  { text: "Booked a balayage at midnight, confirmed in seconds. The SMS reminder saved me.", who: "Maya C." },
  { text: "Deposits ended our no-shows. We stopped chasing clients by phone.", who: "Jonas W., barber" },
  { text: "Clients reschedule themselves now. My front desk finally breathes.", who: "Aisha K., salon owner" },
  { text: "The waitlist fills cancellations before I even notice them.", who: "Lena P." },
  { text: "Setup took one coffee. Our calendar has never looked this calm.", who: "Omar D., spa" },
]

export default function PaginationDemo() {
  const [page, setPage] = React.useState(1)
  const [size, setSize] = React.useState(5)
  const [slide, setSlide] = React.useState(1)
  const [invoice, setInvoice] = React.useState(3)
  const rows = Array.from({ length: Math.min(size, TOTAL - (page - 1) * size) }, (_, i) => row((page - 1) * size + i))
  const review = REVIEWS[slide - 1]

  return (
    <div className="flex w-full max-w-4xl flex-col gap-8">
      <div className="grid gap-3 md:grid-cols-2">
        {VARIANTS.map((v) => (
          <div key={v} className="flex min-w-0 flex-col gap-3 rounded-lg border bg-card p-4">
            <span className="font-mono text-[11px] text-muted-foreground">{v}</span>
            <Pagination variant={v} totalPages={12} defaultPage={4} size="sm" tone={v === "neo" ? "warning" : v === "ghost" ? "info" : "primary"} aria-label={`${v} pagination`} />
          </div>
        ))}
        <div className="flex min-w-0 flex-col gap-3 rounded-lg border bg-card p-4">
          <span className="font-mono text-[11px] text-muted-foreground">circle + first / last + press</span>
          <Pagination shape="circle" variant="soft" animation="press" showFirstLast showPrevNext={false} totalPages={30} defaultPage={15} size="sm" tone="success" aria-label="circle pagination" />
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
        {TONES.map((t) => (
          <Pagination key={t} tone={t} variant="pill" totalPages={3} defaultPage={2} size="sm" showPrevNext={false} aria-label={`${t} tone`} />
        ))}
      </div>

      {/* Bookings table: range info, page size and jump-to, all controlled. */}
      <div className="flex flex-col rounded-xl border bg-card">
        <div className="flex items-center justify-between border-b px-4 py-3">
          <span className="text-sm font-semibold">Bookings</span>
          <span className="text-xs text-muted-foreground">{TOTAL} total</span>
        </div>
        <div className="min-h-[13.5rem] divide-y">
          {rows.map((r) => (
            <div key={r.id} className="flex items-center gap-3 px-4 py-2.5 text-sm">
              <span className="w-12 shrink-0 font-mono text-xs text-muted-foreground">#{r.id}</span>
              <span className="min-w-0 flex-1 truncate">
                <span className="font-medium">{r.name}</span> <span className="text-muted-foreground">· {r.service}</span>
              </span>
              <span className="hidden w-14 text-xs text-muted-foreground sm:block">{r.day}</span>
              <span className="w-12 text-right tabular-nums">${r.price}</span>
            </div>
          ))}
        </div>
        <div className="border-t px-4 py-3">
          <Pagination
            page={page}
            onPageChange={setPage}
            totalItems={TOTAL}
            pageSize={size}
            onPageSizeChange={setSize}
            pageSizeOptions={[5, 10, 25]}
            showInfo
            showPageSize
            showJump
            size="sm"
            tone="info"
            aria-label="Bookings pages"
          />
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {/* Reviews carousel driven by the dots variant. */}
        <div className="flex flex-col gap-4 rounded-xl border bg-card p-5">
          <div className="flex gap-0.5 text-amber-500">
            {Array.from({ length: 5 }, (_, i) => (
              <Star key={i} className="size-4 fill-current" />
            ))}
          </div>
          <p key={slide} className="min-h-12 text-sm leading-relaxed">
            “{review.text}”
            <span className="mt-1 block text-xs text-muted-foreground">{review.who}</span>
          </p>
          <Pagination variant="dots" page={slide} onPageChange={setSlide} totalPages={REVIEWS.length} tone="warning" aria-label="Reviews" />
        </div>

        {/* Invoice viewer: minimal variant with an editable page number. */}
        <div className="flex flex-col gap-4 rounded-xl border bg-card p-5">
          <div className="flex items-baseline justify-between">
            <span className="text-sm font-semibold">Invoice INV-2026-{String(invoice).padStart(3, "0")}</span>
            <span className="text-xs text-muted-foreground">Studio Nord</span>
          </div>
          <div className="flex items-baseline justify-between text-sm">
            <span className="text-muted-foreground">{NAMES[invoice % NAMES.length]}</span>
            <span className="font-semibold tabular-nums">${PRICES[invoice % PRICES.length] + 18}.00</span>
          </div>
          <Pagination variant="minimal" page={invoice} onPageChange={setInvoice} totalPages={42} showJump showFirstLast showLabels size="sm" aria-label="Invoices" />
        </div>
      </div>
    </div>
  )
}
