"use client"

import * as React from "react"
import { Copy, RotateCcw } from "lucide-react"
import { Text, type TextAnimation, type TextVariant } from "@/registry/components/core/text"

const GALLERY: { v: TextVariant; text: React.ReactNode }[] = [
  { v: "overline", text: "Upcoming this week" },
  { v: "eyebrow", text: "Now booking for December" },
  { v: "lead", text: "Online booking, reminders and deposits for salons, clinics and coaches." },
  { v: "paragraph", text: <>Clients get a reminder <mark>24 hours before</mark> their visit, with one tap to confirm or reschedule.</> },
  { v: "small", text: "Deposits are refunded automatically when you cancel more than 48 hours ahead." },
  { v: "caption", text: "Last synced with Google Calendar 2 minutes ago" },
  { v: "code", text: "pk_live_51Hx…9QeA" },
  { v: "quote", text: "We stopped chasing no-shows. The calendar fills itself now." },
]
const TONES = ["default", "muted", "primary", "success", "warning", "danger", "info"] as const
const ANIMS: TextAnimation[] = ["fade-in", "fade-up", "blur-in", "reveal"]

const NOTE =
  "Prefers the window seat and a quiet room. Allergic to lavender oil, so use the unscented lotion. Usually books the 60-minute deep tissue with Maya on Thursday evenings and pays the deposit upfront. Asked about a 5-visit package last time; follow up with the winter offer."

export default function TextDemo() {
  const [run, setRun] = React.useState(0)
  const [open, setOpen] = React.useState(false)
  const [copied, setCopied] = React.useState(false)
  return (
    <div className="flex w-full max-w-4xl flex-col gap-8">
      {/* Variant gallery */}
      <section className="grid gap-3 sm:grid-cols-2">
        {GALLERY.map(({ v, text }) => (
          <div key={v} className="flex min-w-0 flex-col gap-2 rounded-xl border bg-card p-4">
            <span className="font-mono text-[11px] text-muted-foreground">variant=&quot;{v}&quot;</span>
            <div className="min-w-0">
              <Text variant={v} attribution={v === "quote" ? "Dana Reyes, owner of Fade & Co." : undefined} tone={v === "eyebrow" ? "success" : "auto"}>
                {text}
              </Text>
            </div>
          </div>
        ))}
      </section>

      {/* Tones */}
      <section className="flex flex-col gap-3 rounded-xl border bg-card p-4">
        <div className="flex flex-wrap gap-x-5 gap-y-2">
          {TONES.map((t) => (
            <Text key={t} variant="overline" tone={t}>
              {t}
            </Text>
          ))}
        </div>
        <div className="flex flex-wrap gap-2">
          {TONES.map((t) => (
            <Text key={t} variant="code" tone={t}>
              status:{t}
            </Text>
          ))}
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-2">
        {/* Booking confirmation */}
        <div className="flex min-w-0 flex-col gap-3 rounded-xl border bg-card p-5">
          <Text variant="eyebrow" tone="success">
            Booking confirmed
          </Text>
          <Text variant="paragraph" size="xl" weight="semibold" className="tracking-tight">
            Balayage with Maya, Thu 14 Nov at 18:30
          </Text>
          <Text variant="small" tone="muted" measure="normal">
            A <mark>$40 deposit</mark> was charged to the card ending 4242. The rest is paid at the salon. Reschedule free of charge until{" "}
            <strong className="text-foreground">Tue 12 Nov</strong>.
          </Text>
          <Text variant="caption">Confirmation #BK-20931 · sent to dana@fadeandco.com</Text>
        </div>

        {/* Client note with clamp */}
        <div className="flex min-w-0 flex-col gap-2 rounded-xl border bg-card p-5">
          <Text variant="overline" tone="info">
            Client notes · Priya Shah
          </Text>
          <Text variant="small" lineClamp={open ? "none" : 2}>
            {NOTE}
          </Text>
          <button type="button" onClick={() => setOpen((o) => !o)} className="w-fit text-xs font-medium text-foreground underline-offset-4 hover:underline">
            {open ? "Show less" : "Show more"}
          </button>
          <div className="mt-2 flex items-center gap-2 rounded-lg border bg-background p-2">
            <div className="flex min-w-0 flex-1 flex-col">
              <Text variant="caption">Webhook signing secret</Text>
              <Text variant="small" font="mono" truncate>
                whsec_3f9c2a7b1e8d4c6a9f0b2e5d7c1a8b4f6e2d9c3a
              </Text>
            </div>
            <button
              type="button"
              aria-label="Copy secret"
              onClick={() => {
                setCopied(true)
                setTimeout(() => setCopied(false), 1200)
              }}
              className="inline-flex h-8 shrink-0 items-center gap-1 rounded-md border px-2 text-xs hover:bg-muted"
            >
              <Copy className="size-3.5" /> {copied ? "Copied" : "Copy"}
            </button>
          </div>
        </div>
      </section>

      {/* Animations */}
      <section className="flex flex-col gap-3 rounded-xl border bg-card p-5">
        <div className="flex items-center justify-between gap-3">
          <Text variant="overline">Entrance animations</Text>
          <button type="button" onClick={() => setRun((r) => r + 1)} className="inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-medium hover:bg-muted">
            <RotateCcw className="size-3.5" /> Replay
          </button>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {ANIMS.map((a) => (
            <div key={a + run} className="flex flex-col gap-1">
              <span className="font-mono text-[11px] text-muted-foreground">animation=&quot;{a}&quot;</span>
              <Text variant="lead" size="base" animation={a}>
                Your clients book while you sleep, and wake up to a full day.
              </Text>
            </div>
          ))}
        </div>
      </section>

      {/* Serif quote composition */}
      <figure className="rounded-xl border bg-card p-6">
        <Text variant="quote" size="xl" tone="info" attribution="Marco Bellini, Bellini Physio · 3 clinics" animation="fade-up">
          Our front desk used to spend <mark>two hours a day</mark> on the phone. Now clients book, pay and reschedule on their own.
        </Text>
      </figure>
    </div>
  )
}
