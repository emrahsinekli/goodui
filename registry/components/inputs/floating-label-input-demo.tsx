"use client"

import * as React from "react"
import { Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { FloatingLabelInput, FloatingLabelTextarea } from "@/registry/components/inputs/floating-label-input"

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export default function FloatingLabelInputDemo() {
  const [email, setEmail] = React.useState("")
  const [touched, setTouched] = React.useState(false)
  const [rate, setRate] = React.useState("65")
  const [saved, setSaved] = React.useState(false)
  const emailError = touched && email && !EMAIL.test(email) ? "Enter a valid email, like maya@brightclean.co" : touched && !email ? "Email is required" : undefined

  return (
    <form
      className="grid w-full max-w-md gap-3"
      onSubmit={(e) => {
        e.preventDefault()
        setTouched(true)
        if (!email || !EMAIL.test(email)) return
        setSaved(true)
        window.setTimeout(() => setSaved(false), 1800)
      }}
    >
      <FloatingLabelInput
        label="Billing email"
        type="email"
        autoComplete="email"
        placeholder="maya@brightclean.co"
        value={email}
        onValueChange={setEmail}
        onBlur={() => setTouched(true)}
        error={emailError}
        description="Invoices and payout receipts go here."
        clearable
      />
      <div className="grid gap-3 sm:grid-cols-2">
        <FloatingLabelInput
          label="Hourly rate"
          inputMode="decimal"
          prefix="$"
          suffix="/hr"
          value={rate}
          onValueChange={(v) => setRate(v.replace(/[^\d.]/g, ""))}
          description={rate ? `$${(Number(rate) * 3).toFixed(0)} for a 3-hour clean` : "Before tax"}
        />
        <FloatingLabelInput label="Booking page" prefix="book.co/" suffix=".app" defaultValue="brightclean" clearable />
      </div>
      <FloatingLabelTextarea
        label="Notes for your cleaner"
        placeholder="Gate code, parking, pets, rooms to skip…"
        maxLength={160}
        defaultValue=""
        clearable
      />
      <Button type="submit" className="h-10 justify-self-end px-4">
        {saved ? (
          <>
            <Check /> Saved
          </>
        ) : (
          "Save profile"
        )}
      </Button>
    </form>
  )
}
