"use client"

import * as React from "react"
import { RotateCcw } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Highlighter, type HighlighterColor } from "@/registry/components/text/highlighter"

const COLORS: { value: HighlighterColor; swatch: string }[] = [
  { value: "amber", swatch: "bg-amber-300 dark:bg-amber-400" },
  { value: "emerald", swatch: "bg-emerald-300 dark:bg-emerald-400" },
  { value: "sky", swatch: "bg-sky-300 dark:bg-sky-400" },
  { value: "rose", swatch: "bg-rose-300 dark:bg-rose-400" },
  { value: "violet", swatch: "bg-violet-300 dark:bg-violet-400" },
]

export default function HighlighterDemo() {
  const [run, setRun] = React.useState(0)
  const [color, setColor] = React.useState<HighlighterColor>("amber")
  const [show, setShow] = React.useState(true)

  return (
    <div className="flex w-full max-w-2xl flex-col items-center gap-8">
      <p key={run} className="text-xl leading-relaxed text-pretty sm:text-2xl sm:leading-relaxed">
        Clients{" "}
        <Highlighter color={color} show={show}>
          book themselves 24/7
        </Highlighter>
        , get{" "}
        <span className="whitespace-nowrap">
          <Highlighter action="underline" color="sky" show={show} delay={0.5}>
            SMS reminders
          </Highlighter>
          ,
        </span>{" "}
        and no-shows drop by{" "}
        <span className="whitespace-nowrap">
          <Highlighter action="circle" color="rose" show={show} delay={1} duration={0.7} padding={5}>
            38%
          </Highlighter>
          .
        </span>{" "}
        Your calendar stays{" "}
        <Highlighter action="box" color="emerald" show={show} delay={1.5} padding={4}>
          in sync
        </Highlighter>{" "}
        and{" "}
        <Highlighter action="strike" color="violet" show={show} delay={2} duration={0.5}>
          phone tag
        </Highlighter>{" "}
        is over.
      </p>

      <div className="flex flex-wrap items-center justify-center gap-4">
        <div className="flex items-center gap-1.5" role="radiogroup" aria-label="Marker color">
          {COLORS.map((c) => (
            <button
              key={c.value}
              type="button"
              role="radio"
              aria-checked={color === c.value}
              aria-label={c.value}
              onClick={() => setColor(c.value)}
              className="flex size-7 items-center justify-center rounded-full border outline-none focus-visible:ring-3 focus-visible:ring-ring/50 aria-checked:border-foreground"
            >
              <span className={`size-4 rounded-full ${c.swatch}`} />
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <Switch id="hl-show" checked={show} onCheckedChange={(v) => setShow(v)} />
          <Label htmlFor="hl-show">Show marks</Label>
        </div>
        <Button size="sm" variant="outline" onClick={() => {
          setShow(true)
          setRun((r) => r + 1)
        }}>
          <RotateCcw /> Replay
        </Button>
      </div>
    </div>
  )
}
