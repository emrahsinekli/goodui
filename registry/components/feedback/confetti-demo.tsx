"use client"

import * as React from "react"
import { useReducedMotion } from "motion/react"
import { CreditCard, PartyPopper, Trophy } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Confetti, fireConfetti, type ConfettiHandle } from "@/registry/components/feedback/confetti"

export default function ConfettiDemo() {
  // Read after mount: the server can't know the setting, so the first client render must match it.
  const prefersReduced = useReducedMotion()
  const [mounted, setMounted] = React.useState(false)
  React.useEffect(() => setMounted(true), [])
  const reduce = mounted && !!prefersReduced
  const confetti = React.useRef<ConfettiHandle>(null)
  const card = React.useRef<HTMLDivElement>(null)
  const [paid, setPaid] = React.useState(false)
  const [done, setDone] = React.useState(false)

  const pay = () => {
    setPaid(true)
    const rect = card.current?.getBoundingClientRect()
    if (!rect) return
    // Two cannons from the bottom corners of the card, aimed inward.
    confetti.current?.fire({ origin: { x: rect.left + 8, y: rect.bottom - 8 }, angle: 60, spread: 50, startVelocity: 30, particleCount: 60 })
    confetti.current?.fire({ origin: { x: rect.right - 8, y: rect.bottom - 8 }, angle: 120, spread: 50, startVelocity: 30, particleCount: 60 })
  }

  const milestone = (e: React.MouseEvent<HTMLButtonElement>) => {
    fireConfetti({ element: e.currentTarget, particleCount: 120, spread: 80, once: "100th-booking" })
    setDone(true)
  }

  const gentle = (e: React.MouseEvent<HTMLButtonElement>) => {
    fireConfetti({
      element: e.currentTarget,
      particleCount: 45,
      spread: 120,
      startVelocity: 22,
      gravity: 0.6,
      shapes: ["circle"],
      colors: ["#a78bfa", "#c4b5fd", "#f0abfc", "#fbcfe8"],
      scalar: 0.8,
    })
  }

  return (
    <div className="flex w-full max-w-2xl flex-col items-center gap-6">
      <div className="grid w-full gap-4 sm:grid-cols-2">
        <div ref={card} className="relative overflow-hidden rounded-2xl bg-card p-5 shadow-[var(--pc-e2)]">
          <Confetti ref={confetti} />
          <div className="text-xs text-muted-foreground">Checkout · contained canvas</div>
          <div className="mt-1 text-lg font-semibold">{paid ? "Deposit paid" : "Balayage + gloss"}</div>
          <div className="text-sm text-muted-foreground">Thu, Nov 6 · 2:30 PM with Priya</div>
          <div className="mt-4 flex items-center justify-between border-t pt-4">
            <div>
              <div className="text-xs text-muted-foreground">Deposit</div>
              <div className="font-semibold tabular-nums">$40.00</div>
            </div>
            <Button size="sm" onClick={pay}>
              <CreditCard /> {paid ? "Pay again" : "Pay $40"}
            </Button>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-4 rounded-2xl bg-card p-5 shadow-[var(--pc-e1)]">
          <div>
            <div className="text-xs text-muted-foreground">Full-page bursts</div>
            <div className="mt-1 text-lg font-semibold">100th booking this month</div>
            <div className="text-sm text-muted-foreground">Keep it rare: the once option fires a milestone a single time.</div>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button size="sm" onClick={milestone}>
              <Trophy /> {done ? "Celebrated" : "Celebrate"}
            </Button>
            <Button size="sm" variant="outline" onClick={gentle}>
              <PartyPopper /> Gentle
            </Button>
          </div>
        </div>
      </div>
      <p className="text-center text-xs text-muted-foreground">
        {reduce ? "Reduced motion is on, so confetti is switched off." : "Respects reduced motion: with it on, fire() does nothing."}
      </p>
    </div>
  )
}
