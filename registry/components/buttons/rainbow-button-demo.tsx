"use client"

import * as React from "react"
import { ArrowRight, Check, Sparkles, Star } from "lucide-react"
import { RainbowButton } from "@/registry/components/buttons/rainbow-button"

const SUNSET = ["#f97316", "#ec4899", "#8b5cf6", "#f43f5e", "#facc15"]

export default function RainbowButtonDemo() {
  const [trial, setTrial] = React.useState(false)
  const [starred, setStarred] = React.useState(false)
  const [plan, setPlan] = React.useState<"monthly" | "yearly">("monthly")

  return (
    <div className="flex w-full max-w-lg flex-col items-center gap-8">
      <div className="flex flex-col items-center gap-3 text-center">
        <RainbowButton size="sm" pill variant="outline" onClick={() => setPlan((p) => (p === "monthly" ? "yearly" : "monthly"))}>
          <Sparkles /> {plan === "monthly" ? "New: AI scheduling · see yearly price" : "Yearly saves 2 months · back to monthly"}
        </RainbowButton>
        <h3 className="text-xl font-semibold tracking-tight">Fill every slot on your calendar</h3>
        <p className="text-sm text-muted-foreground">Team plan · {plan === "monthly" ? "$49 / month" : "$490 / year"}</p>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-4">
        <RainbowButton size="lg" onClick={() => setTrial((t) => !t)}>
          {trial ? (
            <>
              <Check /> Trial started
            </>
          ) : (
            <>
              Start free trial <ArrowRight />
            </>
          )}
        </RainbowButton>
        <RainbowButton variant="outline" size="lg" colors={SUNSET} speed={4.5} onClick={() => setStarred((s) => !s)}>
          <Star className={starred ? "fill-amber-400 text-amber-400" : ""} /> {starred ? "Starred · 2,418" : "Star on GitHub"}
        </RainbowButton>
      </div>
    </div>
  )
}
