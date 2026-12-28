"use client"

import * as React from "react"
import { Checkbox, Radio, RadioGroup, type CheckboxAnimation, type CheckboxVariant } from "@/registry/components/core/checkbox"

const VARIANTS: CheckboxVariant[] = ["default", "filled", "outline", "circle", "neo"]
const TONES = ["primary", "neutral", "success", "warning", "danger", "info"] as const
const ANIMS: CheckboxAnimation[] = ["none", "draw", "pop", "bounce"]

const ROWS = [
  { id: "b1", client: "Maya Chen", service: "Balayage", total: "$180" },
  { id: "b2", client: "Jonas Weber", service: "Beard trim", total: "$35" },
  { id: "b3", client: "Aisha Khan", service: "Cut & style", total: "$75" },
]

const PLANS = [
  { value: "starter", name: "Starter", price: "$12", note: "1 calendar, 100 bookings/mo" },
  { value: "pro", name: "Pro", price: "$29", note: "5 calendars, SMS reminders" },
  { value: "team", name: "Team", price: "$79", note: "Unlimited staff, payroll export" },
]

export default function CheckboxDemo() {
  const [all, setAll] = React.useState(true)
  const [selected, setSelected] = React.useState<string[]>(["b1"])
  const [plan, setPlan] = React.useState("pro")
  const [addons, setAddons] = React.useState({ sms: true, deposits: false })
  const [terms, setTerms] = React.useState(false)
  const [tried, setTried] = React.useState(false)

  const allSelected = selected.length === ROWS.length
  const toggleRow = (id: string, on: boolean) => setSelected((s) => (on ? [...s, id] : s.filter((x) => x !== id)))
  const total = { starter: 12, pro: 29, team: 79 }[plan as "starter" | "pro" | "team"] + (addons.sms ? 6 : 0) + (addons.deposits ? 4 : 0)

  return (
    <div className="flex w-full max-w-4xl flex-col gap-8">
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {VARIANTS.map((v) => (
          <div key={v} className="flex flex-col gap-3 rounded-lg border bg-card p-4">
            <span className="font-mono text-[11px] text-muted-foreground">{v}</span>
            <div className="flex flex-wrap items-center gap-4">
              <Checkbox variant={v} aria-label={`${v} unchecked`} />
              <Checkbox variant={v} defaultChecked aria-label={`${v} checked`} tone={v === "neo" ? "warning" : "primary"} />
              <Checkbox variant={v} indeterminate aria-label={`${v} indeterminate`} tone={v === "neo" ? "warning" : "primary"} />
              <RadioGroup variant={v} orientation="horizontal" defaultValue="a" aria-label={`${v} radio`} className="ms-auto" tone={v === "neo" ? "warning" : "primary"}>
                <Radio value="a" aria-label="Option A" />
                <Radio value="b" aria-label="Option B" />
              </RadioGroup>
            </div>
          </div>
        ))}
        <div className="flex flex-col gap-3 rounded-lg border bg-card p-4">
          <span className="font-mono text-[11px] text-muted-foreground">card</span>
          <Checkbox variant="card" size="sm" defaultChecked label="Deposit required" description="30% at booking" labelPosition="left" />
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
        {TONES.map((t) => (
          <Checkbox key={t} tone={t} defaultChecked label={t} size="sm" />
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
            <div key={a} className="flex items-center gap-4">
              <Checkbox animation={a} checked={all} onCheckedChange={setAll} size="lg" tone="success" label={a} />
              <RadioGroup animation={a} value={all ? "on" : "off"} onValueChange={(v) => setAll(v === "on")} orientation="horizontal" size="lg" tone="success" aria-label={`${a} radio`}>
                <Radio value="on" aria-label="On" />
                <Radio value="off" aria-label="Off" />
              </RadioGroup>
            </div>
          ))}
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {/* Bulk actions with a tri-state "select all". */}
        <div className="flex flex-col rounded-xl border bg-card">
          <div className="flex items-center gap-3 border-b px-4 py-3">
            <Checkbox
              checked={allSelected}
              indeterminate={selected.length > 0 && !allSelected}
              onCheckedChange={() => setSelected(allSelected ? [] : ROWS.map((r) => r.id))}
              aria-label="Select all bookings"
              animation="pop"
            />
            <span className="text-sm font-semibold">{selected.length ? `${selected.length} selected` : "Today's bookings"}</span>
            <button type="button" disabled={!selected.length} onClick={() => setSelected([])} className="ms-auto rounded-md border px-2.5 py-1 text-xs hover:bg-muted disabled:opacity-40">
              Send reminder
            </button>
          </div>
          {ROWS.map((r) => (
            <div key={r.id} className="flex items-center gap-3 border-b px-4 py-2.5 text-sm last:border-b-0">
              <Checkbox checked={selected.includes(r.id)} onCheckedChange={(on) => toggleRow(r.id, on)} aria-label={`Select ${r.client}`} animation="pop" />
              <span className="min-w-0 flex-1 truncate">
                <span className="font-medium">{r.client}</span> <span className="text-muted-foreground">· {r.service}</span>
              </span>
              <span className="tabular-nums text-muted-foreground">{r.total}</span>
            </div>
          ))}
          <form
            className="flex flex-wrap items-center gap-3 border-t px-4 py-3"
            onSubmit={(e) => {
              e.preventDefault()
              setTried(true)
            }}
          >
            <Checkbox
              checked={terms}
              onCheckedChange={setTerms}
              invalid={tried && !terms}
              size="sm"
              label="I agree to the cancellation policy"
              description={tried && !terms ? "Required before you can book." : undefined}
              tone="info"
              animation="bounce"
            />
            <button type="submit" className="ms-auto rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground">
              {tried && terms ? "Booked" : "Book"}
            </button>
          </form>
        </div>

        {/* Plan picker: card radios + card checkboxes, the whole card is clickable. */}
        <div className="flex flex-col gap-3">
          <RadioGroup variant="card" value={plan} onValueChange={setPlan} labelPosition="left" shadow="glow" tone="info" aria-label="Plan" className="sm:grid-cols-3">
            {PLANS.map((p) => (
              <Radio key={p.value} value={p.value} label={p.name} description={p.note} size="sm">
                <span className="mt-1 text-lg font-semibold tabular-nums">
                  {p.price}
                  <span className="text-xs font-normal text-foreground/70">/mo</span>
                </span>
              </Radio>
            ))}
          </RadioGroup>
          <div className="grid gap-2.5 sm:grid-cols-2">
            <Checkbox variant="card" tone="info" size="sm" checked={addons.sms} onCheckedChange={(sms) => setAddons((a) => ({ ...a, sms }))} label="SMS pack" description="+$6/mo, 500 texts" />
            <Checkbox variant="card" tone="info" size="sm" checked={addons.deposits} onCheckedChange={(deposits) => setAddons((a) => ({ ...a, deposits }))} label="Deposits" description="+$4/mo, no-show protection" />
          </div>
          <div className="flex items-center justify-between rounded-xl border bg-muted/40 px-4 py-3 text-sm">
            <span className="text-muted-foreground">Total</span>
            <span className="font-semibold tabular-nums">${total}/mo</span>
          </div>
        </div>
      </div>
    </div>
  )
}
