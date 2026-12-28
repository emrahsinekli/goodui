"use client"

import * as React from "react"
import { RotateCcw, Shuffle, Star } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ListReorder } from "@/registry/components/lists/list-reorder"

type Service = { id: string; name: string; minutes: number; price: number; color: string; popular?: boolean }

const SERVICES: Service[] = [
  { id: "cut", name: "Women's haircut", minutes: 45, price: 65, color: "bg-sky-500", popular: true },
  { id: "balayage", name: "Balayage", minutes: 150, price: 180, color: "bg-amber-500" },
  { id: "blowout", name: "Blow-dry & style", minutes: 30, price: 40, color: "bg-violet-500" },
  { id: "gloss", name: "Gloss treatment", minutes: 40, price: 55, color: "bg-emerald-500" },
  { id: "mens", name: "Men's cut", minutes: 30, price: 38, color: "bg-rose-500" },
]

type Staff = { id: string; name: string; role: string; initials: string }

const STAFF: Staff[] = [
  { id: "maya", name: "Maya Chen", role: "Senior stylist", initials: "MC" },
  { id: "leo", name: "Leo Duarte", role: "Colorist", initials: "LD" },
  { id: "ines", name: "Inès Moreau", role: "Stylist", initials: "IM" },
  { id: "sam", name: "Sam Okafor", role: "Junior stylist", initials: "SO" },
]

function formatMinutes(m: number) {
  return m >= 60 ? `${Math.floor(m / 60)} h${m % 60 ? ` ${m % 60} min` : ""}` : `${m} min`
}

export default function ListReorderDemo() {
  const [services, setServices] = React.useState(SERVICES)
  const [staff, setStaff] = React.useState(STAFF)

  const shuffle = () => {
    setServices((s) => {
      const next = [...s]
      for (let i = next.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1))
        ;[next[i], next[j]] = [next[j], next[i]]
      }
      return next
    })
  }

  return (
    <div className="grid w-full max-w-4xl items-start gap-8 md:grid-cols-[1.25fr_1fr]">
      <section className="min-w-0 space-y-3">
        <div className="flex items-end justify-between gap-2">
          <div>
            <h2 className="text-sm font-semibold">Booking page services</h2>
            <p className="text-xs text-muted-foreground">Drag the grip, or focus it and press ↑ ↓</p>
          </div>
          <div className="flex gap-1.5">
            <Button variant="outline" size="icon-sm" aria-label="Shuffle services" onClick={shuffle}>
              <Shuffle />
            </Button>
            <Button variant="outline" size="icon-sm" aria-label="Reset order" onClick={() => setServices(SERVICES)}>
              <RotateCcw />
            </Button>
          </div>
        </div>
        <ListReorder
          label="Services order"
          items={services}
          onReorder={setServices}
          getKey={(s) => s.id}
          getLabel={(s) => s.name}
          renderItem={(s) => (
            <div className="flex items-center gap-3">
              <span className={`size-2.5 shrink-0 rounded-full ${s.color}`} aria-hidden="true" />
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5 truncate text-sm font-medium">
                  {s.name}
                  {s.popular && <Star className="size-3.5 shrink-0 fill-amber-400 text-amber-400" aria-label="Popular" />}
                </div>
                <div className="text-xs text-muted-foreground">{formatMinutes(s.minutes)}</div>
              </div>
              <span className="text-sm font-medium tabular-nums">${s.price}</span>
            </div>
          )}
        />
      </section>

      <div className="min-w-0 space-y-6">
        <section className="space-y-3">
          <div>
            <h2 className="text-sm font-semibold">What clients see</h2>
            <p className="text-xs text-muted-foreground">Updates as you reorder</p>
          </div>
          <ol className="divide-y rounded-xl border bg-muted/40 text-sm">
            {services.map((s, i) => (
              <li key={s.id} className="flex items-center gap-3 px-3 py-2">
                <span className="w-4 text-xs text-muted-foreground tabular-nums">{i + 1}</span>
                <span className="min-w-0 flex-1 truncate">{s.name}</span>
                <span className="text-xs text-muted-foreground">from ${s.price}</span>
              </li>
            ))}
          </ol>
        </section>

        <section className="space-y-3">
          <div>
            <h2 className="text-sm font-semibold">“Any available” priority</h2>
            <p className="text-xs text-muted-foreground">Whole row drags · focus a row and press ↑ ↓</p>
          </div>
          <ListReorder
            label="Staff priority"
            items={staff}
            onReorder={setStaff}
            getKey={(s) => s.id}
            getLabel={(s) => s.name}
            handle="none"
            itemClassName="py-1.5"
            renderItem={(s, { index }) => (
              <div className="flex items-center gap-3">
                <span aria-hidden="true" className="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary text-[10px] font-semibold text-primary-foreground">
                  {s.initials}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="truncate text-sm font-medium">{s.name}</div>
                  <div className="truncate text-xs text-muted-foreground">{s.role}</div>
                </div>
                <span className="rounded-md bg-muted px-1.5 py-0.5 text-xs text-foreground/75 tabular-nums">#{index + 1}</span>
              </div>
            )}
          />
        </section>
      </div>
    </div>
  )
}
