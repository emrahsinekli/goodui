"use client"

import * as React from "react"
import { ArrowLeft, ArrowRight, CalendarCheck, CreditCard, RotateCcw } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Stepper } from "@/registry/components/navigation/stepper"

const SERVICES = ["Cut & blow-dry", "Balayage", "Gel manicure"]
const STAFF = ["Lena", "Arif", "Sofia"]
const SLOTS = ["Thu 10:00", "Thu 14:30", "Fri 09:15"]

function Choice({ options, value, onChange }: { options: string[]; value: string; onChange: (v: string) => void }) {
  return (
    <div className="flex flex-wrap justify-center gap-2">
      {options.map((o) => (
        <Button key={o} size="sm" variant={o === value ? "default" : "outline"} onClick={() => onChange(o)} aria-pressed={o === value}>
          {o}
        </Button>
      ))}
    </div>
  )
}

function BookingWizard() {
  const [step, setStep] = React.useState(1)
  const [declined, setDeclined] = React.useState(false)
  const [service, setService] = React.useState(SERVICES[0])
  const [staff, setStaff] = React.useState(STAFF[0])
  const [slot, setSlot] = React.useState(SLOTS[1])
  const done = step === 5

  const steps = [
    { title: "Service", description: service },
    { title: "Staff", description: staff },
    { title: "Date & time", description: slot },
    { title: "Details", description: "Contact info" },
    { title: "Payment", description: declined ? "Card declined" : "Deposit $20", icon: CreditCard, error: declined },
  ]

  const panel = [
    <Choice key="s" options={SERVICES} value={service} onChange={setService} />,
    <Choice key="t" options={STAFF} value={staff} onChange={setStaff} />,
    <Choice key="d" options={SLOTS} value={slot} onChange={setSlot} />,
    <p key="c" className="text-center text-sm text-muted-foreground">Maya Chen · maya@studio.co · +44 7700 900123</p>,
    <div key="p" className="flex flex-col items-center gap-2 text-sm">
      <p className={declined ? "text-destructive" : "text-muted-foreground"}>
        {declined ? "Your bank declined the $20 deposit. Try another card." : "A $20 deposit holds your slot. Visa ending 4242."}
      </p>
      {!declined && (
        <Button size="sm" variant="outline" onClick={() => setDeclined(true)}>
          Simulate a declined card
        </Button>
      )}
    </div>,
  ]

  return (
    <div className="flex flex-col gap-5 rounded-xl border bg-card p-4 text-card-foreground shadow-sm sm:p-5">
      <Stepper steps={steps} value={step} onValueChange={setStep} aria-label="Booking progress" />
      <div className="flex min-h-12 items-center justify-center">
        {done ? (
          <p className="flex items-center gap-2 text-sm font-medium text-emerald-700 dark:text-emerald-400">
            <CalendarCheck className="size-4" /> {service} with {staff}, {slot}. Booking confirmed.
          </p>
        ) : (
          panel[step]
        )}
      </div>
      <div className="flex justify-between gap-2">
        <Button variant="outline" size="sm" disabled={step === 0} onClick={() => setStep(Math.max(0, step - 1))}>
          <ArrowLeft /> Back
        </Button>
        {done ? (
          <Button
            size="sm"
            onClick={() => {
              setStep(0)
              setDeclined(false)
            }}
          >
            <RotateCcw /> Start over
          </Button>
        ) : (
          <Button
            size="sm"
            onClick={() => {
              if (step === 4) setDeclined(false)
              setStep(step + 1)
            }}
          >
            {step === 4 ? (declined ? "Retry payment" : "Pay & confirm") : "Continue"} <ArrowRight />
          </Button>
        )}
      </div>
    </div>
  )
}

function SetupChecklist() {
  const [step, setStep] = React.useState(1)
  const next = () => setStep((s) => s + 1)
  const action = (label: string, text: string) => (
    <div className="flex flex-col items-start gap-2">
      <p className="text-sm text-muted-foreground">{text}</p>
      <Button size="sm" onClick={next}>
        {label}
      </Button>
    </div>
  )
  return (
    <div className="rounded-xl border bg-card p-4 text-card-foreground shadow-sm sm:p-5">
      <div className="mb-4 flex items-center justify-between">
        <div className="text-sm font-semibold">Set up your booking page</div>
        <Button variant="ghost" size="xs" onClick={() => setStep(0)}>
          <RotateCcw /> Reset
        </Button>
      </div>
      <Stepper
        orientation="vertical"
        value={step}
        onValueChange={setStep}
        aria-label="Setup checklist"
        steps={[
          { title: "Connect your calendar", description: "Google Calendar · lena@studio.co", content: action("Connect", "We read busy times so clients never double-book you.") },
          { title: "Add your services", description: "3 services, 30–120 min", content: action("Save services", "Add prices, durations and buffer time between appointments.") },
          { title: "Set working hours", description: "Mon–Sat, 9:00–18:00", content: action("Save hours", "Clients can only book inside these hours.") },
          { title: "Share your link", description: "book.studio.co/lena", content: action("Copy link", "Put it in your Instagram bio and Google profile.") },
        ]}
      />
      {step === 4 && <p className="mt-4 text-sm font-medium text-emerald-700 dark:text-emerald-400">All set. Your page is live.</p>}
    </div>
  )
}

export default function StepperDemo() {
  return (
    <div className="flex w-full max-w-2xl flex-col gap-4">
      <BookingWizard />
      <SetupChecklist />
    </div>
  )
}
