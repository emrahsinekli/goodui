"use client"

import * as React from "react"
import { BellRing, CalendarClock, Check, Phone, RotateCcw, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ExpandableRowList } from "@/registry/components/lists/expandable-row-list"

type Status = "Booked" | "Checked in" | "Reminder sent"

type Appointment = {
  id: string
  start: number // minutes from midnight
  minutes: number
  client: string
  service: string
  staff: string
  phone: string
  visits: number
  deposit: number
  price: number
  note: string
  status: Status
}

const INITIAL: Appointment[] = [
  { id: "a1", start: 570, minutes: 45, client: "Priya Natarajan", service: "Women's haircut", staff: "Maya", phone: "+1 415 555 0132", visits: 6, deposit: 13, price: 65, note: "Prefers no blow-dry. Allergic to lavender products.", status: "Checked in" },
  { id: "a2", start: 630, minutes: 150, client: "Ava Thompson", service: "Balayage", staff: "Leo", phone: "+1 415 555 0178", visits: 2, deposit: 36, price: 180, note: "Bring reference photos from last visit. Patch test done Oct 12.", status: "Booked" },
  { id: "a3", start: 735, minutes: 30, client: "Noah Kim", service: "Men's cut", staff: "Sam", phone: "+1 628 555 0110", visits: 11, deposit: 0, price: 38, note: "Usual: #2 on the sides, scissors on top.", status: "Reminder sent" },
  { id: "a4", start: 840, minutes: 60, client: "Lucía Romero", service: "Spa pedicure", staff: "Inès", phone: "+1 510 555 0164", visits: 1, deposit: 10, price: 50, note: "First visit, found us on Instagram.", status: "Booked" },
]

const STATUS: Record<Status, string> = {
  Booked: "bg-sky-500/10 text-sky-700 dark:text-sky-400",
  "Checked in": "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400",
  "Reminder sent": "bg-amber-500/10 text-amber-700 dark:text-amber-400",
}

function time(m: number) {
  const h = Math.floor(m / 60)
  return `${((h + 11) % 12) + 1}:${String(m % 60).padStart(2, "0")} ${h < 12 ? "AM" : "PM"}`
}

export default function ExpandableRowListDemo() {
  const [list, setList] = React.useState(INITIAL)
  const [multiple, setMultiple] = React.useState(false)
  const [open, setOpen] = React.useState<string[]>(["a2"])

  const update = (id: string, patch: Partial<Appointment>) => setList((l) => l.map((a) => (a.id === id ? { ...a, ...patch } : a)))
  const cancel = (id: string) => {
    setList((l) => l.filter((a) => a.id !== id))
    setOpen((o) => o.filter((x) => x !== id))
  }

  return (
    <div className="w-full max-w-2xl space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="text-sm font-semibold">Today · Downtown studio</h2>
          <p className="text-xs text-muted-foreground tabular-nums">
            {list.length} appointments · ${list.reduce((s, a) => s + a.price, 0)} expected
          </p>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="flex rounded-lg border p-0.5" role="group" aria-label="Expand mode">
            {[false, true].map((m) => (
              <button
                key={String(m)}
                type="button"
                aria-pressed={multiple === m}
                onClick={() => {
                  setMultiple(m)
                  if (!m) setOpen((o) => o.slice(-1))
                }}
                className="rounded-md px-2 py-1 text-xs font-medium text-muted-foreground transition-colors outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 aria-pressed:bg-muted aria-pressed:text-foreground"
              >
                {m ? "Multiple" : "Single"}
              </button>
            ))}
          </div>
          <Button
            variant="outline"
            size="icon-sm"
            aria-label="Restore appointments"
            disabled={list.length === INITIAL.length && list.every((a, i) => a === INITIAL[i])}
            onClick={() => {
              setList(INITIAL)
              setOpen(["a2"])
            }}
          >
            <RotateCcw />
          </Button>
        </div>
      </div>

      <ExpandableRowList
        items={list}
        getKey={(a) => a.id}
        type={multiple ? "multiple" : "single"}
        value={open}
        onValueChange={setOpen}
        renderRow={(a) => (
          <div className="flex items-center gap-3">
            <div className="w-16 shrink-0 text-xs leading-tight tabular-nums">
              <div className="font-medium">{time(a.start)}</div>
              <div className="text-muted-foreground">{a.minutes} min</div>
            </div>
            <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-muted text-[11px] font-semibold text-foreground/75">
              {a.client
                .split(" ")
                .map((p) => p[0])
                .join("")}
            </span>
            <div className="min-w-0 flex-1">
              <div className="truncate text-sm font-medium">{a.client}</div>
              <div className="truncate text-xs text-muted-foreground">
                {a.service} · with {a.staff}
              </div>
            </div>
            <span
              className={`hidden shrink-0 rounded-full px-2 py-0.5 text-xs font-medium sm:inline ${STATUS[a.status]}`}
            >
              {a.status}
            </span>
          </div>
        )}
        renderDetails={(a, { collapse }) => (
          <div className="space-y-3 text-sm">
            <span className={`inline-flex rounded-full px-2 py-0.5 text-xs font-medium sm:hidden ${STATUS[a.status]}`}>{a.status}</span>
            <p className="rounded-lg bg-muted/60 px-3 py-2 text-foreground/75">{a.note}</p>
            <dl className="grid grid-cols-2 gap-x-4 gap-y-1.5 text-xs sm:grid-cols-4">
              <div>
                <dt className="text-muted-foreground">Phone</dt>
                <dd className="flex items-center gap-1 font-medium">
                  <Phone className="size-3" /> {a.phone}
                </dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Visits</dt>
                <dd className="font-medium">{a.visits === 1 ? "First visit" : `${a.visits} visits`}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Deposit</dt>
                <dd className="font-medium">{a.deposit ? `$${a.deposit} paid` : "None"}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Due at checkout</dt>
                <dd className="font-medium tabular-nums">${a.price - a.deposit}</dd>
              </div>
            </dl>
            <div className="flex flex-wrap gap-1.5">
              <Button size="sm" disabled={a.status === "Checked in"} onClick={() => update(a.id, { status: "Checked in" })}>
                <Check /> {a.status === "Checked in" ? "Checked in" : "Check in"}
              </Button>
              <Button variant="outline" size="sm" onClick={() => update(a.id, { start: a.start + 30 })}>
                <CalendarClock /> +30 min
              </Button>
              <Button
                variant="outline"
                size="sm"
                disabled={a.status !== "Booked"}
                onClick={() => update(a.id, { status: "Reminder sent" })}
              >
                <BellRing /> Remind
              </Button>
              <Button variant="destructive" size="sm" className="text-red-700 dark:text-destructive" onClick={() => cancel(a.id)}>
                <X /> Cancel
              </Button>
              <Button variant="ghost" size="sm" className="ml-auto" onClick={collapse}>
                Close
              </Button>
            </div>
          </div>
        )}
      />
      {list.length === 0 && (
        <p className="rounded-xl border border-dashed py-8 text-center text-sm text-muted-foreground">
          No appointments left today.{" "}
          <button type="button" className="font-medium text-foreground underline underline-offset-4" onClick={() => setList(INITIAL)}>
            Restore
          </button>
        </p>
      )}
    </div>
  )
}
