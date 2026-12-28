"use client"

import * as React from "react"
import { ArrowRight, CalendarPlus, MessageCircle, Phone } from "lucide-react"
import { MagneticButton } from "@/registry/components/buttons/magnetic-button"

const LEVELS = { Subtle: 0.2, Medium: 0.35, Strong: 0.6 } as const
type Level = keyof typeof LEVELS

export default function MagneticButtonDemo() {
  const [level, setLevel] = React.useState<Level>("Medium")
  const [last, setLast] = React.useState("Move your cursor near a button")
  const strength = LEVELS[level]

  return (
    <div className="flex w-full max-w-lg flex-col items-center gap-8">
      <div className="flex flex-wrap items-center justify-center gap-5">
        <MagneticButton size="lg" strength={strength} onClick={() => setLast("Demo booked — check your inbox")}>
          Book a demo <ArrowRight />
        </MagneticButton>
        <MagneticButton size="lg" variant="outline" strength={strength} onClick={() => setLast("Pricing page would open")}>
          See pricing
        </MagneticButton>
      </div>
      <div className="flex items-center gap-4">
        <MagneticButton size="icon" variant="secondary" strength={strength * 1.4} labelStrength={0.3} radius={50} aria-label="New booking" onClick={() => setLast("New booking form")}>
          <CalendarPlus />
        </MagneticButton>
        <MagneticButton size="icon" variant="secondary" strength={strength * 1.4} labelStrength={0.3} radius={50} aria-label="Chat with support" onClick={() => setLast("Support chat opened")}>
          <MessageCircle />
        </MagneticButton>
        <MagneticButton size="icon" variant="secondary" strength={strength * 1.4} labelStrength={0.3} radius={50} aria-label="Call sales" onClick={() => setLast("Calling sales…")}>
          <Phone />
        </MagneticButton>
      </div>
      <div className="flex flex-col items-center gap-2">
        <div role="radiogroup" aria-label="Pull strength" className="inline-flex rounded-lg border bg-muted/50 p-0.5 text-xs">
          {(Object.keys(LEVELS) as Level[]).map((l) => (
            <button
              key={l}
              type="button"
              role="radio"
              aria-checked={level === l}
              onClick={() => setLevel(l)}
              className={
                level === l
                  ? "rounded-md bg-background px-3 py-1 font-medium shadow-xs outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
                  : "rounded-md px-3 py-1 text-muted-foreground outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
              }
            >
              {l}
            </button>
          ))}
        </div>
        <p className="text-xs text-muted-foreground" aria-live="polite">
          {last}
        </p>
      </div>
    </div>
  )
}
