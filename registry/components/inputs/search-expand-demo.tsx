"use client"

import * as React from "react"
import { Bell, CalendarDays, X } from "lucide-react"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { SearchExpand } from "@/registry/components/inputs/search-expand"

const BOOKINGS = [
  { client: "Maya Chen", service: "Deep clean", time: "Tue 9:00", area: "Brooklyn" },
  { client: "Leo Park", service: "Move-out clean", time: "Tue 13:30", area: "Queens" },
  { client: "Ana Ruiz", service: "Window washing", time: "Wed 10:00", area: "Brooklyn" },
  { client: "Sam Okafor", service: "Deep clean", time: "Thu 8:30", area: "Manhattan" },
  { client: "Iris Novak", service: "Carpet shampoo", time: "Fri 15:00", area: "Queens" },
]

export default function SearchExpandDemo() {
  const [query, setQuery] = React.useState("")
  const [applied, setApplied] = React.useState("")
  const [recent, setRecent] = React.useState(["Deep clean", "Maya Chen", "Brooklyn", "Window washing"])
  const [notes, setNotes] = React.useState(2)

  const submit = (q: string) => {
    setApplied(q)
    setRecent((r) => [q, ...r.filter((x) => x.toLowerCase() !== q.toLowerCase())].slice(0, 6))
  }

  const term = applied.toLowerCase()
  const rows = BOOKINGS.filter((b) => !term || Object.values(b).some((v) => v.toLowerCase().includes(term)))

  return (
    <div className="w-full max-w-xl rounded-xl border bg-card shadow-sm">
      <div className="flex items-center gap-2 border-b px-3 py-2 sm:px-4">
        <CalendarDays className="size-4 shrink-0 text-muted-foreground" />
        <span className="mr-auto truncate text-sm font-semibold">Bookings</span>
        <SearchExpand
          value={query}
          onValueChange={(v) => {
            setQuery(v)
            if (!v) setApplied("")
          }}
          onSubmit={submit}
          recent={recent}
          onClearRecent={() => setRecent([])}
          placeholder="Search bookings…"
          expandedWidth={240}
          align="end"
        />
        <Button variant="ghost" size="icon" aria-label={`Notifications (${notes} unread)`} className="relative shrink-0" onClick={() => setNotes(0)}>
          <Bell />
          {notes > 0 && <span className="absolute top-1.5 right-1.5 size-1.5 rounded-full bg-rose-500" />}
        </Button>
        <Avatar className="hidden size-7 sm:flex">
          <AvatarFallback className="text-[10px]">BC</AvatarFallback>
        </Avatar>
      </div>
      <div className="px-3 py-2 text-xs text-muted-foreground sm:px-4">
        {applied ? (
          <>
            {rows.length} result{rows.length === 1 ? "" : "s"} for <span className="font-medium text-foreground">“{applied}”</span>
          </>
        ) : (
          <>
            Click the search icon or press <kbd className="rounded border bg-muted px-1 font-mono">/</kbd>
          </>
        )}
      </div>
      <ul className="divide-y">
        {rows.map((b) => (
          <li key={b.client} className="flex items-center gap-3 px-3 py-2.5 text-sm sm:px-4">
            <span className="w-16 shrink-0 text-xs text-muted-foreground tabular-nums">{b.time}</span>
            <span className="min-w-0 flex-1 truncate font-medium">{b.client}</span>
            <span className="hidden truncate text-muted-foreground sm:block">{b.service}</span>
            <span className="shrink-0 rounded-full bg-muted px-2 py-0.5 text-xs">{b.area}</span>
          </li>
        ))}
        {rows.length === 0 && (
          <li className="flex items-center justify-between gap-2 px-4 py-4 text-sm text-muted-foreground">
            No bookings match.
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setQuery("")
                setApplied("")
              }}
            >
              <X /> Clear search
            </Button>
          </li>
        )}
      </ul>
    </div>
  )
}
