"use client"

import * as React from "react"
import { MailCheck, MessageSquareText, RotateCcw, ShieldCheck, XCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { OtpInput, type OtpStatus } from "@/registry/components/inputs/otp-input"

const CODE = "428193"
const PIN = "2580"

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))

export default function OtpInputDemo() {
  const [code, setCode] = React.useState("")
  const [pin, setPin] = React.useState("")
  const [status, setStatus] = React.useState<OtpStatus>("idle")
  const [resendIn, setResendIn] = React.useState(0)

  React.useEffect(() => {
    if (resendIn <= 0) return
    const t = window.setTimeout(() => setResendIn((s) => s - 1), 1000)
    return () => window.clearTimeout(t)
  }, [resendIn])

  const reset = () => {
    setCode("")
    setStatus("idle")
  }

  return (
    <div className="flex w-full max-w-md flex-col items-center gap-6">
      <div className="flex w-full flex-col items-center gap-4 rounded-xl border bg-card p-5 text-center shadow-sm sm:p-6">
        <div className="grid size-10 place-items-center rounded-full bg-primary/10 text-primary">
          <MailCheck className="size-5" />
        </div>
        <div className="space-y-1">
          <h3 className="font-semibold">Check your email</h3>
          <p className="text-sm text-muted-foreground">
            We sent a 6-digit code to <span className="font-medium text-foreground">maya@brightclean.co</span>
          </p>
        </div>
        <OtpInput
          value={code}
          onValueChange={(v) => {
            setCode(v)
            if (v && status === "error") setStatus("idle")
          }}
          onComplete={async (c) => {
            setStatus("verifying")
            await wait(900)
            const ok = c === CODE
            setStatus(ok ? "success" : "error")
            return ok
          }}
        />
        <p className="h-5 text-sm" aria-hidden="true">
          {status === "verifying" && <span className="text-muted-foreground">Verifying…</span>}
          {status === "success" && (
            <span className="inline-flex items-center gap-1 font-medium text-emerald-600 dark:text-emerald-400">
              <ShieldCheck className="size-4" /> Email verified
            </span>
          )}
          {status === "error" && (
            <span className="inline-flex items-center gap-1 font-medium text-destructive">
              <XCircle className="size-4" /> Wrong code, try {CODE}
            </span>
          )}
          {status === "idle" && <span className="text-muted-foreground">Demo code: {CODE}</span>}
        </p>
        <div className="flex flex-wrap justify-center gap-2">
          <Button variant="outline" size="sm" onClick={() => setCode(CODE)} disabled={status === "success" || status === "verifying"}>
            <MessageSquareText /> Autofill from SMS
          </Button>
          <Button variant="ghost" size="sm" onClick={() => setCode("111111")} disabled={status === "success" || status === "verifying"}>
            Try a wrong code
          </Button>
          <Button
            variant="ghost"
            size="sm"
            disabled={resendIn > 0}
            onClick={() => {
              reset()
              setResendIn(20)
            }}
          >
            <RotateCcw /> {resendIn > 0 ? `Resend in 0:${String(resendIn).padStart(2, "0")}` : status === "success" ? "Start over" : "Resend code"}
          </Button>
        </div>
      </div>

      <div className="flex flex-col items-center gap-2">
        <span className="text-sm font-medium">Front-desk PIN</span>
        <OtpInput length={4} groupSize={0} mask value={pin} onValueChange={setPin} onComplete={(p) => p === PIN} aria-label="Front-desk PIN" />
        <span className="flex items-center gap-1 text-xs text-muted-foreground">
          {pin === PIN ? "Register unlocked ·" : `Masked, 4 digits, instant check · PIN ${PIN}`}
          {pin === PIN && (
            <button type="button" onClick={() => setPin("")} className="rounded font-medium text-foreground underline-offset-2 outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring/50">
              Lock again
            </button>
          )}
        </span>
      </div>
    </div>
  )
}
