"use client"

import * as React from "react"
import {
  Bell,
  CalendarClock,
  CalendarPlus,
  Copy,
  CreditCard,
  Ellipsis,
  LogOut,
  Pencil,
  SlidersHorizontal,
  User,
  UserX,
  Users,
  XCircle,
} from "lucide-react"
import { Badge } from "@/components/ui/badge"
import {
  DropdownStagger,
  DropdownStaggerCheckboxItem,
  DropdownStaggerItem,
  DropdownStaggerLabel,
  DropdownStaggerRadioGroup,
  DropdownStaggerRadioItem,
  DropdownStaggerSeparator,
  DropdownStaggerSub,
} from "@/registry/components/overlays/dropdown-stagger"

type Booking = { id: number; client: string; service: string; time: string; day?: string; minutes: number; price: number; status: string }

const DAY_OFFSET: Record<string, number> = { Today: 0, Tomorrow: 1440, Fri: 2880 }

function parseSlot(slot: string) {
  const [day, clock, ampm] = slot.split(" ")
  const [h, m] = clock.split(":").map(Number)
  const minutes = DAY_OFFSET[day] + ((h % 12) + (ampm === "PM" ? 12 : 0)) * 60 + m
  return { time: `${clock} ${ampm}`, day: day === "Today" ? undefined : day, minutes }
}

const INITIAL: Booking[] = [
  { id: 1, client: "Sofia Martinez", service: "Balayage & gloss", time: "2:30 PM", minutes: 870, price: 185, status: "Confirmed" },
  { id: 2, client: "Daniel Kim", service: "Skin fade", time: "11:00 AM", minutes: 660, price: 42, status: "Confirmed" },
  { id: 3, client: "Priya Patel", service: "Gel manicure", time: "4:15 PM", minutes: 975, price: 48, status: "Deposit due" },
]

const TONE: Record<string, string> = {
  Confirmed: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400",
  "Deposit due": "bg-amber-500/10 text-amber-700 dark:text-amber-400",
  "Reminder sent": "bg-sky-500/10 text-sky-700 dark:text-sky-400",
  "No-show": "bg-muted text-foreground/75",
  Cancelled: "bg-destructive/10 text-destructive",
}

export default function DropdownStaggerDemo() {
  const [bookings, setBookings] = React.useState(INITIAL)
  const [showCancelled, setShowCancelled] = React.useState(true)
  const [compact, setCompact] = React.useState(false)
  const [showPrices, setShowPrices] = React.useState(true)
  const [sort, setSort] = React.useState("time")
  const [log, setLog] = React.useState("Open a menu with a click or with ↓ on the focused button.")

  const update = (id: number, patch: Partial<Booking>, message: string) => {
    setBookings((all) => all.map((b) => (b.id === id ? { ...b, ...patch } : b)))
    setLog(message)
  }

  const rows = bookings
    .filter((b) => showCancelled || b.status !== "Cancelled")
    .sort((a, b) => (sort === "time" ? a.minutes - b.minutes : sort === "client" ? a.client.localeCompare(b.client) : b.price - a.price))

  return (
    <div className="w-full max-w-xl pb-44">
      <div className="rounded-2xl border bg-card shadow-xs">
        <div className="flex items-center justify-between gap-2 border-b p-3">
          <DropdownStagger stagger trigger={<><SlidersHorizontal /> View</>}>
            <DropdownStaggerLabel>Show</DropdownStaggerLabel>
            <DropdownStaggerCheckboxItem checked={showCancelled} onCheckedChange={setShowCancelled}>
              Cancelled bookings
            </DropdownStaggerCheckboxItem>
            <DropdownStaggerCheckboxItem checked={showPrices} onCheckedChange={setShowPrices}>
              Prices
            </DropdownStaggerCheckboxItem>
            <DropdownStaggerCheckboxItem checked={compact} onCheckedChange={setCompact}>
              Compact rows
            </DropdownStaggerCheckboxItem>
            <DropdownStaggerSeparator />
            <DropdownStaggerLabel>Sort by</DropdownStaggerLabel>
            <DropdownStaggerRadioGroup value={sort} onValueChange={setSort}>
              <DropdownStaggerRadioItem value="time">Start time</DropdownStaggerRadioItem>
              <DropdownStaggerRadioItem value="client">Client name</DropdownStaggerRadioItem>
              <DropdownStaggerRadioItem value="price">Highest value</DropdownStaggerRadioItem>
            </DropdownStaggerRadioGroup>
          </DropdownStagger>

          <DropdownStagger
            align="end"
            triggerLabel="Account"
            triggerClassName="size-9 overflow-hidden rounded-full border-transparent p-0"
            trigger={<span className="grid size-full place-items-center rounded-full bg-gradient-to-br from-violet-500 to-sky-400 text-xs font-semibold text-white">GO</span>}
          >
            <DropdownStaggerLabel>
              <span className="block text-sm font-medium text-foreground">Grace Okafor</span>
              grace@glowstudio.co
            </DropdownStaggerLabel>
            <DropdownStaggerSeparator />
            <DropdownStaggerItem icon={<User />} onSelect={() => setLog("Opened your profile.")}>
              Profile
            </DropdownStaggerItem>
            <DropdownStaggerItem icon={<CreditCard />} onSelect={() => setLog("Opened billing: Pro plan, renews Dec 1.")}>
              Billing
            </DropdownStaggerItem>
            <DropdownStaggerItem icon={<Users />} shortcut="⌘T" onSelect={() => setLog("Opened team settings (6 seats).")}>
              Team
            </DropdownStaggerItem>
            <DropdownStaggerSeparator />
            <DropdownStaggerItem icon={<LogOut />} onSelect={() => setLog("Signed out (demo).")}>
              Sign out
            </DropdownStaggerItem>
          </DropdownStagger>
        </div>

        <ul className="divide-y">
          {rows.map((b) => (
            <li key={b.id} className={`flex items-center gap-3 px-3 ${compact ? "py-2" : "py-3.5"}`}>
              <div className="w-16 shrink-0 text-sm font-medium tabular-nums">
                {b.time}
                {b.day && <div className="text-[11px] font-normal text-muted-foreground">{b.day}</div>}
              </div>
              <div className="min-w-0 flex-1">
                <div className={`truncate text-sm font-medium ${b.status === "Cancelled" ? "text-muted-foreground line-through" : ""}`}>{b.client}</div>
                {!compact && (
                  <div className="truncate text-xs text-muted-foreground">
                    {b.service}
                    {showPrices && ` · $${b.price}`}
                  </div>
                )}
              </div>
              <Badge className={`hidden sm:inline-flex ${TONE[b.status]}`}>{b.status}</Badge>
              <DropdownStagger
                align="end"
                triggerLabel={`Actions for ${b.client}`}
                triggerClassName="size-8 border-transparent bg-transparent px-0 shadow-none"
                trigger={<Ellipsis />}
              >
                <DropdownStaggerItem icon={<Pencil />} shortcut="E" onSelect={() => setLog(`Editing ${b.client}'s booking.`)}>
                  Edit booking
                </DropdownStaggerItem>
                <DropdownStaggerSub icon={<CalendarClock />} label="Reschedule">
                  {["Today 5:45 PM", "Tomorrow 10:00 AM", "Tomorrow 1:30 PM", "Fri 9:15 AM"].map((slot) => (
                    <DropdownStaggerItem
                      key={slot}
                      onSelect={() => update(b.id, { ...parseSlot(slot), status: "Confirmed" }, `Moved ${b.client} to ${slot}.`)}
                    >
                      {slot}
                    </DropdownStaggerItem>
                  ))}
                  <DropdownStaggerSeparator />
                  <DropdownStaggerItem icon={<CalendarPlus />} onSelect={() => setLog("Opened the calendar picker.")}>
                    Pick a date…
                  </DropdownStaggerItem>
                </DropdownStaggerSub>
                <DropdownStaggerItem icon={<Bell />} shortcut="⌘R" onSelect={() => update(b.id, { status: "Reminder sent" }, `SMS reminder sent to ${b.client}.`)}>
                  Send reminder
                </DropdownStaggerItem>
                <DropdownStaggerItem icon={<Copy />} onSelect={() => setLog(`Copied booking link for ${b.client}.`)}>
                  Copy link
                </DropdownStaggerItem>
                <DropdownStaggerItem icon={<UserX />} onSelect={() => update(b.id, { status: "No-show" }, `${b.client} marked as no-show.`)}>
                  Mark no-show
                </DropdownStaggerItem>
                <DropdownStaggerSeparator />
                <DropdownStaggerItem
                  icon={<XCircle />}
                  variant="destructive"
                  disabled={b.status === "Cancelled"}
                  onSelect={() => update(b.id, { status: "Cancelled" }, `Cancelled ${b.client}'s ${b.service.toLowerCase()}.`)}
                >
                  Cancel booking
                </DropdownStaggerItem>
              </DropdownStagger>
            </li>
          ))}
          {rows.length === 0 && <li className="p-4 text-center text-sm text-muted-foreground">No bookings to show.</li>}
        </ul>
        <div className="flex items-center justify-between gap-3 border-t px-3 py-2.5">
          <p role="status" className="min-w-0 truncate text-xs text-muted-foreground">
            {log}
          </p>
          <button
            type="button"
            onClick={() => {
              setBookings(INITIAL)
              setLog("Bookings reset.")
            }}
            className="shrink-0 rounded text-xs font-medium text-muted-foreground outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  )
}
