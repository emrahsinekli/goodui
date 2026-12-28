"use client"

import * as React from "react"
import { CalendarCheck, CalendarClock, Mail, MessageSquare, Phone, X } from "lucide-react"
import { RippleButton } from "@/registry/components/buttons/ripple-button"

export default function RippleButtonDemo() {
  const [last, setLast] = React.useState("Press and hold any button")

  return (
    <div className="flex w-full max-w-lg flex-col items-center gap-6">
      <div className="flex flex-wrap items-center justify-center gap-3">
        <RippleButton onClick={() => setLast("Booking confirmed for Tue 9:00")}>
          <CalendarCheck /> Confirm booking
        </RippleButton>
        <RippleButton variant="outline" onClick={() => setLast("Reschedule dialog would open")}>
          <CalendarClock /> Reschedule
        </RippleButton>
        <RippleButton variant="secondary" onClick={() => setLast("Message thread with Maya opened")}>
          <MessageSquare /> Message
        </RippleButton>
        <RippleButton variant="destructive" rippleColor="white" rippleOpacity={0.3} onClick={() => setLast("Booking cancelled · client notified")}>
          <X /> Cancel booking
        </RippleButton>
      </div>
      <div className="flex items-center gap-2 rounded-full border bg-card p-1 shadow-xs">
        <RippleButton variant="ghost" size="icon" centerRipple aria-label="Call Maya" onClick={() => setLast("Calling (917) 555-0142…")}>
          <Phone />
        </RippleButton>
        <RippleButton variant="ghost" size="icon" centerRipple aria-label="Email Maya" onClick={() => setLast("Draft to maya@brightclean.co")}>
          <Mail />
        </RippleButton>
        <RippleButton variant="ghost" size="icon" centerRipple aria-label="Text Maya" onClick={() => setLast("SMS composer opened")}>
          <MessageSquare />
        </RippleButton>
        <RippleButton
          size="sm"
          rippleColor="var(--chart-2)"
          rippleOpacity={0.45}
          rippleDuration={900}
          className="mr-1 rounded-full bg-foreground text-background hover:bg-foreground/90"
          onClick={() => setLast("Slow tinted ripple · 900 ms")}
        >
          Book again
        </RippleButton>
      </div>
      <p className="h-5 text-sm text-muted-foreground" aria-live="polite">
        {last}
      </p>
    </div>
  )
}
