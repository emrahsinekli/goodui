"use client"

import * as React from "react"
import { RotateCcw } from "lucide-react"
import { Button } from "@/components/ui/button"
import { TextReveal, type TextRevealProps } from "@/registry/components/text/text-reveal"

const EFFECTS: { value: NonNullable<TextRevealProps["effect"]>; label: string }[] = [
  { value: "mask", label: "Line mask" },
  { value: "sweep", label: "Color sweep" },
  { value: "blur", label: "Blur" },
]

export default function TextRevealDemo() {
  const [effect, setEffect] = React.useState<NonNullable<TextRevealProps["effect"]>>("mask")
  const [run, setRun] = React.useState(0)

  // Replays on its own so the page is never a still; reduced motion keeps it put.
  React.useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const id = window.setInterval(() => setRun((r) => r + 1), 7000)
    return () => window.clearInterval(id)
  }, [effect])

  return (
    <div className="flex w-full max-w-3xl flex-col items-center gap-8 text-center">
      <div key={`${effect}-${run}`} className="flex min-h-72 flex-col items-center justify-center gap-5">
        <TextReveal
          as="h2"
          effect={effect}
          trigger="mount"
          text="Turn missed calls into booked appointments."
          className="text-4xl font-semibold tracking-tight text-balance sm:text-6xl"
        />
        <TextReveal
          effect={effect}
          trigger="mount"
          delay={effect === "sweep" ? 0.6 : 0.3}
          stagger={effect === "sweep" ? 0.03 : undefined}
          text="Your receptionist answers every call, checks real availability and books the slot while you are with a client."
          className="max-w-xl text-base text-balance text-muted-foreground"
        />
      </div>

      <div className="flex flex-wrap items-center justify-center gap-2">
        <div className="inline-flex rounded-lg border p-0.5" role="group" aria-label="Effect">
          {EFFECTS.map((m) => (
            <Button key={m.value} size="sm" variant={effect === m.value ? "secondary" : "ghost"} aria-pressed={effect === m.value} onClick={() => setEffect(m.value)}>
              {m.label}
            </Button>
          ))}
        </div>
        <Button size="sm" variant="outline" onClick={() => setRun((r) => r + 1)}>
          <RotateCcw /> Replay
        </Button>
      </div>
    </div>
  )
}
