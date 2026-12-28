"use client"

import * as React from "react"
import { RotateCcw } from "lucide-react"
import { Button } from "@/components/ui/button"
import { DiffView, type HunkDecision } from "@/registry/components/ai/diff-view"

const BEFORE = `import { Booking, Client } from "./types"

const DEPOSIT_RATE = 0.2

export function depositFor(booking: Booking, client: Client) {
  if (client.visits > 0) return 0
  return Math.round(booking.total * DEPOSIT_RATE)
}

export function refundable(booking: Booking, now: Date) {
  const hours = (booking.startsAt.getTime() - now.getTime()) / 36e5
  return hours >= 24
}

export function reminderTimes(booking: Booking) {
  return [booking.startsAt.getTime() - 24 * 36e5]
}
`

const AFTER = `import { Booking, Client } from "./types"

const DEPOSIT_RATE = 0.2
const DEPOSIT_SOURCES = new Set(["instagram", "walk-in"])

export function depositFor(booking: Booking, client: Client) {
  if (client.visits > 0 && !DEPOSIT_SOURCES.has(booking.source)) return 0
  return Math.round(booking.total * DEPOSIT_RATE)
}

export function refundable(booking: Booking, now: Date) {
  const hours = (booking.startsAt.getTime() - now.getTime()) / 36e5
  return hours >= 24
}

export function reminderTimes(booking: Booking) {
  const start = booking.startsAt.getTime()
  return [start - 24 * 36e5, start - 2 * 36e5]
}
`

export default function DiffViewDemo() {
  const [decisions, setDecisions] = React.useState<Record<number, HunkDecision | undefined>>({})
  const decided = Object.values(decisions).filter(Boolean).length

  return (
    <div className="flex w-full max-w-2xl flex-col gap-3">
      <div className="flex items-center gap-2">
        <p className="text-sm text-muted-foreground">Aiko proposes deposits for Instagram bookings and a second reminder.</p>
        <Button variant="outline" size="sm" className="ms-auto shrink-0" onClick={() => setDecisions({})} disabled={!decided}>
          <RotateCcw /> Reset
        </Button>
      </div>
      <DiffView before={BEFORE} after={AFTER} language="ts" fileName="lib/pricing.ts" decisions={decisions} onDecision={(i, d) => setDecisions((s) => ({ ...s, [i]: d ?? undefined }))} maxHeight={520} />
    </div>
  )
}
