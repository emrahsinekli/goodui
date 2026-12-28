"use client"

import * as React from "react"
import { ArrowUpRight, CalendarCheck, Check, Clock, CreditCard, MapPin, MoreHorizontal, Sparkles, TrendingUp, Users } from "lucide-react"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  type CardAnimation,
  type CardTone,
  type CardVariant,
} from "@/registry/components/core/card"
import { Button } from "@/registry/components/core/button"

const VARIANTS: { v: CardVariant; tone: CardTone }[] = [
  { v: "elevated", tone: "primary" },
  { v: "outline", tone: "primary" },
  { v: "soft", tone: "info" },
  { v: "glass", tone: "primary" },
  { v: "gradient-border", tone: "info" },
  { v: "neo", tone: "warning" },
  { v: "inset", tone: "primary" },
  { v: "dashed", tone: "primary" },
]

const HOVERS: { a: CardAnimation; tone: CardTone; hint: string }[] = [
  { a: "lift", tone: "primary", hint: "Rises with a soft shadow" },
  { a: "tilt", tone: "info", hint: "Follows the pointer in 3D" },
  { a: "spotlight", tone: "info", hint: "A light follows the pointer" },
  { a: "glow", tone: "success", hint: "Tone-colored halo" },
  { a: "border-beam", tone: "info", hint: "A light runs the border" },
  { a: "scale", tone: "primary", hint: "Grows a touch" },
]

const PLANS = [
  { name: "Starter", price: 0, blurb: "One chair, the basics.", perks: ["Online booking page", "Email reminders"] },
  { name: "Studio", price: 29, blurb: "For busy studios with a team.", perks: ["Unlimited bookings", "SMS reminders", "Deposits & payments"] },
]

export default function CardDemo() {
  const [plan, setPlan] = React.useState("Studio")
  const [booked, setBooked] = React.useState(false)

  return (
    <div className="flex w-full max-w-4xl flex-col gap-8">
      {/* Variant gallery */}
      <div className="grid grid-cols-2 gap-3 rounded-2xl sm:gap-4 bg-[radial-gradient(at_10%_30%,color-mix(in_oklab,#f472b6_35%,transparent)_0,transparent_40%),radial-gradient(at_45%_25%,color-mix(in_oklab,#60a5fa_40%,transparent)_0,transparent_35%)] p-1 md:grid-cols-4">
        {VARIANTS.map(({ v, tone }) => (
          <Card key={v} variant={v} tone={tone} padding="sm" accent={v === "outline" ? "top" : "none"}>
            <CardHeader icon={v === "soft" || v === "gradient-border" ? <CalendarCheck /> : undefined}>
              <CardTitle className="font-mono text-[13px]">{v}</CardTitle>
              <CardDescription className="text-xs">{v === "outline" ? "with accent top" : "12 bookings this week"}</CardDescription>
            </CardHeader>
          </Card>
        ))}
      </div>

      {/* Hover layer */}
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
        {HOVERS.map(({ a, tone, hint }) => (
          <Card key={a} animation={a} tone={tone} variant={a === "border-beam" ? "outline" : "elevated"} padding="sm" radius="xl">
            <CardHeader>
              <CardTitle className="font-mono text-[13px]">{a}</CardTitle>
              <CardDescription className="text-xs">{hint}</CardDescription>
            </CardHeader>
          </Card>
        ))}
      </div>

      {/* Compositions */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card tone="info" animation="spotlight" radius="xl">
          <CardHeader icon={<TrendingUp />} action={<span className="rounded-full bg-emerald-500/12 px-2 py-0.5 text-xs font-medium text-emerald-700 dark:text-emerald-400">+18%</span>}>
            <CardDescription>Revenue · October</CardDescription>
            <CardTitle className="text-2xl tabular-nums">$24,380</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex h-14 items-end gap-1" aria-hidden="true">
              {[38, 52, 44, 61, 58, 72, 66, 80, 74, 92, 86, 100].map((h, i) => (
                <span key={i} className="flex-1 rounded-sm bg-[color-mix(in_oklab,var(--pc-c)_70%,transparent)]" style={{ height: `${h}%`, opacity: 0.35 + i * 0.055 }} />
              ))}
            </div>
          </CardContent>
          <CardFooter separated className="text-xs text-muted-foreground">
            <Users className="size-3.5" /> 312 clients
            <span className="ms-auto inline-flex items-center gap-1 font-medium text-foreground">
              Report <ArrowUpRight className="size-3.5" />
            </span>
          </CardFooter>
        </Card>

        <Card accent="left" tone={booked ? "success" : "warning"} shadow="sm" radius="xl">
          <CardHeader action={<Button size="xs" variant="ghost" tone="neutral" iconOnly aria-label="More"><MoreHorizontal /></Button>}>
            <CardTitle>Balayage with Ana</CardTitle>
            <CardDescription>{booked ? "Confirmed · deposit paid" : "Awaiting deposit"}</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-2 text-muted-foreground">
            <span className="inline-flex items-center gap-2"><Clock className="size-4" /> Thu, Nov 6 · 09:30–11:30</span>
            <span className="inline-flex items-center gap-2"><MapPin className="size-4" /> Studio Lumen, Chair 2</span>
            <span className="inline-flex items-center gap-2"><CreditCard className="size-4" /> $40 deposit of $180</span>
          </CardContent>
          <CardFooter>
            <Button size="sm" tone={booked ? "neutral" : "success"} variant={booked ? "outline" : "solid"} animation="press" iconLeft={booked ? undefined : <Check />} onClick={() => setBooked((b) => !b)}>
              {booked ? "Undo" : "Mark paid"}
            </Button>
            <Button size="sm" variant="ghost" tone="neutral">Reschedule</Button>
          </CardFooter>
        </Card>

        <div role="radiogroup" aria-label="Plan" className="flex flex-col gap-3">
          {PLANS.map((p) => {
            const on = plan === p.name
            return (
              <Card
                key={p.name}
                role="radio"
                aria-checked={on}
                tabIndex={0}
                onClick={() => setPlan(p.name)}
                onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), setPlan(p.name))}
                variant={on ? "gradient-border" : "outline"}
                shadow={on ? "glow" : "none"}
                tone="info"
                animation="lift"
                padding="sm"
                radius="xl"
                className="cursor-pointer"
              >
                <CardHeader icon={on ? <Sparkles /> : undefined} action={<span className="text-lg font-semibold tabular-nums">${p.price}<span className="text-xs font-normal text-muted-foreground">/mo</span></span>}>
                  <CardTitle>{p.name}</CardTitle>
                  <CardDescription className="text-xs">{p.blurb}</CardDescription>
                </CardHeader>
                <CardContent className="flex flex-wrap gap-x-3 gap-y-1 text-xs text-muted-foreground">
                  {p.perks.map((k) => (
                    <span key={k} className="inline-flex items-center gap-1"><Check className="size-3" /> {k}</span>
                  ))}
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </div>
  )
}
