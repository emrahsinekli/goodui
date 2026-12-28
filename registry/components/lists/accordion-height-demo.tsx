"use client"

import * as React from "react"
import { Bell, CalendarClock, CalendarX, ChevronsDownUp, ChevronsUpDown, CreditCard, MapPin, Users } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { AccordionHeight, type AccordionHeightItem } from "@/registry/components/lists/accordion-height"

const FAQ: AccordionHeightItem[] = [
  {
    value: "ahead",
    icon: <CalendarClock />,
    title: "How far ahead can clients book?",
    content: "Up to 60 days ahead, and no later than 2 hours before the slot. You can change both limits per service.",
  },
  {
    value: "deposit",
    icon: <CreditCard />,
    title: "When is the deposit charged?",
    content: (
      <div className="space-y-2">
        <p>A 20% deposit is charged when the booking is confirmed. The rest is collected at checkout in the salon.</p>
        <ul className="list-disc space-y-1 ps-4">
          <li>Card details are stored by the payment provider, never by you.</li>
          <li>Deposits are refunded automatically if you cancel.</li>
        </ul>
      </div>
    ),
  },
  {
    value: "cancel",
    icon: <CalendarX />,
    title: "What is the cancellation policy?",
    content: "Free cancellation until 24 hours before. Later cancellations and no-shows keep the deposit.",
  },
  {
    value: "staff",
    icon: <Users />,
    title: "Can clients pick a stylist?",
    content: "Yes. Clients can choose a team member or “Any available”, which spreads bookings evenly.",
  },
]

// Switch state lives in the demo so it survives a panel closing and opening again.
const Toggles = React.createContext<{ on: Record<string, boolean>; set: (k: string, v: boolean) => void }>({
  on: {},
  set: () => {},
})

function SettingRow({ id, label, hint }: { id: string; label: string; hint: string }) {
  const { on, set } = React.useContext(Toggles)
  return (
    <label className="flex items-center justify-between gap-4 py-1.5">
      <span className="min-w-0">
        <span className="block text-sm text-foreground">{label}</span>
        <span className="block text-xs">{hint}</span>
      </span>
      <Switch checked={!!on[id]} onCheckedChange={(v) => set(id, v)} />
    </label>
  )
}

const SETTINGS: AccordionHeightItem[] = [
  {
    value: "location",
    icon: <MapPin />,
    title: "Downtown studio",
    description: "214 Market St · Open 9:00–19:00",
    content: (
      <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-xs">
        <span>Mon–Fri</span>
        <span className="text-right text-foreground">9:00 – 19:00</span>
        <span>Saturday</span>
        <span className="text-right text-foreground">10:00 – 16:00</span>
        <span>Sunday</span>
        <span className="text-right text-foreground">Closed</span>
      </div>
    ),
  },
  {
    value: "reminders",
    icon: <Bell />,
    title: "Reminders",
    description: "SMS and email before each visit",
    content: (
      <div className="divide-y">
        <SettingRow id="email" label="Email 24 hours before" hint="Includes a reschedule link" />
        <SettingRow id="sms" label="SMS 2 hours before" hint="$0.04 per message" />
        <SettingRow id="review" label="Ask for a review after" hint="Sent the next morning" />
      </div>
    ),
  },
  {
    value: "payments",
    icon: <CreditCard />,
    title: "Payments",
    description: "Deposits, tips and payouts",
    content: (
      <div className="divide-y">
        <SettingRow id="deposit" label="Require a deposit" hint="20% of the service price" />
        <SettingRow id="tips" label="Allow tips at checkout" hint="10%, 15% or custom" />
      </div>
    ),
  },
  {
    value: "archived",
    title: "Legacy widget",
    description: "Replaced by the new booking page",
    disabled: true,
    content: null,
  },
]

export default function AccordionHeightDemo() {
  const [open, setOpen] = React.useState<string[]>(["reminders"])
  const [toggles, setToggles] = React.useState<Record<string, boolean>>({ email: true, sms: true, deposit: true, tips: true })
  const store = React.useMemo(
    () => ({ on: toggles, set: (k: string, v: boolean) => setToggles((t) => ({ ...t, [k]: v })) }),
    [toggles],
  )
  const allOpen = open.length === SETTINGS.filter((s) => !s.disabled).length

  return (
    <div className="grid w-full max-w-4xl items-start gap-8 md:grid-cols-2">
      <section className="min-w-0 space-y-3">
        <div>
          <h2 className="text-sm font-semibold">Booking FAQ</h2>
          <p className="text-xs text-muted-foreground">Single mode · separated cards</p>
        </div>
        <AccordionHeight items={FAQ} defaultValue={["deposit"]} variant="separated" />
      </section>

      <section className="min-w-0 space-y-3">
        <div className="flex items-end justify-between gap-2">
          <div>
            <h2 className="text-sm font-semibold">Location settings</h2>
            <p className="text-xs text-muted-foreground">Multiple mode · controlled</p>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setOpen(allOpen ? [] : SETTINGS.filter((s) => !s.disabled).map((s) => s.value))}
          >
            {allOpen ? <ChevronsDownUp /> : <ChevronsUpDown />}
            {allOpen ? "Collapse all" : "Expand all"}
          </Button>
        </div>
        <Toggles.Provider value={store}>
          <AccordionHeight items={SETTINGS} type="multiple" value={open} onValueChange={setOpen} />
        </Toggles.Provider>
        <p className="text-xs text-muted-foreground">Use ↑ ↓ Home End to move between sections.</p>
      </section>
    </div>
  )
}
