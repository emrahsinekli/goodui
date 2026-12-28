"use client"

import * as React from "react"
import { CalendarDays, CalendarRange, LayoutGrid, LayoutList, List, Moon, Sun, Sunrise } from "lucide-react"
import { ToggleGroup, ToggleGroupItem } from "@/registry/components/core/toggle-group"

const VARIANTS = ["outline", "soft", "solid", "segmented", "neo", "glass"] as const
const TONES = ["primary", "neutral", "success", "warning", "danger", "info"] as const
const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
const PLANS = { monthly: { price: 29, note: "billed monthly" }, yearly: { price: 23, note: "billed $276 yearly" } }

export default function ToggleGroupDemo() {
  const [period, setPeriod] = React.useState<string | null>("yearly")
  const [days, setDays] = React.useState<string[]>(["Mon", "Tue", "Wed", "Thu", "Fri"])
  const [view, setView] = React.useState<string | null>("week")
  const [layout, setLayout] = React.useState<string | null>("list")
  const plan = PLANS[period === "monthly" ? "monthly" : "yearly"]

  return (
    <div className="flex w-full max-w-4xl flex-col gap-8">
      <div className="grid gap-3 sm:grid-cols-2">
        {VARIANTS.map((v) => (
          <div
            key={v}
            className={
              v === "glass"
                ? "flex items-center gap-3 rounded-lg border bg-[linear-gradient(135deg,oklch(0.75_0.12_250),oklch(0.78_0.12_330))] p-3"
                : "flex items-center gap-3 rounded-lg border bg-card p-3"
            }
          >
            <span className={v === "glass" ? "w-16 shrink-0 font-mono text-[11px] text-white" : "w-16 shrink-0 font-mono text-[11px] text-muted-foreground"}>{v}</span>
            <ToggleGroup
              variant={v}
              size="sm"
              defaultValue="week"
              aria-label={`${v} calendar range`}
              items={[
                { value: "day", label: "Day" },
                { value: "week", label: "Week" },
                { value: "month", label: "Month" },
              ]}
            />
          </div>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-3">
        {TONES.map((t) => (
          <ToggleGroup
            key={t}
            tone={t}
            variant="soft"
            size="sm"
            shape="pill"
            animation="pop"
            defaultValue="on"
            aria-label={`${t} tone`}
            items={[
              { value: "on", label: t },
              { value: "off", label: "off" },
            ]}
          />
        ))}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <section className="flex flex-col gap-4 rounded-xl border bg-card p-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-sm font-semibold">Pro plan</h3>
            <ToggleGroup
              variant="segmented"
              shape="pill"
              size="sm"
              value={period}
              onValueChange={setPeriod}
              aria-label="Billing period"
              items={[
                { value: "monthly", label: "Monthly" },
                { value: "yearly", label: "Yearly −20%" },
              ]}
            />
          </div>
          <p className="flex items-baseline gap-1.5">
            <span className="text-3xl font-semibold tabular-nums">${plan.price}</span>
            <span className="text-sm text-muted-foreground">per seat / month, {plan.note}</span>
          </p>
        </section>

        <section className="flex flex-col gap-3 rounded-xl border bg-card p-4">
          <div>
            <h3 className="text-sm font-semibold">Maya&apos;s working days</h3>
            <p className="text-xs text-muted-foreground">Multiple: each day toggles (aria-pressed). Arrows move, Space toggles.</p>
          </div>
          <ToggleGroup type="multiple" variant="outline" tone="success" size="sm" value={days} onValueChange={setDays} aria-label="Working days" fullWidth animation="pop">
            {DAYS.map((d) => (
              <ToggleGroupItem key={d} value={d} className="px-0">
                {d}
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
          <p className="text-xs text-muted-foreground">
            {days.length ? `${days.length} days · ${DAYS.filter((d) => days.includes(d)).join(", ")}` : "No working days set"}
          </p>
        </section>
      </div>

      <section className="flex flex-col gap-3 rounded-xl border bg-card p-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <ToggleGroup
            variant="solid"
            size="sm"
            value={view}
            onValueChange={setView}
            aria-label="Calendar view"
            items={[
              { value: "day", label: "Day", icon: <CalendarDays /> },
              { value: "week", label: "Week", icon: <CalendarRange /> },
              { value: "agenda", label: "Agenda", icon: <LayoutList /> },
              { value: "month", label: "Month", disabled: true },
            ]}
          />
          <ToggleGroup
            variant="outline"
            tone="neutral"
            size="sm"
            value={layout}
            onValueChange={setLayout}
            aria-label="Layout"
            items={[
              { value: "list", icon: <List />, "aria-label": "List", title: "List" },
              { value: "grid", icon: <LayoutGrid />, "aria-label": "Grid", title: "Grid" },
            ]}
          />
        </div>
        <p className="text-sm text-muted-foreground">
          Showing the <span className="font-medium text-foreground">{view ?? "week"}</span> view as a <span className="font-medium text-foreground">{layout ?? "list"}</span>. Month is
          disabled on the free plan.
        </p>
      </section>

      <div className="flex flex-wrap items-start gap-6">
        <ToggleGroup
          orientation="vertical"
          variant="soft"
          defaultValue="morning"
          aria-label="Preferred time"
          items={[
            { value: "morning", label: "Morning", icon: <Sunrise /> },
            { value: "afternoon", label: "Afternoon", icon: <Sun /> },
            { value: "evening", label: "Evening", icon: <Moon /> },
          ]}
        />
        <ToggleGroup
          variant="neo"
          tone="warning"
          defaultValue="30"
          aria-label="Slot length"
          items={[
            { value: "15", label: "15m" },
            { value: "30", label: "30m" },
            { value: "60", label: "1h" },
          ]}
        />
        <ToggleGroup
          variant="neo"
          attached={false}
          deselectable
          tone="info"
          size="lg"
          defaultValue="sms"
          aria-label="Reminder channel"
          items={[
            { value: "sms", label: "SMS" },
            { value: "email", label: "Email" },
          ]}
        />
      </div>
    </div>
  )
}
