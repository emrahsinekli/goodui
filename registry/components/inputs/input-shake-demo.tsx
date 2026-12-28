"use client"

import * as React from "react"
import { motion } from "motion/react"
import { Check, PartyPopper, RotateCcw } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { InputShake, type InputShakeStatus } from "@/registry/components/inputs/input-shake"

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const TAKEN = "maya@brightclean.co"
const RULES = [
  { label: "8+ characters", test: (p: string) => p.length >= 8 },
  { label: "A number", test: (p: string) => /\d/.test(p) },
  { label: "An uppercase letter", test: (p: string) => /[A-Z]/.test(p) },
]

export default function InputShakeDemo() {
  const [email, setEmail] = React.useState("")
  const [password, setPassword] = React.useState("")
  const [touched, setTouched] = React.useState({ email: false, password: false })
  const [attempt, setAttempt] = React.useState(0)
  const [done, setDone] = React.useState(false)

  const emailError = !email ? "Enter your work email" : !EMAIL.test(email) ? "That email looks incomplete" : email.toLowerCase() === TAKEN ? "This email already has a workspace" : null
  const passOk = RULES.every((r) => r.test(password))
  const emailStatus: InputShakeStatus = !touched.email ? "idle" : emailError ? "invalid" : "valid"
  const passStatus: InputShakeStatus = !touched.password ? "idle" : passOk ? "valid" : "invalid"

  if (done) {
    return (
      <div className="flex w-full max-w-sm flex-col items-center gap-3 rounded-xl border bg-card p-6 text-center shadow-sm">
        <div className="grid size-10 place-items-center rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
          <PartyPopper className="size-5" />
        </div>
        <h3 className="font-semibold">Workspace created</h3>
        <p className="text-sm text-muted-foreground">We sent a confirmation link to {email}.</p>
        <Button
          variant="outline"
          size="sm"
          onClick={() => {
            setDone(false)
            setEmail("")
            setPassword("")
            setTouched({ email: false, password: false })
          }}
        >
          <RotateCcw /> Start again
        </Button>
      </div>
    )
  }

  return (
    <form
      noValidate
      className="grid w-full max-w-sm gap-4 rounded-xl border bg-card p-5 shadow-sm"
      onSubmit={(e) => {
        e.preventDefault()
        setTouched({ email: true, password: true })
        setAttempt((a) => a + 1)
        if (!emailError && passOk) setDone(true)
      }}
    >
      <div>
        <h3 className="font-semibold">Create your workspace</h3>
        <p className="text-sm text-muted-foreground">Free for 14 days. No card needed.</p>
      </div>
      <InputShake label="Work email" status={emailStatus} message={emailError} successMessage="Looks good" shakeKey={attempt} hint={`Try ${TAKEN} to see a server-style error`}>
        <Input
          type="email"
          autoComplete="email"
          placeholder="you@company.com"
          className="h-10"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          onBlur={() => setTouched((t) => ({ ...t, email: true }))}
        />
      </InputShake>
      <InputShake label="Password" status={passStatus} message="Password doesn’t meet the rules below" shakeKey={attempt}>
        <Input
          type="password"
          autoComplete="new-password"
          placeholder="••••••••"
          className="h-10"
          value={password}
          onChange={(e) => {
            setPassword(e.target.value)
            if (e.target.value.length >= 3) setTouched((t) => ({ ...t, password: true }))
          }}
          onBlur={() => setTouched((t) => ({ ...t, password: true }))}
        />
      </InputShake>
      <ul className="-mt-1 grid gap-1 text-xs" aria-label="Password rules">
        {RULES.map((r) => {
          const ok = r.test(password)
          return (
            <li key={r.label} className={ok ? "flex items-center gap-1.5 text-foreground" : "flex items-center gap-1.5 text-muted-foreground"}>
              <motion.span
                className="grid size-3.5 place-items-center rounded-full border"
                animate={{ backgroundColor: ok ? "rgb(16 185 129)" : "rgba(0,0,0,0)", borderColor: ok ? "rgb(16 185 129)" : "var(--border)" }}
                transition={{ duration: 0.25 }}
              >
                {ok && <Check className="size-2.5 text-white" strokeWidth={3} />}
              </motion.span>
              {r.label}
              <span className="sr-only">{ok ? "(met)" : "(not met)"}</span>
            </li>
          )
        })}
      </ul>
      <Button type="submit" className="h-10">
        Create workspace
      </Button>
    </form>
  )
}
