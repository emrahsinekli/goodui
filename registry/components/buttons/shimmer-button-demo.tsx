"use client"

import * as React from "react"
import { ArrowRight, Check, Sparkles } from "lucide-react"
import { ShimmerButton } from "@/registry/components/buttons/shimmer-button"

export default function ShimmerButtonDemo() {
  const [joined, setJoined] = React.useState(false)
  return (
    <div className="flex flex-wrap items-center justify-center gap-4">
      <ShimmerButton onClick={() => setJoined((j) => !j)}>
        {joined ? (
          <>
            <Check /> You're on the list
          </>
        ) : (
          <>
            Join the beta <ArrowRight />
          </>
        )}
      </ShimmerButton>
      <ShimmerButton duration={1.6} className="rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-500 text-white">
        <Sparkles /> Upgrade to Pro
      </ShimmerButton>
      <ShimmerButton duration={3.2} shimmerColor="rgb(16 185 129 / 0.5)" className="border bg-background text-foreground">
        Book a demo
      </ShimmerButton>
    </div>
  )
}
