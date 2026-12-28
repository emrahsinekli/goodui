"use client"

import * as React from "react"
import { LayoutGrid, List, Map as MapIcon, MapPin, Phone, Video } from "lucide-react"
import { SegmentedControl } from "@/registry/components/navigation/segmented-control"
import { NumberFlow } from "@/registry/components/numbers/number-flow"

const PLANS = { monthly: 29, yearly: 23 }

const TYPES = {
  "in-person": "Studio 2, 18 Kingsland Rd · 45 min",
  video: "Google Meet link sent after booking · 30 min",
  phone: "We call you at the booked time · 20 min",
}

export default function SegmentedControlDemo() {
  const [period, setPeriod] = React.useState<keyof typeof PLANS>("monthly")
  const [type, setType] = React.useState<keyof typeof TYPES>("in-person")
  const [layout, setLayout] = React.useState("list")

  return (
    <div className="flex w-full max-w-md flex-col gap-6">
      <div className="flex flex-col items-center gap-3 rounded-xl border bg-card p-5 text-card-foreground shadow-sm">
        <SegmentedControl
          aria-label="Billing period"
          size="lg"
          value={period}
          onValueChange={(v) => setPeriod(v as keyof typeof PLANS)}
          options={[
            { value: "monthly", label: "Monthly" },
            {
              value: "yearly",
              label: (
                <span className="inline-flex items-center gap-1.5">
                  Yearly <span className="rounded-full bg-emerald-500/15 px-1.5 text-[11px] text-emerald-800 dark:text-emerald-400">−20%</span>
                </span>
              ),
            },
          ]}
        />
        <div className="flex items-end gap-1">
          <NumberFlow value={PLANS[period]} prefix="$" className="text-4xl font-semibold tracking-tight" />
          <span className="mb-1.5 text-sm text-muted-foreground">/ staff seat / month</span>
        </div>
        <p className="text-xs text-muted-foreground">{period === "yearly" ? "Billed $276 per seat once a year" : "Billed monthly, cancel any time"}</p>
      </div>

      <div className="flex flex-col gap-2">
        <div className="text-sm font-medium">Appointment type</div>
        <SegmentedControl
          aria-label="Appointment type"
          fullWidth
          value={type}
          onValueChange={(v) => setType(v as keyof typeof TYPES)}
          options={[
            { value: "in-person", label: "In person", icon: MapPin },
            { value: "video", label: "Video", icon: Video },
            { value: "phone", label: "Phone", icon: Phone },
          ]}
        />
        <p className="text-xs text-muted-foreground">{TYPES[type]}</p>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-col gap-2">
          <div className="text-sm font-medium">Clients view</div>
          <SegmentedControl
            aria-label="Clients view"
            size="sm"
            value={layout}
            onValueChange={setLayout}
            options={[
              { value: "list", icon: List, ariaLabel: "List" },
              { value: "grid", icon: LayoutGrid, ariaLabel: "Grid" },
              { value: "map", icon: MapIcon, ariaLabel: "Map" },
            ]}
          />
        </div>
        <div className="flex flex-col items-end gap-2">
          <div className="text-sm font-medium">Reminders</div>
          <SegmentedControl
            aria-label="Reminder timing"
            size="sm"
            defaultValue="24h"
            options={[
              { value: "1h", label: "1 h" },
              { value: "24h", label: "24 h" },
              { value: "48h", label: "48 h" },
              { value: "off", label: "Off" },
            ]}
          />
        </div>
      </div>
      <p className="-mt-3 text-xs text-muted-foreground">
        Showing clients as a <span className="font-medium text-foreground">{layout}</span>. Tip: focus a control and use the arrow keys.
      </p>
    </div>
  )
}
