"use client"

import * as React from "react"
import { ArrowLeftRight, RotateCcw } from "lucide-react"
import { Button } from "@/components/ui/button"
import { SuccessButton, SuccessCheck, type SuccessButtonStatus } from "@/registry/components/feedback/success-check"

export default function SuccessCheckDemo() {
  const [play, setPlay] = React.useState(0)
  const [failed, setFailed] = React.useState(false)
  const [status, setStatus] = React.useState<SuccessButtonStatus>("idle")
  const timers = React.useRef<number[]>([])
  const pay = React.useCallback((fail = false) => {
    setStatus("loading")
    timers.current.push(
      window.setTimeout(() => setStatus(fail ? "error" : "success"), 1000),
      window.setTimeout(() => setStatus("idle"), 2900),
    )
  }, [])
  React.useEffect(() => {
    const auto = window.setTimeout(() => pay(), 900)
    const list = timers.current
    return () => {
      window.clearTimeout(auto)
      list.forEach(window.clearTimeout)
    }
  }, [pay])

  return (
    <div className="flex w-full max-w-2xl flex-col items-center gap-6">
      <div className="grid w-full gap-4 sm:grid-cols-[1.3fr_1fr]">
        <div className="flex flex-col items-center rounded-2xl bg-card px-6 py-7 text-center shadow-[var(--pc-e2)]">
          <SuccessCheck playKey={play} variant={failed ? "error" : "success"} size={76} />
          <div className="mt-4 text-lg font-semibold">{failed ? "Payment declined" : "Payment received"}</div>
          <div className="mt-1 text-sm text-muted-foreground">
            {failed ? "Card ending 4242 was declined by the bank. No money was taken." : "$84.00 deposit for Balayage + gloss with Priya"}
          </div>
          <div className="mt-4 w-full rounded-lg bg-muted/50 px-4 py-3 text-start text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Booking</span>
              <span className="font-medium">#A-2041</span>
            </div>
            <div className="mt-1 flex justify-between">
              <span className="text-muted-foreground">When</span>
              <span className="font-medium">Thu, Nov 6 · 2:30 PM</span>
            </div>
          </div>
          <div className="mt-5 grid h-11 place-items-center">
            <SuccessButton status={status} onClick={() => pay(failed)}>
              Pay $84.00
            </SuccessButton>
          </div>
        </div>

        <div className="flex flex-col gap-3 rounded-2xl bg-card p-5 shadow-[var(--pc-e1)]">
          <div className="text-sm font-semibold">Inline states</div>
          {[
            { text: "Client saved", delay: 0 },
            { text: "Reminder scheduled", delay: 0.15 },
            { text: "Invoice #1042 emailed", delay: 0.3 },
          ].map((row) => (
            <div key={row.text} className="flex items-center gap-2.5 text-sm">
              <SuccessCheck playKey={play} size={20} burst={false} delay={row.delay} />
              {row.text}
            </div>
          ))}
          <div className="flex items-center gap-2.5 text-sm">
            <SuccessCheck playKey={play} size={20} burst={false} variant="error" delay={0.45} />
            SMS to +1 415 ••• 0192 bounced
          </div>
          <div className="mt-auto flex items-center gap-3 rounded-lg border px-3 py-2.5">
            <SuccessCheck playKey={play} size={36} delay={0.2} className="text-primary" />
            <div className="text-sm">
              <div className="font-medium">Calendar connected</div>
              <div className="text-xs text-muted-foreground">Theme color via className</div>
            </div>
          </div>
        </div>
      </div>
      <div className="flex flex-wrap justify-center gap-2">
        <Button variant="outline" size="sm" onClick={() => setFailed((f) => !f)}>
          <ArrowLeftRight /> {failed ? "Show success" : "Show error"}
        </Button>
        <Button size="sm" onClick={() => setPlay((p) => p + 1)}>
          <RotateCcw /> Replay
        </Button>
      </div>
    </div>
  )
}
