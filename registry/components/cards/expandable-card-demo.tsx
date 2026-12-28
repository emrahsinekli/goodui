"use client"

import * as React from "react"
import { Check, ChevronsDownUp, ChevronsUpDown, Star } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ExpandableCard, ExpandableCardContent, ExpandableCardTrigger } from "@/registry/components/cards/expandable-card"
import { cn } from "@/lib/utils"

const SERVICES = [
  { name: "Check-up & clean", time: "30 min", price: 85 },
  { name: "Whitening", time: "60 min", price: 240 },
  { name: "Filling", time: "45 min", price: 160 },
]
const SLOTS = ["15:30", "16:15", "17:00"]

export default function ExpandableCardDemo() {
  const [open, setOpen] = React.useState({ staff: true, plan: false })
  const [slot, setSlot] = React.useState<string | null>(null)
  const [trial, setTrial] = React.useState(false)
  const allOpen = open.staff && open.plan

  return (
    <div className="flex w-full max-w-2xl flex-col gap-5">
      <div className="grid items-start gap-4 sm:grid-cols-2">
        <ExpandableCard open={open.staff} onOpenChange={(v) => setOpen((o) => ({ ...o, staff: v }))}>
          <ExpandableCardTrigger>
            <span className="flex items-center gap-3">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-sky-500/10 text-sm font-semibold text-sky-700 dark:text-sky-300">
                AH
              </span>
              <span className="min-w-0">
                <span className="block truncate text-sm font-medium">Dr. Amelia Hart</span>
                <span className="block truncate text-xs text-muted-foreground">Dentist · Northside Dental</span>
                <span className="mt-1 inline-flex items-center gap-1 text-xs text-muted-foreground">
                  <Star className="size-3 fill-amber-400 text-amber-400" /> 4.9 · 212 reviews
                </span>
              </span>
            </span>
          </ExpandableCardTrigger>
          <ExpandableCardContent>
            <p className="text-sm text-muted-foreground">Gentle, unhurried appointments. Speaks English and Spanish. Evening slots on Tuesdays and Thursdays.</p>
            <ul className="mt-3 divide-y rounded-lg border text-sm">
              {SERVICES.map((s) => (
                <li key={s.name} className="flex items-center justify-between gap-2 px-3 py-2">
                  <span className="truncate">{s.name}</span>
                  <span className="shrink-0 text-muted-foreground tabular-nums">
                    {s.time} · ${s.price}
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-3 text-xs font-medium text-muted-foreground">Today</div>
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              {SLOTS.map((t) => (
                <Button key={t} size="sm" variant={slot === t ? "default" : "outline"} aria-pressed={slot === t} onClick={() => setSlot(slot === t ? null : t)}>
                  {slot === t && <Check />} {t}
                </Button>
              ))}
            </div>
            {slot && <p className="mt-2 text-xs text-emerald-700 dark:text-emerald-400">Held for 10 minutes · {slot} with Dr. Hart</p>}
          </ExpandableCardContent>
        </ExpandableCard>

        <ExpandableCard open={open.plan} onOpenChange={(v) => setOpen((o) => ({ ...o, plan: v }))}>
          <ExpandableCardTrigger>
            <span className="block text-sm font-medium">Growth plan</span>
            <span className="mt-0.5 flex items-baseline gap-1">
              <span className="text-2xl font-semibold tracking-tight">$49</span>
              <span className="text-xs text-muted-foreground">/ month · for busy studios</span>
            </span>
          </ExpandableCardTrigger>
          <ExpandableCardContent>
            <ul className="space-y-1.5 text-sm">
              {["Up to 8 staff calendars", "SMS & WhatsApp reminders", "Deposits and no-show fees", "Waitlist auto-fill", "Google & Outlook two-way sync"].map((f) => (
                <li key={f} className="flex items-center gap-2">
                  <Check className="size-3.5 text-emerald-600 dark:text-emerald-400" /> {f}
                </li>
              ))}
            </ul>
            <Button className={cn("mt-4 w-full", trial && "bg-emerald-700 text-white hover:bg-emerald-700/90")} onClick={() => setTrial((t) => !t)}>
              {trial ? (
                <>
                  <Check /> Trial started · 14 days left
                </>
              ) : (
                "Start 14-day trial"
              )}
            </Button>
          </ExpandableCardContent>
        </ExpandableCard>
      </div>

      <div className="flex justify-center">
        <Button size="sm" variant="outline" onClick={() => setOpen({ staff: !allOpen, plan: !allOpen })}>
          {allOpen ? <ChevronsDownUp /> : <ChevronsUpDown />} {allOpen ? "Collapse all" : "Expand all"}
        </Button>
      </div>
    </div>
  )
}
