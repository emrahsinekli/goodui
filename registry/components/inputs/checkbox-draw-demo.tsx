"use client"

import * as React from "react"
import { motion, useReducedMotion } from "motion/react"
import { RotateCcw } from "lucide-react"
import { Button } from "@/components/ui/button"
import { CheckboxDraw } from "@/registry/components/inputs/checkbox-draw"
import { spring } from "@/lib/goodui-motion"

const TASKS = [
  { id: "oven", label: "Degrease oven interior", note: "Use the non-caustic spray" },
  { id: "cabinets", label: "Wipe inside all cabinets" },
  { id: "baseboards", label: "Baseboards & door frames" },
  { id: "windows", label: "Windows, tracks and sills" },
  { id: "bath", label: "Descale shower glass", note: "Client asked twice" },
  { id: "photos", label: "Upload after photos" },
]

export default function CheckboxDrawDemo() {
  const reduce = useReducedMotion() ?? false
  const [done, setDone] = React.useState<Record<string, boolean>>({ cabinets: true, baseboards: true })
  const count = TASKS.filter((t) => done[t.id]).length
  const all = count === TASKS.length ? true : count === 0 ? false : "indeterminate"

  return (
    <div className="w-full max-w-sm rounded-xl border bg-card shadow-sm">
      <div className="flex items-start justify-between gap-3 border-b p-4">
        <div>
          <h3 className="font-semibold">Move-out clean · 14 Elm St</h3>
          <p className="text-sm text-muted-foreground">
            {count} of {TASKS.length} done{count === TASKS.length ? " — ready for walkthrough" : ""}
          </p>
        </div>
        <Button variant="ghost" size="icon-sm" aria-label="Reset checklist" onClick={() => setDone({})}>
          <RotateCcw />
        </Button>
      </div>
      <div className="h-1 bg-muted">
        <motion.div
          className="h-full origin-left bg-emerald-500"
          initial={false}
          animate={{ scaleX: count / TASKS.length }}
          transition={reduce ? { duration: 0 } : spring.morph}
        />
      </div>
      <div className="grid gap-3.5 p-4">
        <CheckboxDraw
          checked={all}
          onCheckedChange={(v) => setDone(v ? Object.fromEntries(TASKS.map((t) => [t.id, true])) : {})}
          label="Select all"
          className="data-[state=unchecked]:border-foreground/30"
        />
        <div className="grid gap-3.5 border-l pl-4">
          {TASKS.map((t) => (
            <CheckboxDraw
              key={t.id}
              checked={!!done[t.id]}
              onCheckedChange={(v) => setDone((d) => ({ ...d, [t.id]: v }))}
              label={t.label}
              description={t.note}
              strikethrough
            />
          ))}
        </div>
      </div>
      <div className="flex items-center gap-4 border-t px-4 py-3 text-xs text-muted-foreground">
        <span>Sizes</span>
        <CheckboxDraw size="sm" defaultChecked aria-label="Small checkbox" />
        <CheckboxDraw size="md" defaultChecked="indeterminate" aria-label="Medium checkbox" />
        <CheckboxDraw size="lg" aria-label="Large checkbox" />
      </div>
    </div>
  )
}
