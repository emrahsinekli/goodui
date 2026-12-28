"use client"

import * as React from "react"
import { Clock, Users } from "lucide-react"
import { NumberInput } from "@/registry/components/core/number-input"

const VARIANTS = ["outline", "filled", "underline", "ghost", "neo", "glass"] as const
const TONES = ["primary", "neutral", "success", "warning", "danger", "info"] as const
const usd = { style: "currency", currency: "USD" } as const
const money = new Intl.NumberFormat("en-US", usd)

export default function NumberInputDemo() {
  const [seats, setSeats] = React.useState<number | null>(8)
  const [discount, setDiscount] = React.useState<number | null>(0.15)
  const [guests, setGuests] = React.useState<number | null>(4)
  const [deposit, setDeposit] = React.useState<number | null>(1250)
  const subtotal = (seats ?? 0) * 12
  const total = subtotal * (1 - (discount ?? 0))

  return (
    <div className="flex w-full max-w-4xl flex-col gap-8">
      <div className="grid gap-3 sm:grid-cols-3">
        {VARIANTS.map((v) => (
          <div
            key={v}
            className={
              v === "glass"
                ? "rounded-lg border bg-[linear-gradient(135deg,oklch(0.75_0.12_250),oklch(0.78_0.12_330))] p-3"
                : "rounded-lg border bg-card p-3"
            }
          >
            <NumberInput variant={v} label={v} steppers={v === "neo" ? "split" : "end"} defaultValue={2} min={0} max={12} fullWidth leading={<Users />} />
          </div>
        ))}
      </div>

      <div className="flex flex-wrap items-end gap-3">
        {TONES.map((t) => (
          <NumberInput key={t} tone={t} size="sm" steppers="split" shape="pill" defaultValue={3} min={0} aria-label={`${t} tone`} className="w-32" />
        ))}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <section className="flex flex-col gap-4 rounded-xl border bg-card p-4">
          <div>
            <h3 className="text-sm font-semibold">Team plan</h3>
            <p className="text-xs text-muted-foreground">Hold + to add seats quickly. Arrow keys, PageUp/PageDown and the wheel work while focused.</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <NumberInput label="Seats" value={seats} onValueChange={setSeats} min={1} max={250} steppers="split" fullWidth stepAnimation="pop" />
            <NumberInput
              label="Discount"
              value={discount}
              onValueChange={setDiscount}
              min={0}
              max={0.5}
              step={0.05}
              format={{ style: "percent" }}
              tone="success"
              fullWidth
              description={`Raw value: ${discount ?? "empty"}`}
            />
          </div>
          <div className="flex items-baseline justify-between border-t pt-3 text-sm">
            <span className="text-muted-foreground">
              {seats ?? 0} × $12 {discount ? `− ${Math.round(discount * 100)}%` : ""}
            </span>
            <span className="text-lg font-semibold tabular-nums">{money.format(total)}/mo</span>
          </div>
        </section>

        <section className="flex flex-col gap-4 rounded-xl border bg-card p-4">
          <div>
            <h3 className="text-sm font-semibold">Booking rules</h3>
            <p className="text-xs text-muted-foreground">Units, locales and an out-of-range state that is kept and flagged.</p>
          </div>
          <NumberInput
            label="Session length"
            defaultValue={45}
            min={15}
            max={240}
            step={15}
            format={{ style: "unit", unit: "minute", unitDisplay: "long" }}
            steppers="stacked"
            leading={<Clock />}
            fullWidth
          />
          <div className="grid gap-3 sm:grid-cols-2">
            <NumberInput
              label="Guests per table"
              value={guests}
              onValueChange={setGuests}
              min={1}
              max={8}
              clampOnBlur={false}
              message="Tables seat up to 8 guests."
              trailing="guests"
              fullWidth
            />
            <NumberInput
              label="Deposit (de-DE)"
              value={deposit}
              onValueChange={setDeposit}
              locale="de-DE"
              format={{ style: "currency", currency: "EUR" }}
              min={0}
              step={50}
              largeStep={500}
              variant="filled"
              tone="info"
              fullWidth
              description={`Raw value: ${deposit ?? "empty"}`}
            />
          </div>
        </section>
      </div>

      <div className="flex flex-wrap items-end gap-4">
        <NumberInput label="Small" size="sm" defaultValue={1} min={0} steppers="split" />
        <NumberInput label="Medium" size="md" defaultValue={10} step={5} animation="glow" />
        <NumberInput label="Large" size="lg" defaultValue={99} format={usd} steppers="stacked" animation="lift" shadow="md" />
        <NumberInput label="Read only" defaultValue={42} readOnly steppers="none" variant="filled" />
        <NumberInput label="Disabled" defaultValue={0} disabled />
      </div>
    </div>
  )
}
