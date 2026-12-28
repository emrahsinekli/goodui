"use client"

import * as React from "react"
import { Bell, CalendarDays, Clock, CreditCard, LayoutDashboard, Receipt, Shield, User, Users } from "lucide-react"
import { Button } from "@/registry/components/core/button"
import { Tabs, TabsContent, TabsList, TabsTrigger, type TabsVariant } from "@/registry/components/core/tabs"

const VARIANTS: TabsVariant[] = ["underline", "pill", "segmented", "enclosed", "soft", "vertical-line"]
const TONES = ["primary", "neutral", "success", "warning", "danger", "info"] as const

const BOOKINGS = {
  today: [
    { time: "09:30", name: "Maya Chen", service: "Balayage", status: "Confirmed" },
    { time: "11:00", name: "Jonas Weber", service: "Beard trim", status: "Confirmed" },
    { time: "14:30", name: "Aisha Khan", service: "Cut & style", status: "Deposit due" },
  ],
  week: [
    { time: "Tue", name: "Lena Park", service: "Color refresh", status: "Confirmed" },
    { time: "Thu", name: "Omar Diaz", service: "Skin fade", status: "Confirmed" },
  ],
  waitlist: [{ time: "Any", name: "Priya Shah", service: "Keratin", status: "Waiting" }],
}

export default function TabsDemo() {
  const [billing, setBilling] = React.useState("monthly")
  const [waiting, setWaiting] = React.useState(1)
  return (
    <div className="flex w-full max-w-4xl flex-col gap-8">
      <div className="grid gap-3 sm:grid-cols-2">
        {VARIANTS.map((v) => (
          <div key={v} className="flex min-w-0 flex-col gap-3 rounded-lg border bg-card p-4">
            <span className="font-mono text-[11px] text-muted-foreground">{v}</span>
            <Tabs
              variant={v}
              size="sm"
              defaultValue="week"
              items={[
                { value: "day", label: "Day" },
                { value: "week", label: "Week", count: v === "pill" || v === "soft" ? 8 : undefined },
                { value: "month", label: "Month" },
              ]}
              listLabel={`${v} example`}
            />
          </div>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-3">
        {TONES.map((t) => (
          <Tabs
            key={t}
            tone={t}
            variant="soft"
            size="sm"
            shape="pill"
            defaultValue="a"
            listLabel={`${t} tone`}
            items={[
              { value: "a", label: t },
              { value: "b", label: "Off" },
            ]}
          />
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-[1.25fr_1fr]">
        {/* Booking inbox: underline tabs, icons, counts and panels that slide in the direction of travel. */}
        <div className="min-w-0 rounded-xl border bg-card p-4">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-sm font-semibold">Appointments</span>
            <Button size="xs" variant="soft" tone="neutral" onClick={() => setWaiting((n) => n + 1)}>
              Add to waitlist
            </Button>
          </div>
          <Tabs defaultValue="today" shadow="glow" tone="info">
            <TabsList aria-label="Appointments">
              <TabsTrigger value="today" icon={<Clock />} count={3}>
                Today
              </TabsTrigger>
              <TabsTrigger value="week" icon={<CalendarDays />} count={2}>
                This week
              </TabsTrigger>
              <TabsTrigger value="waitlist" icon={<Users />} count={waiting}>
                Waitlist
              </TabsTrigger>
            </TabsList>
            {(Object.keys(BOOKINGS) as (keyof typeof BOOKINGS)[]).map((k) => (
              <TabsContent key={k} value={k}>
                <ul className="divide-y">
                  {BOOKINGS[k].map((b) => (
                    <li key={b.name} className="flex items-center gap-3 py-2.5 text-sm">
                      <span className="w-12 shrink-0 font-mono text-xs text-muted-foreground">{b.time}</span>
                      <span className="min-w-0 flex-1 truncate">
                        <span className="font-medium">{b.name}</span> <span className="text-muted-foreground">· {b.service}</span>
                      </span>
                      <span className={b.status === "Confirmed" ? "text-xs text-emerald-700 dark:text-emerald-400" : "text-xs text-amber-700 dark:text-amber-400"}>{b.status}</span>
                    </li>
                  ))}
                </ul>
              </TabsContent>
            ))}
          </Tabs>
        </div>

        {/* Pricing toggle: segmented tabs drive the price. */}
        <div className="flex min-w-0 flex-col items-start gap-4 rounded-xl border bg-card p-4">
          <Tabs
            variant="segmented"
            shape="pill"
            value={billing}
            onValueChange={setBilling}
            listLabel="Billing period"
            items={[
              { value: "monthly", label: "Monthly" },
              { value: "yearly", label: "Yearly", count: "-20%" },
            ]}
          />
          <div>
            <div className="text-3xl font-semibold tabular-nums">
              ${billing === "monthly" ? 29 : 23}
              <span className="text-sm font-normal text-muted-foreground"> /seat per month</span>
            </div>
            <p className="mt-1 text-sm text-muted-foreground">{billing === "monthly" ? "Billed monthly, cancel anytime." : "Billed $276 yearly per seat. Two months free."}</p>
          </div>
        </div>
      </div>

      {/* Settings: vertical-line tabs on the left, panels on the right. Stacks on phones. */}
      <div className="rounded-xl border bg-card p-4">
        <Tabs variant="vertical-line" defaultValue="profile" transition="fade" tone="primary">
          <TabsList aria-label="Settings">
            <TabsTrigger value="profile" icon={<User />}>
              Profile
            </TabsTrigger>
            <TabsTrigger value="notifications" icon={<Bell />} count={4}>
              Notifications
            </TabsTrigger>
            <TabsTrigger value="billing" icon={<CreditCard />}>
              Billing
            </TabsTrigger>
            <TabsTrigger value="security" icon={<Shield />}>
              Security
            </TabsTrigger>
            <TabsTrigger value="reports" icon={<LayoutDashboard />} disabled>
              Reports
            </TabsTrigger>
          </TabsList>
          <TabsContent value="profile" className="flex flex-col gap-1">
            <span className="text-sm font-semibold">Profile</span>
            <span className="text-sm text-muted-foreground">Your name and photo appear on booking confirmations sent to clients.</span>
          </TabsContent>
          <TabsContent value="notifications" className="flex flex-col gap-1">
            <span className="text-sm font-semibold">4 unread alerts</span>
            <span className="text-sm text-muted-foreground">Two cancellations, one reschedule and a new five-star review.</span>
          </TabsContent>
          <TabsContent value="billing" className="flex items-start gap-3">
            <Receipt className="mt-0.5 size-4 text-muted-foreground" />
            <div className="flex flex-col gap-1">
              <span className="text-sm font-semibold">Pro plan, 5 seats</span>
              <span className="text-sm text-muted-foreground">Next invoice $145 on Nov 30, Visa ending 4242.</span>
            </div>
          </TabsContent>
          <TabsContent value="security" className="flex flex-col gap-1">
            <span className="text-sm font-semibold">Two-factor is on</span>
            <span className="text-sm text-muted-foreground">Last sign-in from Berlin, Chrome on macOS, 2 hours ago.</span>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
