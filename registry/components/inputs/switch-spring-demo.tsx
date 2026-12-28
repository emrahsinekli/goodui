"use client"

import * as React from "react"
import { Check, Moon, Sun, X } from "lucide-react"
import { SwitchSpring } from "@/registry/components/inputs/switch-spring"

export default function SwitchSpringDemo() {
  const [reminders, setReminders] = React.useState(true)
  const [autoConfirm, setAutoConfirm] = React.useState(false)
  const [night, setNight] = React.useState(false)
  const [sizes, setSizes] = React.useState({ sm: true, md: false, lg: true })

  return (
    <div className="flex w-full max-w-md flex-col gap-5">
      <div className="divide-y rounded-xl bg-card shadow-[var(--pc-e2)]">
        <div className="p-4">
          <SwitchSpring
            checked={reminders}
            onCheckedChange={setReminders}
            icons={{ on: <Check strokeWidth={3} />, off: <X strokeWidth={3} /> }}
            label="SMS reminders"
            description={reminders ? "Clients get a text 24 hours before each visit." : "Clients won’t be reminded. No-shows usually rise."}
            labelPosition="start"
            className="data-[state=checked]:bg-emerald-500"
          />
        </div>
        <div className="p-4">
          <SwitchSpring
            checked={autoConfirm}
            onCheckedChange={setAutoConfirm}
            label="Auto-confirm bookings"
            description="Skip manual approval for returning clients."
            labelPosition="start"
          />
        </div>
        <div className="p-4">
          <SwitchSpring
            checked={night}
            onCheckedChange={setNight}
            size="lg"
            icons={{ on: <Moon />, off: <Sun className="text-amber-500" /> }}
            label="Quiet hours"
            description={night ? "Notifications paused 9 pm – 7 am." : "Notifications arrive any time."}
            labelPosition="start"
            className="data-[state=checked]:bg-indigo-500"
          />
        </div>
        <div className="p-4">
          <SwitchSpring disabled defaultChecked label="Same-day bookings" description="Available on the Team plan." labelPosition="start" />
        </div>
      </div>

      <div className="flex items-center justify-center gap-6">
        {(["sm", "md", "lg"] as const).map((sz) => (
          <div key={sz} className="flex flex-col items-center gap-1.5">
            <SwitchSpring size={sz} checked={sizes[sz]} onCheckedChange={(v) => setSizes((s) => ({ ...s, [sz]: v }))} aria-label={`Size ${sz} example`} />
            <span className="text-xs text-muted-foreground">{sz}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
