"use client"

import * as React from "react"
import { Folder, Home } from "lucide-react"
import { Breadcrumb, type BreadcrumbCurrent, type BreadcrumbItem, type BreadcrumbVariant } from "@/registry/components/core/breadcrumb"

const VARIANTS: BreadcrumbVariant[] = ["slash", "chevron", "dot", "pill", "arrow-steps", "underline"]
const TONES = ["primary", "neutral", "success", "warning", "danger", "info"] as const
const CURRENT: BreadcrumbCurrent[] = ["bold", "muted", "tone", "badge"]

const stay = (e: React.MouseEvent) => e.preventDefault()
const TRAIL: BreadcrumbItem[] = [
  { label: "Home", href: "#", onClick: stay, icon: <Home /> },
  { label: "Clients", href: "#", onClick: stay },
  { label: "Booking #1042" },
]

// A tiny folder tree for the file-browser composition.
const TREE: Record<string, string[]> = {
  Files: ["Studio Nord", "Templates"],
  "Studio Nord": ["Clients", "Invoices"],
  Clients: ["Maya Chen", "Jonas Weber"],
  "Maya Chen": ["Consent forms", "Photos"],
  "Consent forms": [],
  Photos: [],
  "Jonas Weber": [],
  Invoices: ["2026"],
  "2026": [],
  Templates: [],
}

const STEPS = ["Service", "Staff", "Date & time", "Details", "Confirm"]

export default function BreadcrumbDemo() {
  const [path, setPath] = React.useState(["Files", "Studio Nord", "Clients", "Maya Chen"])
  const [step, setStep] = React.useState(2)
  const folder = path[path.length - 1]
  const items: BreadcrumbItem[] = path.map((p, i) => ({
    label: p,
    icon: i === 0 ? <Home /> : undefined,
    onClick: () => setPath(path.slice(0, i + 1)),
  }))

  return (
    <div className="flex w-full max-w-4xl flex-col gap-8">
      <div className="grid gap-3 sm:grid-cols-2">
        {VARIANTS.map((v) => (
          <div key={v} className="flex min-w-0 flex-col gap-3 rounded-lg border bg-card p-4">
            <span className="font-mono text-[11px] text-muted-foreground">{v}</span>
            <Breadcrumb variant={v} items={TRAIL} size="sm" animation="underline" aria-label={`${v} breadcrumb`} />
          </div>
        ))}
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-3 rounded-lg border bg-card p-4">
          {TONES.map((t) => (
            <Breadcrumb key={t} tone={t} variant="pill" current="tone" size="sm" items={[{ label: "Plans", href: "#", onClick: stay }, { label: t }]} aria-label={`${t} tone`} />
          ))}
        </div>
        <div className="flex flex-col gap-3 rounded-lg border bg-card p-4">
          {CURRENT.map((c) => (
            <div key={c} className="flex items-center gap-3">
              <span className="w-12 shrink-0 font-mono text-[11px] text-muted-foreground">{c}</span>
              <Breadcrumb current={c} tone="info" size="sm" items={TRAIL.slice(1)} aria-label={`${c} current`} />
            </div>
          ))}
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-[1.2fr_1fr]">
        {/* File browser: open folders to go deeper, click a crumb to go back. Long trails collapse into "…". */}
        <div className="flex min-w-0 flex-col gap-3 rounded-xl border bg-card p-4">
          <Breadcrumb key={path.join("/")} items={items} maxItems={4} itemsAfterCollapse={2} animation="fade" current="badge" tone="info" aria-label="Folder path" />
          <div className="flex items-baseline justify-between gap-3">
            <span className="text-lg font-semibold">{folder}</span>
            <span className="text-xs text-muted-foreground">{TREE[folder]?.length ?? 0} folders</span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {(TREE[folder] ?? []).map((f) => (
              <button key={f} type="button" onClick={() => setPath([...path, f])} className="flex items-center gap-2 rounded-lg border px-3 py-2.5 text-start text-sm hover:bg-muted">
                <Folder className="size-4 text-sky-500" />
                <span className="truncate">{f}</span>
              </button>
            ))}
            {!TREE[folder]?.length && (
              <button type="button" onClick={() => setPath(["Files", "Studio Nord", "Clients", "Maya Chen", "Consent forms"])} className="col-span-2 rounded-lg border border-dashed px-3 py-3 text-sm text-muted-foreground hover:bg-muted">
                Empty folder. Jump to a deep path
              </button>
            )}
          </div>
        </div>

        {/* Booking wizard: arrow-steps trail grows as the client moves forward. */}
        <div className="flex min-w-0 flex-col gap-4 rounded-xl border bg-card p-4">
          <Breadcrumb
            variant="arrow-steps"
            tone="success"
            size="sm"
            aria-label="Booking steps"
            items={STEPS.slice(0, step + 1).map((s, i) => ({ label: `${i + 1}. ${s}`, onClick: () => setStep(i) }))}
          />
          <div className="flex flex-col gap-1">
            <span className="text-sm font-semibold">{STEPS[step]}</span>
            <span className="text-sm text-muted-foreground">
              {["Balayage, 2h, $160", "Any available stylist", "Thu Nov 6, 14:30", "Maya Chen, +49 151 2345", "Pay $48 deposit to confirm"][step]}
            </span>
          </div>
          <div className="mt-auto flex justify-between gap-2">
            <button type="button" disabled={step === 0} onClick={() => setStep((s) => s - 1)} className="rounded-md border px-3 py-1.5 text-sm hover:bg-muted disabled:opacity-40">
              Back
            </button>
            <button type="button" onClick={() => setStep((s) => (s === STEPS.length - 1 ? 0 : s + 1))} className="rounded-md bg-primary px-3 py-1.5 text-sm font-medium text-primary-foreground">
              {step === STEPS.length - 1 ? "Start over" : "Next"}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
