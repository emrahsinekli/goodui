"use client"

import * as React from "react"
import { PhoneIncoming } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Particles } from "@/registry/components/backgrounds/particles"

const VARIANTS = [
  { label: "Dot field", value: "field" },
  { label: "Constellation", value: "constellation" },
] as const

export default function ParticlesDemo() {
  const [variant, setVariant] = React.useState<"field" | "constellation">("field")
  const [repel, setRepel] = React.useState(true)

  return (
    <div className="flex w-full max-w-5xl flex-col gap-5">
      <section className="relative flex h-[420px] cursor-crosshair flex-col items-center justify-center gap-4 overflow-hidden rounded-2xl bg-background px-6 text-center shadow-[0_0_0_1px_var(--border)]">
        <Particles variant={variant} repel={repel} />
        <span className="relative inline-flex items-center gap-1.5 rounded-full border bg-background/80 px-3 py-1 text-xs font-medium backdrop-blur">
          <PhoneIncoming className="size-3.5" aria-hidden="true" /> 2,318 calls answered in October
        </span>
        <h2 className="relative max-w-xl text-4xl font-semibold tracking-tight text-balance sm:text-6xl">Your AI receptionist never sleeps.</h2>
        <p className="relative max-w-md text-sm text-balance text-muted-foreground">Move across the field, then click anywhere to send a ripple.</p>
      </section>

      <div className="flex flex-wrap items-center justify-center gap-4">
        <div className="inline-flex rounded-lg border p-0.5" role="group" aria-label="Variant">
          {VARIANTS.map((v) => (
            <Button key={v.value} size="sm" variant={variant === v.value ? "secondary" : "ghost"} aria-pressed={variant === v.value} onClick={() => setVariant(v.value)}>
              {v.label}
            </Button>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <Switch id="pt-repel" checked={repel} onCheckedChange={(v) => setRepel(v)} />
          <Label htmlFor="pt-repel">Pointer reaction</Label>
        </div>
      </div>
    </div>
  )
}
