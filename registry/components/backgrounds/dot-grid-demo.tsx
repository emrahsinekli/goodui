"use client"

import * as React from "react"
import { Check, Copy, Globe } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { DotGrid, type DotGridProps } from "@/registry/components/backgrounds/dot-grid"

const FADES: { value: NonNullable<DotGridProps["fade"]>; label: string }[] = [
  { value: "radial", label: "Radial" },
  { value: "top", label: "Top" },
  { value: "edges", label: "Edges" },
  { value: "none", label: "None" },
]

export default function DotGridDemo() {
  const [variant, setVariant] = React.useState<"dots" | "lines">("dots")
  const [fade, setFade] = React.useState<NonNullable<DotGridProps["fade"]>>("radial")
  const [highlight, setHighlight] = React.useState(true)
  const [copied, setCopied] = React.useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText("https://book.goodui.app/lumen-spa")
    } catch {}
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }

  return (
    <div className="flex w-full max-w-4xl flex-col gap-5">
      <section className="relative flex h-[340px] flex-col items-center justify-center gap-4 overflow-hidden rounded-2xl border bg-background px-6 text-center">
        <DotGrid variant={variant} fade={fade} highlight={highlight} gap={variant === "dots" ? 20 : 32} />
        <span className="relative rounded-full border bg-background/80 px-3 py-1 text-xs font-medium text-muted-foreground backdrop-blur">
          Booking pages
        </span>
        <h2 className="relative max-w-lg text-3xl font-semibold tracking-tight text-balance sm:text-4xl">Your booking page, live in minutes</h2>
        <p className="relative max-w-md text-sm text-balance text-muted-foreground">
          Share one link. Clients pick a service, a staff member and a time that is actually free.
        </p>
        <div className="relative flex max-w-full items-center gap-2 rounded-lg border bg-card py-1 pr-1 pl-3 text-sm shadow-xs">
          <Globe className="size-4 shrink-0 text-muted-foreground" />
          <span className="truncate">book.goodui.app/lumen-spa</span>
          <Button size="sm" variant="ghost" onClick={copy} aria-label="Copy booking link">
            {copied ? <Check /> : <Copy />} {copied ? "Copied" : "Copy"}
          </Button>
        </div>
      </section>

      <div className="flex flex-wrap items-center justify-center gap-3">
        <div className="inline-flex rounded-lg border p-0.5" role="group" aria-label="Pattern">
          {(["dots", "lines"] as const).map((v) => (
            <Button key={v} size="sm" variant={variant === v ? "secondary" : "ghost"} aria-pressed={variant === v} onClick={() => setVariant(v)} className="capitalize">
              {v}
            </Button>
          ))}
        </div>
        <div className="inline-flex rounded-lg border p-0.5" role="group" aria-label="Fade">
          {FADES.map((f) => (
            <Button key={f.value} size="sm" variant={fade === f.value ? "secondary" : "ghost"} aria-pressed={fade === f.value} onClick={() => setFade(f.value)}>
              {f.label}
            </Button>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <Switch id="dg-highlight" checked={highlight} onCheckedChange={(v) => setHighlight(v)} />
          <Label htmlFor="dg-highlight">Pointer glow</Label>
        </div>
      </div>
    </div>
  )
}
