"use client"

import * as React from "react"
import { CalendarClock, RotateCcw } from "lucide-react"
import { Alert, type AlertAnimation, type AlertTone, type AlertVariant } from "@/registry/components/core/alert"
import { Button } from "@/registry/components/core/button"

const VARIANTS: { v: AlertVariant; tone: AlertTone; title: string; text: string }[] = [
  { v: "soft", tone: "info", title: "New booking rules", text: "Clients can now reschedule up to 12 hours before." },
  { v: "solid", tone: "success", title: "Payout sent", text: "$2,480 is on its way to your bank." },
  { v: "outline", tone: "warning", title: "Card expires soon", text: "Update it before Nov 30." },
  { v: "left-accent", tone: "danger", title: "Sync failed", text: "Google Calendar rejected the token." },
  { v: "glass", tone: "primary", title: "Tip", text: "Press N to add a booking from anywhere." },
  { v: "neo", tone: "warning", title: "2 no-shows today", text: "Turn on deposits to cut them by half." },
]
const TONES: AlertTone[] = ["primary", "neutral", "success", "warning", "danger", "info"]
const ANIMS: AlertAnimation[] = ["slide-down", "fade", "shake", "pop"]

export default function AlertDemo() {
  const [banner, setBanner] = React.useState(true)
  const [anim, setAnim] = React.useState<AlertAnimation>("slide-down")
  const [run, setRun] = React.useState(0)
  const [saved, setSaved] = React.useState(0)
  const [dismissed, setDismissed] = React.useState(0)

  return (
    <div className="flex w-full max-w-4xl flex-col gap-8">
      {/* Banner */}
      <div className="overflow-hidden rounded-xl border bg-card">
        <Alert
          variant="banner"
          tone="info"
          icon={<CalendarClock />}
          title="Your trial ends in 3 days."
          dismissible
          open={banner}
          onOpenChange={setBanner}
          actions={
            <Button size="xs" variant="glass" shape="pill">
              Upgrade
            </Button>
          }
        >
          Keep online booking and SMS reminders.
        </Alert>
        <div className="flex items-center justify-between gap-3 px-4 py-3 text-sm text-muted-foreground">
          <span>Dashboard</span>
          {!banner && (
            <Button size="xs" variant="ghost" tone="neutral" iconLeft={<RotateCcw />} onClick={() => setBanner(true)}>
              Show banner
            </Button>
          )}
        </div>
      </div>

      {/* Variant gallery */}
      <div className="grid gap-3 rounded-2xl bg-[radial-gradient(at_70%_60%,color-mix(in_oklab,#f472b6_35%,transparent)_0,transparent_30%),radial-gradient(at_30%_70%,color-mix(in_oklab,#60a5fa_35%,transparent)_0,transparent_30%)] sm:grid-cols-2 md:grid-cols-3">
        {VARIANTS.map((a) => (
          <Alert key={a.v} variant={a.v} tone={a.tone} title={a.title}>
            <span className="font-mono text-[11px]">{a.v} · </span>
            {a.text}
          </Alert>
        ))}
      </div>

      {/* Tones */}
      <div className="grid gap-2 sm:grid-cols-2 md:grid-cols-3">
        {TONES.map((t) => (
          <Alert key={t} tone={t} size="sm" title={`${t[0].toUpperCase()}${t.slice(1)} tone, icon picked for you`} />
        ))}
      </div>

      {/* Animations + dismiss + auto-dismiss */}
      <div className="grid gap-4 md:grid-cols-2">
        <div className="flex flex-col gap-3 rounded-xl border bg-card p-4">
          <div className="flex flex-wrap items-center gap-1.5">
            {ANIMS.map((a) => (
              <Button
                key={a}
                size="xs"
                variant={anim === a ? "solid" : "outline"}
                tone="neutral"
                onClick={() => {
                  setAnim(a)
                  setRun((r) => r + 1)
                }}
              >
                {a}
              </Button>
            ))}
          </div>
          <Alert
            key={run}
            animation={anim}
            tone={anim === "shake" ? "danger" : "info"}
            variant={anim === "shake" ? "left-accent" : "soft"}
            title={anim === "shake" ? "Card declined" : "Booking moved"}
            shadow="sm"
          >
            {anim === "shake" ? "The bank declined the $40 deposit. Ask the client for another card." : "Maya's balayage is now Thu 09:30 with Ana."}
          </Alert>
        </div>

        <div className="flex flex-col gap-3 rounded-xl border bg-card p-4">
          <div className="flex flex-wrap items-center gap-2">
            <Button size="xs" tone="success" animation="press" onClick={() => setSaved((s) => s + 1)}>
              Save booking
            </Button>
            <Button size="xs" variant="outline" tone="neutral" onClick={() => setDismissed((d) => d + 1)}>
              Reset dismissed
            </Button>
          </div>
          {saved > 0 && (
            <Alert
              key={`s${saved}`}
              tone="success"
              variant="solid"
              size="sm"
              animation="slide-down"
              autoDismiss={4000}
              dismissible
              shadow="md"
              title="Booking saved"
              actions={
                <Button size="xs" variant="glass">
                  Undo
                </Button>
              }
            >
              Closes in 4s. Hover to pause the countdown.
            </Alert>
          )}
          <Alert key={`d${dismissed}`} tone="warning" variant="outline" dismissible title="Two stylists overlap at 14:00">
            Leo and Ana both have Chair 2. Dismiss to see the collapse.
          </Alert>
        </div>
      </div>
    </div>
  )
}
