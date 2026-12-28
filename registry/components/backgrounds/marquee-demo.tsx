"use client"

import * as React from "react"
import { Star } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Marquee } from "@/registry/components/backgrounds/marquee"

// Made-up businesses with simple hand-drawn marks; no real brands.
const LOGOS: { name: string; mark: React.ReactNode }[] = [
  { name: "Lumen Spa", mark: <circle cx="12" cy="12" r="7" fill="none" stroke="currentColor" strokeWidth="2.5" /> },
  { name: "Northside Dental", mark: <path d="M12 3 21 20H3Z" fill="currentColor" /> },
  { name: "Pawsome", mark: <><circle cx="7" cy="8" r="2.5" fill="currentColor" /><circle cx="17" cy="8" r="2.5" fill="currentColor" /><ellipse cx="12" cy="15" rx="5" ry="4" fill="currentColor" /></> },
  { name: "Kinetic Physio", mark: <path d="M4 18 10 6l4 8 2-4 4 8" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" /> },
  { name: "Bloom Studio", mark: <path d="M12 21c-5-3-8-7-8-11a8 8 0 0 1 16 0c0 4-3 8-8 11Z" fill="currentColor" /> },
  { name: "Harbor Clinic", mark: <rect x="4" y="4" width="16" height="16" rx="4" fill="none" stroke="currentColor" strokeWidth="2.5" /> },
  { name: "Ferro Barbers", mark: <path d="M6 4h12v4H6zM6 10h12v4H6zM6 16h12v4H6z" fill="currentColor" /> },
  { name: "Atlas Tutors", mark: <path d="M12 3 21 8 12 13 3 8Z M6 11v5c3 2 9 2 12 0v-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" /> },
]

const REVIEWS = [
  { quote: "No-shows dropped from 14% to 3% in the first month. The SMS reminders paid for the plan on day one.", name: "Maya Patel", role: "Owner, Lumen Spa" },
  { quote: "Clients book at 11 p.m. now. I wake up to a full Saturday instead of twelve voicemails.", name: "Leo Park", role: "Ferro Barbers" },
  { quote: "Two locations, eight staff, one calendar. Moving over took an afternoon.", name: "Dr. Amelia Hart", role: "Northside Dental" },
  { quote: "Deposits on long colour appointments changed everything for our cash flow.", name: "Zoe Martin", role: "Bloom Studio" },
  { quote: "The waitlist fills cancellations before I even see them.", name: "Omar Haddad", role: "Kinetic Physio" },
  { quote: "Parents rebook the next lesson right from the reminder text. Retention is up 22%.", name: "Sara Kim", role: "Atlas Tutors" },
]

const JUST_BOOKED = [
  "Ana S. · Cut & style · 2m ago",
  "Jonah R. · Beard trim · 4m ago",
  "Priya S. · Balayage · 7m ago",
  "Tom B. · Skin fade · 11m ago",
  "Lucy G. · Gloss · 15m ago",
  "Ben I. · Haircut · 18m ago",
]

const SPEEDS = [
  { label: "Slow", value: 1.6 },
  { label: "Normal", value: 1 },
  { label: "Fast", value: 0.55 },
]

function Review({ quote, name, role }: (typeof REVIEWS)[number]) {
  return (
    <figure className="w-72 shrink-0 rounded-xl border bg-card p-4 shadow-xs">
      <div className="flex gap-0.5 text-amber-400" role="img" aria-label="5 out of 5 stars">
        {Array.from({ length: 5 }, (_, i) => (
          <Star key={i} className="size-3.5 fill-current" />
        ))}
      </div>
      <blockquote className="mt-2 text-sm leading-relaxed whitespace-normal">“{quote}”</blockquote>
      <figcaption className="mt-3 text-xs">
        <span className="font-medium">{name}</span> <span className="text-muted-foreground">· {role}</span>
      </figcaption>
    </figure>
  )
}

export default function MarqueeDemo() {
  const [speed, setSpeed] = React.useState(1)
  const [reverse, setReverse] = React.useState(false)
  const [pauseOnHover, setPauseOnHover] = React.useState(true)
  const k = SPEEDS[speed].value

  return (
    <div className="flex w-full max-w-4xl flex-col gap-6">
      <div className="flex flex-col gap-3">
        <p className="text-center text-sm text-muted-foreground">Trusted by 2,400+ studios, clinics and salons</p>
        <Marquee duration={30 * k} reverse={reverse} pauseOnHover={pauseOnHover} gap="2.5rem">
          {LOGOS.map((l) => (
            <div key={l.name} className="flex items-center gap-2 text-muted-foreground">
              <svg viewBox="0 0 24 24" className="size-6" aria-hidden="true">
                {l.mark}
              </svg>
              <span className="text-base font-semibold tracking-tight whitespace-nowrap">{l.name}</span>
            </div>
          ))}
        </Marquee>
      </div>

      <div className="grid gap-4 sm:grid-cols-[minmax(0,1fr)_220px]">
        <div className="flex min-w-0 flex-col gap-3">
          <Marquee duration={45 * k} reverse={reverse} pauseOnHover={pauseOnHover} fadeSize="8%" align="stretch">
            {REVIEWS.slice(0, 3).map((r) => (
              <Review key={r.name} {...r} />
            ))}
          </Marquee>
          <Marquee duration={50 * k} reverse={!reverse} pauseOnHover={pauseOnHover} fadeSize="8%" align="stretch">
            {REVIEWS.slice(3).map((r) => (
              <Review key={r.name} {...r} />
            ))}
          </Marquee>
        </div>

        <div className="hidden flex-col rounded-xl border bg-card p-3 shadow-xs sm:flex">
          <div className="flex items-center gap-2 px-1 text-xs font-medium">
            <span className="size-1.5 rounded-full bg-emerald-500" /> Just booked
          </div>
          <Marquee vertical duration={18 * k} reverse={reverse} pauseOnHover={pauseOnHover} gap="0.5rem" fadeSize="20%" className="mt-2 h-[240px]">
            {JUST_BOOKED.map((b) => (
              <div key={b} className="rounded-lg bg-muted/60 px-2.5 py-2 text-xs">
                {b}
              </div>
            ))}
          </Marquee>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-4">
        <div className="inline-flex rounded-lg border p-0.5" role="group" aria-label="Speed">
          {SPEEDS.map((s, i) => (
            <Button key={s.label} size="sm" variant={speed === i ? "secondary" : "ghost"} aria-pressed={speed === i} onClick={() => setSpeed(i)}>
              {s.label}
            </Button>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <Switch id="mq-reverse" checked={reverse} onCheckedChange={(v) => setReverse(v)} />
          <Label htmlFor="mq-reverse">Reverse</Label>
        </div>
        <div className="flex items-center gap-2">
          <Switch id="mq-pause" checked={pauseOnHover} onCheckedChange={(v) => setPauseOnHover(v)} />
          <Label htmlFor="mq-pause">Pause on hover</Label>
        </div>
      </div>
    </div>
  )
}
