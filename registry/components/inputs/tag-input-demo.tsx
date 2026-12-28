"use client"

import * as React from "react"
import { RotateCcw } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { TagInput } from "@/registry/components/inputs/tag-input"

const SERVICES = [
  "Deep clean",
  "Move-out clean",
  "Window washing",
  "Carpet shampoo",
  "Oven interior",
  "Fridge interior",
  "Laundry & fold",
  "Post-construction",
  "Pet hair removal",
  "Balcony & patio",
]

const DOT: Record<string, string> = {
  "Deep clean": "bg-sky-500",
  "Move-out clean": "bg-violet-500",
  "Window washing": "bg-cyan-500",
  "Carpet shampoo": "bg-amber-500",
  "Oven interior": "bg-rose-500",
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export default function TagInputDemo() {
  const [services, setServices] = React.useState<string[]>(["Deep clean", "Window washing"])
  const [invites, setInvites] = React.useState<string[]>(["maya@brightclean.co"])

  return (
    <div className="flex w-full max-w-md flex-col gap-6">
      <div className="grid gap-2">
        <Label htmlFor="tag-services">Services offered</Label>
        <TagInput
          inputId="tag-services"
          value={services}
          onValueChange={setServices}
          suggestions={SERVICES}
          placeholder="Type or pick a service…"
          renderTag={(t) => <span className={`size-1.5 rounded-full ${DOT[t] ?? "bg-emerald-500"}`} aria-hidden="true" />}
        />
        <p className="text-xs text-muted-foreground">Enter or comma to add · Backspace twice removes the last one · try adding “deep clean” again</p>
      </div>

      <div className="grid gap-2">
        <Label htmlFor="tag-invites">Invite teammates</Label>
        <TagInput
          inputId="tag-invites"
          value={invites}
          onValueChange={setInvites}
          maxTags={4}
          placeholder="name@company.com"
          validate={(t) => (EMAIL.test(t) ? true : `“${t}” is not a valid email`)}
        />
        <p className="text-xs text-muted-foreground">Paste a list: “leo@brightclean.co, ana@brightclean.co, sam@brightclean.co”</p>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border bg-muted/40 px-3 py-2 text-xs text-muted-foreground">
        <span>
          {services.length} services · {invites.length} invite{invites.length === 1 ? "" : "s"} pending
        </span>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => {
            setServices(["Deep clean", "Window washing"])
            setInvites(["maya@brightclean.co"])
          }}
        >
          <RotateCcw /> Reset
        </Button>
      </div>
    </div>
  )
}
