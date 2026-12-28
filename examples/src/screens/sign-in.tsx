"use client"

// npx shadcn@latest add @goodui/aurora @goodui/floating-label-input @goodui/otp-input @goodui/input-shake \
//   @goodui/switch-spring @goodui/stateful-button
import * as React from "react"
import { Aurora } from "@/components/goodui/aurora"
import { FloatingLabelInput } from "@/components/goodui/floating-label-input"
import { OtpInput } from "@/components/goodui/otp-input"
import { StatefulButton, type StatefulButtonState } from "@/components/goodui/stateful-button"
import { SwitchSpring } from "@/components/goodui/switch-spring"

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))
// Stand-ins for your backend. Any password of 8 letters passes; the code is 123456.
const signIn = async (password: string) => (await wait(900), password.length >= 8)
const checkCode = async (code: string) => (await wait(900), code === "123456")

export default function SignIn() {
  const [step, setStep] = React.useState<"password" | "code" | "in">("password")
  const [state, setState] = React.useState<StatefulButtonState>("idle")
  const [error, setError] = React.useState("")
  const [email, setEmail] = React.useState("")

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (state === "loading") return
    const data = new FormData(e.currentTarget)
    setError("")
    setState("loading")
    const ok = await signIn(String(data.get("password")))
    setState(ok ? "success" : "error")
    // Not which of the two is wrong: that would tell a stranger who has an account.
    if (!ok) return setError("The email or the password is wrong")
    await wait(600)
    setStep("code")
  }

  return (
    <div className="grid min-h-[calc(100svh-3.5rem)] lg:grid-cols-2">
      <div className="flex items-center justify-center p-6">
        <div className="w-full max-w-sm">
          {step === "password" && (
            <form onSubmit={submit} className="flex flex-col gap-4">
              <h2 className="mb-2 text-3xl font-semibold tracking-tight">Welcome back</h2>
              <FloatingLabelInput label="Email" name="email" type="email" autoComplete="username" required value={email} onValueChange={setEmail} />
              <FloatingLabelInput label="Password" name="password" type="password" autoComplete="current-password" required error={error || undefined} />
              <SwitchSpring name="stay" label="Stay signed in" defaultChecked />
              <StatefulButton type="submit" state={state} onStateChange={setState} size="lg" loadingText="Checking" successText="Welcome" errorText="Try again">Sign in</StatefulButton>
            </form>
          )}
          {step === "code" && (
            <div>
              <h2 className="text-3xl font-semibold tracking-tight">One more step</h2>
              <p className="mt-2 mb-6 text-muted-foreground">Type the six digits we sent to {email}. In this example they are 123456.</p>
              <OtpInput
                autoFocus
                length={6}
                groupSize={3}
                onComplete={async (code) => {
                  const ok = await checkCode(code)
                  if (ok) window.setTimeout(() => setStep("in"), 700)
                  return ok
                }}
              />
            </div>
          )}
          {step === "in" && (
            <div role="status">
              <h2 className="text-3xl font-semibold tracking-tight">You are in</h2>
              <button type="button" className="mt-4 text-sm underline underline-offset-4" onClick={() => (setState("idle"), setStep("password"))}>Start again</button>
            </div>
          )}
        </div>
      </div>
      <div className="relative hidden overflow-hidden lg:block">
        <Aurora palette="ocean" className="absolute inset-0" />
      </div>
    </div>
  )
}
