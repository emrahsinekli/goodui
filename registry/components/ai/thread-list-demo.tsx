"use client"

import * as React from "react"
import { Hand } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ThreadList, type Thread } from "@/registry/components/ai/thread-list"

// A fixed "now" keeps the groups and relative times identical on the server and the client.
const NOW = new Date("2026-11-03T15:30:00")
const h = (hours: number) => new Date(NOW.getTime() - hours * 3_600_000)

const THREADS: Thread[] = [
  { id: "t1", title: "Win-back SMS for overdue clients", preview: "Three drafts are in your Outbox.", updatedAt: h(0.4), unread: true },
  { id: "t2", title: "Weekly revenue recap", preview: "$4,280 across 38 appointments, up 12%.", updatedAt: h(3) },
  { id: "t3", title: "Deposit rule for Instagram bookings", preview: "Diff ready for review in lib/pricing.ts", updatedAt: h(5), pinned: true },
  { id: "t4", title: "No-show trend since reminders", preview: "Down 71% for reminded clients.", updatedAt: h(26) },
  { id: "t5", title: "Tuesday afternoon promo ideas", preview: "Three options, cheapest first.", updatedAt: h(30) },
  { id: "t6", title: "Overdue invoices (14+ days)", preview: "4 invoices, $640 outstanding.", updatedAt: h(4 * 24) },
  { id: "t7", title: "Rewrite the cancellation policy", preview: "Plain English version, 120 words.", updatedAt: h(6 * 24), pinned: true },
  { id: "t8", title: "Staff rota for December", preview: "Lena off 22–27 Dec, Sam covers Saturdays.", updatedAt: h(12 * 24) },
  { id: "t9", title: "Import clients from the old spreadsheet", preview: "214 imported, 3 duplicates merged.", updatedAt: h(40 * 24) },
]

export default function ThreadListDemo() {
  const [threads, setThreads] = React.useState(THREADS)
  const [value, setValue] = React.useState("t1")
  const [swipe, setSwipe] = React.useState(false)
  const counter = React.useRef(10)
  const current = threads.find((t) => t.id === value)

  return (
    <div className="flex w-full max-w-2xl flex-col gap-3">
      <div className="flex items-center gap-2">
        <p className="text-sm text-muted-foreground">Hover a row for actions, double-click or F2 to rename.</p>
        <Button variant={swipe ? "secondary" : "outline"} size="sm" aria-pressed={swipe} className="ms-auto shrink-0" onClick={() => setSwipe((s) => !s)}>
          <Hand /> Swipe mode
        </Button>
      </div>
      <div className="grid overflow-hidden rounded-xl border bg-card text-card-foreground sm:grid-cols-[280px_1fr]">
        <ThreadList
          className="max-h-[480px] overflow-y-auto border-b p-2 sm:border-e sm:border-b-0"
          threads={threads}
          value={value}
          onValueChange={(id) => {
            setValue(id)
            setThreads((t) => t.map((x) => (x.id === id ? { ...x, unread: false } : x)))
          }}
          now={NOW}
          swipe={swipe ? true : "auto"}
          onNew={() => {
            const id = `t${counter.current++}`
            setThreads((t) => [{ id, title: "New chat", preview: "Say hello to Aiko", updatedAt: NOW }, ...t])
            setValue(id)
          }}
          onPin={(id, pinned) => setThreads((t) => t.map((x) => (x.id === id ? { ...x, pinned } : x)))}
          onRename={(id, title) => setThreads((t) => t.map((x) => (x.id === id ? { ...x, title } : x)))}
          onDelete={(id) => setThreads((t) => t.filter((x) => x.id !== id))}
        />
        <div className="hidden min-h-[320px] flex-col p-5 sm:flex">
          {current ? (
            <>
              <h3 className="text-base font-semibold">{current.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{current.preview}</p>
              <p className="mt-auto text-xs text-muted-foreground">{current.pinned ? "Pinned" : "Not pinned"} · {threads.length} chats</p>
            </>
          ) : (
            <p className="text-sm text-muted-foreground">Pick a chat</p>
          )}
        </div>
      </div>
    </div>
  )
}
