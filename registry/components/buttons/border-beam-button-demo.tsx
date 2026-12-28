"use client"

import * as React from "react"
import { Check, Loader2, Rocket, Sparkles, Video } from "lucide-react"
import { BorderBeamButton } from "@/registry/components/buttons/border-beam-button"

export default function BorderBeamButtonDemo() {
  const [call, setCall] = React.useState(false)
  const [deploy, setDeploy] = React.useState<"idle" | "running" | "done">("idle")
  const [assistant, setAssistant] = React.useState(false)

  return (
    <div className="flex w-full max-w-lg flex-col items-center gap-6">
      <div className="flex flex-wrap items-center justify-center gap-4">
        <BorderBeamButton size="lg" onClick={() => setCall((c) => !c)}>
          {call ? <Check className="text-emerald-500" /> : <Video />} {call ? "Call booked · Thu 2:00 pm" : "Book a 15-min call"}
        </BorderBeamButton>
        <BorderBeamButton
          variant="solid"
          size="lg"
          double
          duration={3}
          colorFrom="#ffffff"
          colorTo="#38bdf8"
          disabled={deploy === "running"}
          onClick={() => {
            setDeploy("running")
            window.setTimeout(() => setDeploy("done"), 1600)
            window.setTimeout(() => setDeploy("idle"), 3600)
          }}
        >
          {deploy === "running" ? <Loader2 className="animate-spin" /> : deploy === "done" ? <Check /> : <Rocket />}
          {deploy === "running" ? "Publishing…" : deploy === "done" ? "Schedule published" : "Publish schedule"}
        </BorderBeamButton>
      </div>
      <BorderBeamButton radius={999} colorFrom="#a78bfa" colorTo="#22d3ee" duration={6} beamSize={80} borderWidth={2} onClick={() => setAssistant((a) => !a)}>
        <Sparkles className="text-violet-500" /> {assistant ? "Assistant is on" : "Ask the scheduling assistant"}
      </BorderBeamButton>
      <p className="text-center text-xs text-muted-foreground">Static gradient border with reduced motion. Conic fallback where offset-path rect() is missing.</p>
    </div>
  )
}
