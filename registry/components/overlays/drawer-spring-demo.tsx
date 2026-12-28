"use client"

import * as React from "react"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import {
  BarChart3,
  ArrowRight,
  CalendarDays,
  CalendarClock,
  Check,
  Clock,
  Mail,
  MapPin,
  Menu,
  Phone,
  Scissors,
  Settings,
  UserPlus,
  Users,
  XCircle,
} from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { DrawerSpring } from "@/registry/components/overlays/drawer-spring"

const SNAPS = [0.55, 1]
const NAV = [
  { label: "Calendar", icon: CalendarDays },
  { label: "Clients", icon: Users },
  { label: "Services", icon: Scissors },
  { label: "Reports", icon: BarChart3 },
  { label: "Settings", icon: Settings },
]
const HISTORY = [
  { date: "Oct 3", service: "Cut & blow-dry", staff: "Maya Chen", price: "$72" },
  { date: "Aug 21", service: "Balayage & gloss", staff: "Maya Chen", price: "$185" },
  { date: "Jul 2", service: "Gloss refresh", staff: "Leo Park", price: "$58" },
  { date: "May 15", service: "Cut & blow-dry", staff: "Maya Chen", price: "$72" },
]

const DAYS = [
  { day: "Wed 15 Nov", note: "6 times open" },
  { day: "Thu 16 Nov", note: "2 times open" },
  { day: "Sat 18 Nov", note: "Afternoon only" },
]
const TIMES = ["9:00", "9:45", "10:30", "11:00", "11:45", "12:30", "1:15", "2:00", "2:45", "3:30", "4:15", "5:00"]
const STEPS = [
  { title: "Pick a day", description: "Maya Chen, 2 h 30 min" },
  { title: "Pick a time", description: "The sheet grows to fit each step" },
  { title: "Move this booking?", description: "Sofia gets a text with the new time" },
]

export default function DrawerSpringDemo() {
  const reduce = useReducedMotion() ?? false
  const [move, setMove] = React.useState(false)
  const [step, setStep] = React.useState(0)
  const [dir, setDir] = React.useState(1)
  const [day, setDay] = React.useState(DAYS[0]!.day)
  const [time, setTime] = React.useState("11:00")
  const [sheet, setSheet] = React.useState(false)
  const [snap, setSnap] = React.useState(0)
  const [form, setForm] = React.useState(false)
  const [nav, setNav] = React.useState(false)
  const [section, setSection] = React.useState("Calendar")
  const [status, setStatus] = React.useState("Confirmed")
  const [clients, setClients] = React.useState<string[]>(["Sofia Martinez"])
  const [name, setName] = React.useState("")

  const saveClient = (e: React.FormEvent) => {
    e.preventDefault()
    setClients((c) => [name.trim() || "New client", ...c].slice(0, 4))
    setName("")
    setForm(false)
  }

  return (
    <div className="w-full max-w-xl">
      <div data-drawer-wrapper className="flex w-full flex-col items-center gap-6 bg-background py-2">
      <div className="flex flex-wrap justify-center gap-2">
        <Button onClick={() => setSheet(true)}>
          <CalendarClock /> Booking details
        </Button>
        <Button
          variant="outline"
          onClick={() => {
            setStep(0)
            setMove(true)
          }}
        >
          <ArrowRight /> Reschedule
        </Button>
        <Button variant="outline" onClick={() => setForm(true)}>
          <UserPlus /> New client
        </Button>
        <Button variant="outline" onClick={() => setNav(true)}>
          <Menu /> Menu
        </Button>
      </div>

      <div className="grid w-full gap-2 rounded-xl bg-card p-4 text-sm shadow-[var(--pc-e2)] sm:grid-cols-3">
        <div>
          <div className="text-xs text-muted-foreground">Booking</div>
          <div className="font-medium">{status}</div>
        </div>
        <div>
          <div className="text-xs text-muted-foreground">Section</div>
          <div className="font-medium">{section}</div>
        </div>
        <div className="min-w-0">
          <div className="text-xs text-muted-foreground">Latest client</div>
          <div className="truncate font-medium">{clients[0]}</div>
        </div>
      </div>
      <p className="text-center text-xs text-muted-foreground">Drag the handle: flick up for full height, flick down to close.</p>
      </div>

      <DrawerSpring
        open={move}
        onOpenChange={setMove}
        animateHeight
        scaleBackground
        title={STEPS[step]!.title}
        description={STEPS[step]!.description}
        footer={
          <div className="flex gap-2">
            {step > 0 && (
              <Button
                variant="outline"
                className="flex-1"
                onClick={() => {
                  setDir(-1)
                  setStep((s) => s - 1)
                }}
              >
                Back
              </Button>
            )}
            <Button
              className="flex-1"
              onClick={() => {
                if (step === 2) {
                  setStatus(`Moved to ${day}, ${time}`)
                  setMove(false)
                  return
                }
                setDir(1)
                setStep((s) => s + 1)
              }}
            >
              {step === 2 && <Check />} {step === 2 ? "Move booking" : "Continue"}
            </Button>
          </div>
        }
      >
        <AnimatePresence mode="popLayout" initial={false} custom={dir}>
          <motion.div
            key={step}
            custom={dir}
            variants={{
              enter: (d: number) => (reduce ? { opacity: 0 } : { opacity: 0, x: d * 24, filter: "blur(4px)" }),
              rest: { opacity: 1, x: 0, filter: "blur(0px)" },
              leave: (d: number) => (reduce ? { opacity: 0 } : { opacity: 0, x: d * -24, filter: "blur(4px)" }),
            }}
            initial="enter"
            animate="rest"
            exit="leave"
            transition={{ duration: reduce ? 0 : 0.22 }}
          >
            {step === 0 && (
              <div className="grid gap-2 p-px">
                {DAYS.map((d) => (
                  <button
                    key={d.day}
                    type="button"
                    aria-pressed={day === d.day}
                    onClick={() => setDay(d.day)}
                    className="pc-press pc-press-soft flex items-center justify-between rounded-xl px-3.5 py-3 text-start text-sm shadow-[var(--pc-e1)] outline-none focus-visible:ring-3 focus-visible:ring-ring/50 aria-pressed:bg-primary aria-pressed:text-primary-foreground"
                  >
                    <span className="font-medium">{d.day}</span>
                    <span className="text-xs opacity-70">{d.note}</span>
                  </button>
                ))}
              </div>
            )}
            {step === 1 && (
              <div className="grid grid-cols-3 gap-2 p-px sm:grid-cols-4">
                {TIMES.map((t) => (
                  <button
                    key={t}
                    type="button"
                    aria-pressed={time === t}
                    onClick={() => setTime(t)}
                    className="pc-press rounded-lg py-2.5 text-sm tabular-nums shadow-[var(--pc-e1)] outline-none focus-visible:ring-3 focus-visible:ring-ring/50 aria-pressed:bg-primary aria-pressed:text-primary-foreground"
                  >
                    {t}
                  </button>
                ))}
              </div>
            )}
            {step === 2 && (
              <div className="rounded-xl bg-muted/60 p-3.5 text-sm">
                <div className="font-medium">
                  {day}, {time}
                </div>
                <div className="text-muted-foreground">was Tue 14 Nov, 2:30 PM</div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </DrawerSpring>

      <DrawerSpring
        open={sheet}
        onOpenChange={setSheet}
        scaleBackground
        snapPoints={SNAPS}
        onSnapChange={setSnap}
        title="Sofia Martinez"
        description={`Balayage & gloss · Tue 14 Nov, 2:30 PM · ${snap === 1 ? "full" : "half"} height`}
      >
        <div className="space-y-5">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant={status === "Cancelled" ? "destructive" : "secondary"}>{status}</Badge>
            <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
              <Clock className="size-3.5" /> 2 h 30 min with Maya Chen
            </span>
          </div>
          <div className="flex gap-2">
            <Button
              variant="outline"
              className="flex-1"
              onClick={() => {
                setStatus("Moved to Wed 15 Nov, 11:00 AM")
                setSheet(false)
              }}
            >
              <CalendarClock /> Reschedule
            </Button>
            <Button
              variant="destructive"
              className="flex-1 text-red-700 dark:text-destructive"
              onClick={() => {
                setStatus("Cancelled")
                setSheet(false)
              }}
            >
              <XCircle /> Cancel
            </Button>
          </div>
          <div className="overflow-hidden rounded-xl shadow-[var(--pc-e1)]">
            {[
              ["Balayage & gloss", "$185.00"],
              ["Olaplex treatment", "$35.00"],
              ["Deposit paid", "−$50.00"],
            ].map(([label, price]) => (
              <div key={label} className="flex justify-between border-b px-3 py-2.5 text-sm last:border-b-0">
                <span>{label}</span>
                <span className="tabular-nums">{price}</span>
              </div>
            ))}
            <div className="flex justify-between bg-muted/50 px-3 py-2.5 text-sm font-medium">
              <span>Due at checkout</span>
              <span className="tabular-nums">$170.00</span>
            </div>
          </div>
          <div className="space-y-2 text-sm">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Phone className="size-4" /> +1 (415) 555-0142
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <MapPin className="size-4" /> Studio 2, Hayes Valley
            </div>
          </div>
          <div>
            <div className="mb-1.5 text-sm font-medium">Notes</div>
            <p className="rounded-xl bg-muted/60 p-3 text-sm text-foreground/70">
              Prefers a cooler tone than last time. Sensitive scalp, use the low-ammonia lightener. Takes oat milk.
            </p>
          </div>
          <div>
            <div className="mb-1.5 text-sm font-medium">Visit history</div>
            <div className="divide-y rounded-xl border">
              {HISTORY.map((h) => (
                <div key={h.date} className="flex items-center justify-between gap-3 px-3 py-2.5 text-sm">
                  <div className="min-w-0">
                    <div className="truncate">{h.service}</div>
                    <div className="text-xs text-muted-foreground">
                      {h.date} · {h.staff}
                    </div>
                  </div>
                  <span className="tabular-nums text-muted-foreground">{h.price}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </DrawerSpring>

      <DrawerSpring
        side="right"
        open={form}
        onOpenChange={setForm}
        title="New client"
        description="They get a welcome email with your booking link."
        footer={
          <div className="flex gap-2">
            <Button variant="outline" className="flex-1" onClick={() => setForm(false)}>
              Cancel
            </Button>
            <Button type="submit" form="pc-drawer-client" className="flex-1">
              Save client
            </Button>
          </div>
        }
      >
        <form id="pc-drawer-client" onSubmit={saveClient} className="space-y-4 pt-1">
          <div className="space-y-1.5">
            <Label htmlFor="pc-dc-name">Full name</Label>
            <Input id="pc-dc-name" data-autofocus value={name} onChange={(e) => setName(e.target.value)} placeholder="Grace Okafor" />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="pc-dc-email">
              <Mail className="size-3.5 text-muted-foreground" /> Email
            </Label>
            <Input id="pc-dc-email" type="email" placeholder="grace@example.com" />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="pc-dc-phone">
              <Phone className="size-3.5 text-muted-foreground" /> Phone
            </Label>
            <Input id="pc-dc-phone" type="tel" placeholder="+1 (415) 555-0199" />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="pc-dc-notes">Notes</Label>
            <Textarea id="pc-dc-notes" placeholder="Allergies, preferred stylist, how they found you…" />
          </div>
        </form>
      </DrawerSpring>

      <DrawerSpring side="left" open={nav} onOpenChange={setNav} title="Glow Studio" description="Hayes Valley">
        <nav className="-mx-2 flex flex-col gap-0.5">
          {NAV.map(({ label, icon: Icon }) => (
            <button
              key={label}
              type="button"
              aria-current={section === label ? "page" : undefined}
              onClick={() => {
                setSection(label)
                setNav(false)
              }}
              className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-muted-foreground transition-colors outline-none hover:bg-muted hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 aria-[current=page]:bg-muted aria-[current=page]:font-medium aria-[current=page]:text-foreground"
            >
              <Icon className="size-4" /> {label}
            </button>
          ))}
        </nav>
      </DrawerSpring>
    </div>
  )
}
