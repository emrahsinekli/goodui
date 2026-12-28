"use client"

import * as React from "react"
import { CreditCard, Lock, Save, Send } from "lucide-react"
import { Switch } from "@/components/ui/switch"
import { StatefulButton } from "@/registry/components/buttons/stateful-button"

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))

export default function StatefulButtonDemo() {
  const [fail, setFail] = React.useState(true)
  const [sent, setSent] = React.useState(0)

  return (
    <div className="flex w-full max-w-md flex-col gap-5">
      <div className="rounded-xl border bg-card p-4 shadow-sm">
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="text-sm font-medium">Deep clean · 3 bedrooms</div>
            <div className="text-xs text-muted-foreground">Tue, Nov 4 · 9:00 – 12:00 · Bright Clean Co.</div>
          </div>
          <div className="text-right text-lg font-semibold tabular-nums">$89</div>
        </div>
        <div className="mt-3 flex items-center gap-2 rounded-lg border bg-muted/40 px-3 py-2 text-sm">
          <CreditCard className="size-4 text-muted-foreground" /> Visa •••• 4242
          <span className="ml-auto text-xs text-muted-foreground">12/28</span>
        </div>
        <div className="mt-4 flex items-center justify-between gap-3">
          <span className="flex items-center gap-1 text-xs text-muted-foreground">
            <Lock className="size-3" /> Secured by Stripe
          </span>
          <StatefulButton onClick={() => wait(1600)} loadingText="Processing" successText="Paid $89" resetAfter={2600}>
            Pay $89
          </StatefulButton>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border bg-card p-4 shadow-sm">
        <label className="flex items-center gap-2 text-sm">
          <Switch checked={fail} onCheckedChange={setFail} />
          Simulate a network error
        </label>
        <div className="flex items-center gap-2">
          <StatefulButton
            variant="outline"
            size="sm"
            onClick={async () => {
              await wait(900)
              setSent((n) => n + 1)
            }}
            successText={`Sent (${sent})`}
          >
            <Send /> Send invoice
          </StatefulButton>
          <StatefulButton
            size="sm"
            onClick={async () => {
              await wait(1100)
              if (fail) throw new Error("Network error")
            }}
            loadingText="Saving"
            successText="Saved"
            errorText="Couldn’t save"
          >
            <Save /> Save changes
          </StatefulButton>
        </div>
      </div>
    </div>
  )
}
