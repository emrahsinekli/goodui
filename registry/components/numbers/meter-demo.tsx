"use client"

import * as React from "react"
import { MessageSquare, RotateCcw, Upload, UserPlus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Meter, type MeterTone } from "@/registry/components/numbers/meter"

const ONE_DECIMAL: Intl.NumberFormatOptions = { minimumFractionDigits: 1, maximumFractionDigits: 1 }

function smsHint({ tone, percent }: { tone: MeterTone; percent: number }) {
  if (tone === "danger") return `${percent}% used. Reminders pause at 10,000. Top up to keep them sending.`
  if (tone === "warning") return `${percent}% used. At this pace you run out before Dec 1.`
  return `${percent}% used. Renews Dec 1.`
}

export default function MeterDemo() {
  const [sms, setSms] = React.useState(7420)
  const [storage, setStorage] = React.useState(12.6)
  const [seats, setSeats] = React.useState(4)

  return (
    <div className="flex w-full max-w-md flex-col gap-6">
      <div className="flex flex-col gap-5 rounded-xl border bg-card p-5">
        <div>
          <div className="text-sm font-semibold">Plan usage</div>
          <div className="text-xs text-muted-foreground">Studio plan · billing cycle Nov 1 – Nov 30</div>
        </div>
        <Meter label="SMS credits" value={sms} max={10000} hint={smsHint} />
        <Meter
          label="Photo storage"
          value={storage}
          max={20}
          unit=" GB"
          format={ONE_DECIMAL}
          hint={({ tone }) => (tone === "normal" ? "Before and after photos, consent forms" : "Running low. Older photos can be archived.")}
        />
        <Meter label="Team seats" value={seats} max={10} segments={10} size="lg" hint={`${10 - seats} seats left on this plan`} />
      </div>
      <div className="flex flex-wrap justify-center gap-2">
        <Button variant="outline" size="sm" onClick={() => setSms((v) => Math.min(10000, v + 850))}>
          <MessageSquare /> Send reminders
        </Button>
        <Button variant="outline" size="sm" onClick={() => setStorage((v) => Math.min(20, Math.round((v + 2.4) * 10) / 10))}>
          <Upload /> Upload photos
        </Button>
        <Button variant="outline" size="sm" onClick={() => setSeats((v) => Math.min(10, v + 1))}>
          <UserPlus /> Invite
        </Button>
        <Button
          size="sm"
          onClick={() => {
            setSms(1240)
            setStorage(6.2)
            setSeats(3)
          }}
        >
          <RotateCcw /> New cycle
        </Button>
      </div>
    </div>
  )
}
