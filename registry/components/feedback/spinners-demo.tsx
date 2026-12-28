"use client"

import * as React from "react"
import { Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Spinner, type SpinnerVariant } from "@/registry/components/feedback/spinners"

const VARIANTS: { variant: SpinnerVariant; title: string; use: string }[] = [
  { variant: "ring", title: "Ring", use: "Saving changes" },
  { variant: "dots", title: "Dots", use: "Loading clients" },
  { variant: "bars", title: "Bars", use: "Syncing calendar" },
  { variant: "pulse", title: "Pulse", use: "Waiting for payment" },
  { variant: "orbit", title: "Orbit", use: "Finding a free slot" },
  { variant: "typing", title: "Typing", use: "Maya is typing" },
]
const SIZES = ["sm", "md", "lg", "xl"] as const
const COLORS = [
  { label: "Primary", className: "text-primary" },
  { label: "Muted", className: "text-muted-foreground" },
  { label: "Emerald", className: "text-emerald-500" },
  { label: "Violet", className: "text-violet-500" },
]

function Segmented<T extends string>({ label, value, options, onChange }: { label: string; value: T; options: readonly T[]; onChange: (v: T) => void }) {
  return (
    <div
      role="radiogroup"
      aria-label={label}
      className="flex gap-1 rounded-lg border bg-muted/40 p-1"
      onKeyDown={(e) => {
        if (!["ArrowLeft", "ArrowRight"].includes(e.key)) return
        e.preventDefault()
        const i = options.indexOf(value)
        const next = options[(i + (e.key === "ArrowLeft" ? -1 : 1) + options.length) % options.length]
        onChange(next)
        e.currentTarget.querySelector<HTMLElement>(`[data-value="${next}"]`)?.focus()
      }}
    >
      {options.map((o) => (
        <button
          key={o}
          type="button"
          role="radio"
          data-value={o}
          aria-checked={value === o}
          tabIndex={value === o ? 0 : -1}
          onClick={() => onChange(o)}
          className="rounded-md px-2.5 py-1 text-xs font-medium text-muted-foreground transition-colors outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 aria-checked:bg-background aria-checked:text-foreground aria-checked:shadow-sm"
        >
          {o}
        </button>
      ))}
    </div>
  )
}

export default function SpinnersDemo() {
  const [size, setSize] = React.useState<(typeof SIZES)[number]>("lg")
  const [color, setColor] = React.useState(COLORS[0].label)
  const [saving, setSaving] = React.useState<"idle" | "saving" | "saved">("idle")
  const tone = COLORS.find((c) => c.label === color)?.className

  const save = () => {
    setSaving("saving")
    window.setTimeout(() => setSaving("saved"), 1500)
    window.setTimeout(() => setSaving("idle"), 3000)
  }

  return (
    <div className="flex w-full max-w-2xl flex-col items-center gap-6">
      <div className="grid w-full grid-cols-2 gap-3 sm:grid-cols-3">
        {VARIANTS.map((v) => (
          <div key={v.variant} className="flex flex-col items-center gap-3 rounded-xl border bg-card px-3 py-5 text-center">
            <div className="grid h-12 place-items-center">
              <Spinner variant={v.variant} size={size} className={tone} label={v.use} />
            </div>
            <div>
              <div className="text-sm font-medium">{v.title}</div>
              <div className="text-xs text-muted-foreground">{v.use}…</div>
            </div>
          </div>
        ))}
      </div>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <Segmented label="Size" value={size} options={SIZES} onChange={setSize} />
        <Segmented label="Color" value={color} options={COLORS.map((c) => c.label)} onChange={setColor} />
        <Button size="sm" onClick={save} disabled={saving !== "idle"} className="min-w-28">
          {saving === "saving" ? (
            <>
              <Spinner size="xs" label={null} /> Saving…
            </>
          ) : saving === "saved" ? (
            <>
              <Check /> Saved
            </>
          ) : (
            "Save client"
          )}
        </Button>
      </div>
    </div>
  )
}
