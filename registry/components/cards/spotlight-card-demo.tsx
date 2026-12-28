"use client"

import * as React from "react"
import { Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { SpotlightCard, SpotlightGroup } from "@/registry/components/cards/spotlight-card"

const PLANS = [
  { name: "Starter", price: 19, blurb: "For solo pros", features: ["1 calendar", "Online booking page", "Email reminders"] },
  { name: "Growth", price: 49, blurb: "For busy studios", features: ["Up to 8 staff", "SMS reminders", "Deposits & waitlist"] },
  { name: "Scale", price: 129, blurb: "For multi-location", features: ["Unlimited staff", "AI receptionist", "Priority support"] },
]

const TINTS = {
  neutral: { label: "Neutral", fill: undefined, border: undefined },
  emerald: { label: "Emerald", fill: "oklch(0.7 0.15 160 / 0.12)", border: "oklch(0.7 0.15 160 / 0.9)" },
  violet: { label: "Violet", fill: "oklch(0.62 0.2 295 / 0.12)", border: "oklch(0.65 0.2 295 / 0.9)" },
} as const

type Tint = keyof typeof TINTS

export default function SpotlightCardDemo() {
  const [linked, setLinked] = React.useState(true)
  const [tint, setTint] = React.useState<Tint>("neutral")
  const [chosen, setChosen] = React.useState("Growth")
  const t = TINTS[tint]

  const cards = PLANS.map((p) => (
    <SpotlightCard key={p.name} spotlightColor={t.fill} borderColor={t.border} className={p.name === "Starter" ? "hidden flex-col p-5 sm:flex" : "flex flex-col p-5"}>
      <div className="flex items-center justify-between">
        <div className="text-sm font-medium">{p.name}</div>
        {p.name === "Growth" && <span className="rounded-full bg-muted px-2 py-0.5 text-[11px] font-medium text-muted-foreground">Popular</span>}
      </div>
      <div className="mt-3 flex items-baseline gap-1">
        <span className="text-3xl font-semibold tracking-tight">${p.price}</span>
        <span className="text-sm text-muted-foreground">/ mo</span>
      </div>
      <div className="text-sm text-muted-foreground">{p.blurb}</div>
      <ul className="mt-4 flex-1 space-y-1.5 text-sm">
        {p.features.map((f) => (
          <li key={f} className="flex items-center gap-2">
            <Check className="size-3.5 text-muted-foreground" /> {f}
          </li>
        ))}
      </ul>
      <Button
        className="mt-5 w-full"
        variant={chosen === p.name ? "default" : "outline"}
        aria-pressed={chosen === p.name}
        onClick={() => setChosen(p.name)}
      >
        {chosen === p.name ? (
          <>
            <Check /> Current plan
          </>
        ) : (
          `Switch to ${p.name}`
        )}
      </Button>
    </SpotlightCard>
  ))

  return (
    <div className="flex w-full max-w-3xl flex-col gap-6">
      {linked ? (
        <SpotlightGroup className="grid gap-4 sm:grid-cols-3">{cards}</SpotlightGroup>
      ) : (
        <div className="grid gap-4 sm:grid-cols-3">{cards}</div>
      )}

      <div className="flex flex-wrap items-center justify-center gap-4">
        <div className="flex items-center gap-2">
          <Switch id="spot-linked" checked={linked} onCheckedChange={(v) => setLinked(v)} />
          <Label htmlFor="spot-linked">Linked borders</Label>
        </div>
        <div className="inline-flex rounded-lg border p-0.5" role="group" aria-label="Spotlight color">
          {(Object.keys(TINTS) as Tint[]).map((k) => (
            <Button key={k} size="sm" variant={tint === k ? "secondary" : "ghost"} aria-pressed={tint === k} onClick={() => setTint(k)}>
              {TINTS[k].label}
            </Button>
          ))}
        </div>
      </div>
    </div>
  )
}
