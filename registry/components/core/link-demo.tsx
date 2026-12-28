"use client"

import * as React from "react"
import { CalendarPlus, Download, LifeBuoy, Mail } from "lucide-react"
import { Link, type LinkUnderline } from "@/registry/components/core/link"

const STYLES: { u: LinkUnderline; label: string }[] = [
  { u: "none", label: "View invoice" },
  { u: "always", label: "View invoice" },
  { u: "hover", label: "View invoice" },
  { u: "slide", label: "View invoice" },
  { u: "grow-center", label: "View invoice" },
  { u: "highlight", label: "View invoice" },
  { u: "arrow", label: "View invoice" },
]
const TONES = ["inherit", "muted", "primary", "neutral", "success", "warning", "danger", "info"] as const

export default function LinkDemo() {
  const [last, setLast] = React.useState<string | null>(null)
  const track = (name: string) => (e: React.MouseEvent) => {
    e.preventDefault()
    setLast(name)
  }
  return (
    <div className="flex w-full max-w-4xl flex-col gap-8">
      <p className="text-center text-xs text-muted-foreground">Hover or tab through the links. {last ? <span className="text-foreground">Clicked: {last}</span> : null}</p>

      {/* Underline styles */}
      <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {STYLES.map(({ u, label }) => (
          <div key={u} className="flex flex-col gap-2 rounded-xl border bg-card p-4">
            <span className="font-mono text-[11px] text-muted-foreground">underline=&quot;{u}&quot;</span>
            <Link href="#" underline={u} onClick={track(u)}>
              {label}
            </Link>
          </div>
        ))}
        <div className="flex flex-col gap-2 rounded-xl border bg-card p-4">
          <span className="font-mono text-[11px] text-muted-foreground">external (auto)</span>
          <Link href="https://stripe.com/docs/payments" underline="slide" tone="info" onClick={track("Stripe docs")}>
            Stripe payment docs
          </Link>
        </div>
      </section>

      {/* Decorations + tones */}
      <section className="flex flex-col gap-4 rounded-xl border bg-card p-4">
        <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
          {(["solid", "dotted", "dashed", "wavy"] as const).map((d) => (
            <Link key={d} href="#" underline="always" decoration={d} onClick={track(d)}>
              decoration {d}
            </Link>
          ))}
        </div>
        <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
          {TONES.map((t) => (
            <Link key={t} href="#" tone={t} underline="grow-center" onClick={track(t)}>
              {t}
            </Link>
          ))}
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-2">
        {/* Inline prose */}
        <div className="flex flex-col gap-3 rounded-xl border bg-card p-5 text-sm leading-6 text-muted-foreground">
          <p className="font-medium text-foreground">Cancellation policy</p>
          <p>
            Clients can reschedule up to 24 hours before their visit. Late cancellations keep the deposit, as set in{" "}
            <Link href="#" tone="inherit" underline="always" className="text-foreground" onClick={track("Booking rules")}>
              booking rules
            </Link>
            . Need a custom window per service? Read the{" "}
            <Link href="https://example.com/policies" underline="highlight" tone="info" onClick={track("Policy guide")}>
              policy guide
            </Link>{" "}
            or{" "}
            <Link href="#" underline="slide" onClick={track("Contact support")}>
              contact support
            </Link>
            .
          </p>
        </div>

        {/* Card footer actions */}
        <div className="flex flex-col justify-between gap-4 rounded-xl border bg-card p-5">
          <div className="flex flex-col gap-1">
            <p className="text-sm font-medium">Today · 14 appointments</p>
            <p className="text-sm text-muted-foreground">3 unconfirmed, 1 waiting for deposit</p>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3 border-t pt-3 text-sm">
            <Link href="#" underline="arrow" weight="semibold" onClick={track("View all bookings")}>
              View all bookings
            </Link>
            <Link href="#" tone="muted" underline="none" iconLeft={<Download />} onClick={track("Export")}>
              Export CSV
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="flex flex-wrap items-center justify-between gap-4 rounded-xl border bg-card px-5 py-4 text-sm">
        <nav className="flex flex-wrap gap-x-5 gap-y-2" aria-label="Footer">
          {["Pricing", "Changelog", "Status", "Privacy"].map((l) => (
            <Link key={l} href="#" tone="muted" underline="grow-center" weight="normal" onClick={track(l)}>
              {l}
            </Link>
          ))}
        </nav>
        <div className="flex flex-wrap gap-x-5 gap-y-2">
          <Link href="#" tone="neutral" iconLeft={<CalendarPlus />} underline="slide" onClick={track("Book a demo")}>
            Book a demo
          </Link>
          <Link href="#" tone="neutral" iconLeft={<Mail />} underline="slide" onClick={track("hello@")}>
            hello@studio.app
          </Link>
          <Link href="#" tone="neutral" iconLeft={<LifeBuoy />} underline="slide" onClick={track("Help center")}>
            Help center
          </Link>
        </div>
      </footer>
    </div>
  )
}
