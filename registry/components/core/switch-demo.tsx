"use client"

import * as React from "react"
import { Switch, type SwitchAnimation, type SwitchVariant } from "@/registry/components/core/switch"

const VARIANTS: SwitchVariant[] = ["ios", "material", "square", "neo", "icon-thumb", "label-inside"]
const TONES = ["primary", "neutral", "success", "warning", "danger", "info"] as const
const ANIMS: SwitchAnimation[] = ["none", "smooth", "spring", "bounce"]

export default function SwitchDemo() {
  const [all, setAll] = React.useState(true)
  const [autoConfirm, setAutoConfirm] = React.useState(false)
  const [saving, setSaving] = React.useState(false)
  const [online, setOnline] = React.useState(true)
  const [dark, setDark] = React.useState(false)

  // Simulates a server round-trip: the thumb shows a spinner until the "request" resolves.
  const saveAutoConfirm = (next: boolean) => {
    setSaving(true)
    setTimeout(() => {
      setAutoConfirm(next)
      setSaving(false)
    }, 900)
  }

  return (
    <div className="flex w-full max-w-4xl flex-col gap-8">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {VARIANTS.map((v) => (
          <div key={v} className="flex flex-col gap-3 rounded-lg border bg-card p-4">
            <span className="font-mono text-[11px] text-muted-foreground">{v}</span>
            <div className="flex items-center gap-3">
              <Switch variant={v} aria-label={`${v} off`} />
              <Switch variant={v} defaultChecked aria-label={`${v} on`} tone={v === "neo" ? "warning" : v === "material" ? "info" : "primary"} />
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
        {TONES.map((t) => (
          <Switch key={t} tone={t} defaultChecked size="sm" label={t} shadow="glow" />
        ))}
      </div>

      <div className="flex flex-col gap-3 rounded-lg border bg-card p-4">
        <div className="flex items-center justify-between gap-3">
          <span className="text-sm font-medium">Animations</span>
          <button type="button" onClick={() => setAll((a) => !a)} className="rounded-md border px-2.5 py-1 text-xs hover:bg-muted">
            Toggle all
          </button>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {ANIMS.map((a) => (
            <Switch key={a} animation={a} checked={all} onCheckedChange={setAll} size="lg" tone="success" label={a} />
          ))}
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-[1.3fr_1fr]">
        <div className="flex flex-col divide-y rounded-xl border bg-card">
          <div className="px-4 py-3 text-sm font-semibold">Booking notifications</div>
          <div className="px-4 py-3">
            <Switch labelPosition="left" defaultChecked label="SMS reminders" description="Text clients 24 hours before their appointment." tone="success" />
          </div>
          <div className="px-4 py-3">
            <Switch labelPosition="left" defaultChecked label="Email receipts" description="Send a PDF receipt after checkout." variant="material" tone="info" />
          </div>
          <div className="px-4 py-3">
            <Switch
              labelPosition="left"
              checked={autoConfirm}
              loading={saving}
              onCheckedChange={saveAutoConfirm}
              label="Auto-confirm bookings"
              description={saving ? "Saving..." : autoConfirm ? "New bookings are confirmed instantly." : "You approve each booking by hand."}
            />
          </div>
          <div className="px-4 py-3">
            <Switch labelPosition="left" disabled label="Deposits" description="Connect Stripe to require a deposit." />
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between gap-3 rounded-xl border bg-card p-4">
            <div className="flex flex-col">
              <span className="text-sm font-semibold">Online booking</span>
              <span className="text-[13px] text-muted-foreground">{online ? "Clients can book 24/7" : "Booking page is paused"}</span>
            </div>
            <Switch variant="label-inside" onText="OPEN" offText="PAUSED" checked={online} onCheckedChange={setOnline} tone="success" size="lg" aria-label="Online booking" />
          </div>
          <div className={dark ? "flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-zinc-900 p-4 text-white" : "flex items-center justify-between gap-3 rounded-xl border bg-card p-4"}>
            <div className="flex flex-col">
              <span className="text-sm font-semibold">Calendar theme</span>
              <span className={dark ? "text-[13px] text-white/60" : "text-[13px] text-muted-foreground"}>{dark ? "Dark" : "Light"}</span>
            </div>
            <Switch variant="icon-thumb" icons="theme" checked={dark} onCheckedChange={setDark} tone="info" animation="bounce" size="lg" aria-label="Dark calendar" />
          </div>
          <div className="flex items-center justify-between gap-3 rounded-xl border bg-card p-4">
            <span className="text-sm font-semibold">Show prices</span>
            <Switch variant="neo" defaultChecked tone="warning" aria-label="Show prices" />
          </div>
        </div>
      </div>
    </div>
  )
}
