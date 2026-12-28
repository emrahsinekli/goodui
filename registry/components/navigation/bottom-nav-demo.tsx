"use client"

import * as React from "react"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import { CalendarDays, Home, Inbox, MessageSquare, Plus, User, Users } from "lucide-react"
import { Button } from "@/components/ui/button"
import { BottomNav } from "@/registry/components/navigation/bottom-nav"
import { SegmentedControl } from "@/registry/components/navigation/segmented-control"
import { cn } from "@/lib/utils"

type Appt = { id: number; time: string; client: string; service: string; isNew?: boolean }

const START: Appt[] = [
  { id: 1, time: "09:30", client: "Maya Chen", service: "Balayage & toner" },
  { id: 2, time: "11:00", client: "Jonas Weber", service: "Men's cut" },
  { id: 3, time: "14:15", client: "Priya Nair", service: "Gel manicure" },
]

const WALK_INS = [
  { time: "15:30", client: "Walk-in · Elif Y.", service: "Blow-dry" },
  { time: "16:15", client: "Walk-in · Tom B.", service: "Beard trim" },
  { time: "17:00", client: "Walk-in · Aisha R.", service: "Brow shape" },
]

const MESSAGES = [
  { from: "Maya Chen", text: "Can I move Thursday to 11:00?" },
  { from: "Jonas Weber", text: "Running 5 min late, sorry!" },
  { from: "Priya Nair", text: "Thank you, nails look amazing 💅" },
  { from: "Lucas Martin", text: "Do you have anything Saturday?" },
]

function Row({ title, sub, right, highlight }: { title: string; sub: string; right?: string; highlight?: boolean }) {
  return (
    <div className={cn("flex items-center gap-3 rounded-lg border bg-card px-3 py-2.5 transition-colors", highlight && "border-primary/40 bg-primary/5")}>
      <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-muted text-[11px] font-semibold">
        {title
          .replace("Walk-in · ", "")
          .split(" ")
          .map((p) => p[0])
          .join("")
          .slice(0, 2)}
      </span>
      <div className="min-w-0 flex-1">
        <div className="truncate text-sm font-medium">{title}</div>
        <div className="truncate text-xs text-muted-foreground">{sub}</div>
      </div>
      {right && <span className="text-xs font-medium text-muted-foreground tabular-nums">{right}</span>}
    </div>
  )
}

export default function BottomNavDemo() {
  const reduce = useReducedMotion() ?? false
  const [mode, setMode] = React.useState<"pill" | "expand" | "center">("pill")
  const [tab, setTab] = React.useState("today")
  const [appts, setAppts] = React.useState(START)
  const [unread, setUnread] = React.useState(2)
  const [walkIn, setWalkIn] = React.useState(0)

  const select = (v: string) => {
    setTab(v)
    if (v === "inbox") setUnread(0)
  }

  const addWalkIn = () => {
    const w = WALK_INS[walkIn % WALK_INS.length]
    setWalkIn((n) => n + 1)
    setAppts((a) => [...a.map((x) => ({ ...x, isNew: false })), { id: 100 + walkIn, ...w, isNew: true }])
    setTab("today")
  }

  const items = [
    { value: "today", label: "Today", icon: Home },
    { value: "calendar", label: "Calendar", icon: CalendarDays },
    { value: "clients", label: "Clients", icon: Users },
    { value: "inbox", label: "Inbox", icon: Inbox, badge: unread },
    ...(mode === "center" ? [] : [{ value: "profile", label: "Profile", icon: User }]),
  ]

  const screens: Record<string, { title: string; body: React.ReactNode }> = {
    today: {
      title: "Today",
      body: (
        <div className="flex flex-col gap-2">
          {appts.map((a) => (
            <Row key={a.id} title={a.client} sub={a.service} right={a.time} highlight={a.isNew} />
          ))}
        </div>
      ),
    },
    calendar: {
      title: "November",
      body: (
        <div className="grid grid-cols-7 gap-1 text-center text-[11px] tabular-nums">
          {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => (
            <span key={i} className="text-muted-foreground">
              {d}
            </span>
          ))}
          {Array.from({ length: 30 }).map((_, i) => (
            <span key={i} className={cn("rounded-md py-1.5", i === 5 ? "bg-primary text-primary-foreground" : [2, 9, 12, 19, 23].includes(i) ? "bg-muted font-medium" : "")}>
              {i + 1}
            </span>
          ))}
        </div>
      ),
    },
    clients: {
      title: "Clients",
      body: (
        <div className="flex flex-col gap-2">
          <Row title="Maya Chen" sub="12 visits · last 2 weeks ago" right="VIP" />
          <Row title="Jonas Weber" sub="4 visits · last 1 month ago" />
          <Row title="Priya Nair" sub="7 visits · last 3 days ago" />
        </div>
      ),
    },
    inbox: {
      title: "Inbox",
      body: (
        <div className="flex flex-col gap-2">
          {MESSAGES.map((m) => (
            <Row key={m.from} title={m.from} sub={m.text} />
          ))}
        </div>
      ),
    },
    profile: {
      title: "Profile",
      body: (
        <div className="flex flex-col items-center gap-2 pt-4 text-center">
          <span className="flex size-16 items-center justify-center rounded-full bg-muted text-lg font-semibold">LS</span>
          <div className="text-sm font-semibold">Lena Schmidt</div>
          <div className="text-xs text-muted-foreground">Senior stylist · Studio Kingsland</div>
        </div>
      ),
    },
  }
  const screen = screens[tab] ?? screens.today

  return (
    <div className="flex w-full max-w-md flex-col items-center gap-4">
      <div className="flex flex-wrap items-center justify-center gap-2">
        <SegmentedControl
          aria-label="Bottom nav style"
          size="sm"
          value={mode}
          onValueChange={(v) => {
            setMode(v as typeof mode)
            if (v === "center" && tab === "profile") setTab("today")
          }}
          options={[
            { value: "pill", label: "Pill" },
            { value: "expand", label: "Expand" },
            { value: "center", label: "Center action" },
          ]}
        />
        <Button variant="outline" size="sm" onClick={() => setUnread((u) => u + 1)}>
          <MessageSquare /> New message
        </Button>
      </div>

      <div className="relative flex h-[500px] w-full max-w-[340px] flex-col overflow-hidden rounded-[2rem] border-[6px] border-foreground/10 bg-background shadow-xl">
        <div className="flex items-center justify-between px-5 pt-3 pb-1 text-[11px] font-semibold tabular-nums">
          <span>9:41</span>
          <span className="h-1.5 w-14 rounded-full bg-foreground/15" />
          <span>100%</span>
        </div>
        <div className="flex-1 overflow-y-auto px-4 pt-2 pb-4">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={tab}
              initial={{ opacity: 0, y: reduce ? 0 : 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: reduce ? 0 : -4 }}
              transition={{ duration: reduce ? 0 : 0.16 }}
            >
              <h3 className="mb-3 text-lg font-semibold tracking-tight">{screen.title}</h3>
              {screen.body}
            </motion.div>
          </AnimatePresence>
        </div>
        <BottomNav
          aria-label="Salon app"
          variant={mode === "expand" ? "expand" : "pill"}
          value={tab}
          onValueChange={select}
          items={items}
          centerAction={mode === "center" ? { label: "New booking", icon: Plus, onClick: addWalkIn } : undefined}
        />
      </div>
    </div>
  )
}
