"use client"

import * as React from "react"
import { ArrowRight, CalendarPlus, Download, Sparkles, Trash2 } from "lucide-react"
import { Button } from "@/registry/components/core/button"

const VARIANTS = ["solid", "soft", "outline", "dashed", "ghost", "link", "gradient", "neo", "pushable"] as const
const TONES = ["primary", "neutral", "success", "warning", "danger", "info"] as const

export default function ButtonDemo() {
  const [saving, setSaving] = React.useState(false)
  const save = () => {
    setSaving(true)
    setTimeout(() => setSaving(false), 1400)
  }
  return (
    <div className="flex w-full max-w-4xl flex-col gap-8">
      <div className="grid gap-3 sm:grid-cols-3">
        {VARIANTS.map((v) => (
          <div key={v} className="flex items-center gap-3 rounded-lg border bg-card p-3">
            <span className="w-16 shrink-0 font-mono text-[11px] text-muted-foreground">{v}</span>
            <Button variant={v} size="sm" animation={v === "gradient" ? "shine" : "press"}>
              Book now
            </Button>
          </div>
        ))}
      </div>
      <div className="flex flex-wrap items-center gap-2">
        {TONES.map((t) => (
          <Button key={t} tone={t} variant="soft" size="sm" shape="pill">
            {t}
          </Button>
        ))}
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <Button animation="shimmer" shadow="glow" iconLeft={<Sparkles />}>
          Upgrade to Pro
        </Button>
        <Button variant="outline" animation="arrow" iconRight={<ArrowRight />}>
          See availability
        </Button>
        <Button tone="success" animation="ripple" iconLeft={<CalendarPlus />}>
          Add to calendar
        </Button>
        <Button tone="neutral" variant="soft" animation="lift" shadow="sm" iconLeft={<Download />}>
          Export CSV
        </Button>
        <Button tone="danger" variant="ghost" iconOnly aria-label="Delete booking">
          <Trash2 />
        </Button>
        <Button loading={saving} onClick={save} animation="press">
          {saving ? "Saving" : "Save changes"}
        </Button>
        <Button animation="pulse" shape="pill" size="lg">
          Join the waitlist
        </Button>
      </div>
    </div>
  )
}
