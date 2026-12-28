"use client"

import * as React from "react"
import { AnimatePresence, motion } from "motion/react"
import { Bell, CalendarDays, CalendarPlus, Clock, LayoutDashboard, MessageSquare, Receipt, Settings, Users } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Dock, type DockItem } from "@/registry/components/navigation/dock"
import { SegmentedControl } from "@/registry/components/navigation/segmented-control"

const APPS = {
  dashboard: { label: "Dashboard", icon: LayoutDashboard, line: "Today: 14 bookings · $1,840 revenue · 2 no-shows" },
  calendar: { label: "Calendar", icon: CalendarDays, line: "Thu 6 Nov · Lena is fully booked from 10:00" },
  clients: { label: "Clients", icon: Users, line: "1,284 clients · 38 new this month" },
  messages: { label: "Messages", icon: MessageSquare, line: "Maya Chen: Can I move Thursday to 11:00?" },
  invoices: { label: "Invoices", icon: Receipt, line: "INV-2041 overdue by 3 days · $240" },
  settings: { label: "Settings", icon: Settings, line: "Booking page · Reminders · Payments" },
} as const
type AppId = keyof typeof APPS

const TILES: Record<AppId, string> = {
  dashboard: "from-sky-400 to-blue-600 text-white dark:from-sky-400 dark:to-blue-600",
  calendar: "from-rose-400 to-rose-600 text-white dark:from-rose-400 dark:to-rose-600",
  clients: "from-emerald-400 to-emerald-600 text-white dark:from-emerald-400 dark:to-emerald-600",
  messages: "from-violet-400 to-violet-600 text-white dark:from-violet-400 dark:to-violet-600",
  invoices: "from-amber-300 to-orange-500 text-white dark:from-amber-300 dark:to-orange-500",
  settings: "from-zinc-400 to-zinc-600 text-white dark:from-zinc-500 dark:to-zinc-700",
}

const LEVELS = { off: 0, subtle: 14, strong: 30 }

export default function DockDemo() {
  const [open, setOpen] = React.useState<AppId>("dashboard")
  const [running, setRunning] = React.useState<Set<AppId>>(() => new Set<AppId>(["dashboard", "calendar"]))
  const [unread, setUnread] = React.useState(3)
  const [level, setLevel] = React.useState<keyof typeof LEVELS>("strong")
  const [action, setAction] = React.useState("Hover the docks, or Tab in and use the arrow keys.")

  const launch = (id: AppId) => {
    setOpen(id)
    setRunning((r) => new Set(r).add(id))
    if (id === "messages") setUnread(0)
  }

  const app = (id: AppId): DockItem => ({
    id,
    label: APPS[id].label,
    icon: APPS[id].icon,
    active: running.has(id),
    badge: id === "messages" ? unread : undefined,
    tileClassName: TILES[id],
    onClick: () => launch(id),
  })

  const size = 40
  const current = APPS[open]
  const CurrentIcon = current.icon

  return (
    <div className="flex w-full max-w-xl flex-col items-center gap-6">
      <div className="relative flex w-full flex-col justify-between gap-16 overflow-hidden rounded-2xl bg-linear-to-br from-sky-200 via-violet-200 to-rose-300 p-4 shadow-[var(--pc-e2)] dark:from-indigo-950 dark:via-violet-950 dark:to-slate-950">
      <span aria-hidden="true" className="absolute -start-10 -bottom-16 size-56 rounded-full bg-amber-300/70 blur-3xl dark:bg-fuchsia-600/40" />
      <span aria-hidden="true" className="absolute -end-8 -top-12 size-48 rounded-full bg-sky-400/60 blur-3xl dark:bg-sky-500/30" />
      <div className="relative w-full rounded-xl bg-card/85 p-4 text-card-foreground shadow-[var(--pc-e2)] backdrop-blur">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={open}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18 }}
            className="flex items-center gap-3"
          >
            <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-muted">
              <CurrentIcon className="size-4" />
            </span>
            <div className="min-w-0">
              <div className="text-sm font-semibold">{current.label}</div>
              <div className="truncate text-xs text-muted-foreground">{current.line}</div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <Dock
        aria-label="Apps"
        size={size}
        magnification={size + LEVELS[level]}
        items={[app("dashboard"), app("calendar"), app("clients"), app("messages"), app("invoices"), { id: "sep", separator: true }, app("settings")]}
      />
      </div>

      <div className="flex flex-wrap items-center justify-center gap-3">
        <SegmentedControl
          aria-label="Magnification"
          size="sm"
          value={level}
          onValueChange={(v) => setLevel(v as keyof typeof LEVELS)}
          options={[
            { value: "off", label: "No zoom" },
            { value: "subtle", label: "Subtle" },
            { value: "strong", label: "Strong" },
          ]}
        />
        <Button variant="outline" size="sm" onClick={() => setUnread((u) => u + 1)}>
          <MessageSquare /> Receive message
        </Button>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => {
            setRunning(new Set<AppId>([open]))
          }}
        >
          Quit others
        </Button>
      </div>

      <Dock
        aria-label="Quick actions"
        size={36}
        magnification={52}
        distance={110}
        className="rounded-full"
        items={[
          {
            id: "q-book",
            label: "New booking",
            icon: CalendarPlus,
            tileClassName: "rounded-full from-violet-500 to-violet-600 text-white dark:from-violet-500 dark:to-violet-600",
            onClick: () => setAction("New booking started for Thu 6 Nov."),
          },
          {
            id: "q-block",
            label: "Block time",
            icon: Clock,
            tileClassName: "rounded-full from-amber-400 to-amber-500 text-white dark:from-amber-400 dark:to-amber-500",
            onClick: () => setAction("Blocked 12:00–13:00 for lunch."),
          },
          {
            id: "q-remind",
            label: "Send reminders",
            icon: Bell,
            tileClassName: "rounded-full from-emerald-500 to-emerald-600 text-white dark:from-emerald-500 dark:to-emerald-600",
            onClick: () => setAction("Reminders sent to 6 clients booked tomorrow."),
          },
        ]}
      />
      <p aria-live="polite" className="-mt-2 text-center text-xs text-muted-foreground">
        {action}
      </p>
    </div>
  )
}
