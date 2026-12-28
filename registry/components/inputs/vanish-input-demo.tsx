"use client"

import * as React from "react"
import { AnimatePresence, motion } from "motion/react"
import { Clock, Sparkles, X } from "lucide-react"
import { VanishInput } from "@/registry/components/inputs/vanish-input"
import { spring } from "@/lib/goodui-motion"

const SEARCH_HINTS = ["Search “Maya Chen”", "Find invoice INV-2041", "Bookings next Tuesday", "Clients in Brooklyn", "Unpaid invoices over $500"]
const AI_HINTS = ["Move Friday’s 9am to Monday", "Who hasn’t booked in 60 days?", "Draft a reminder for tomorrow’s clients"]

export default function VanishInputDemo() {
  const [recent, setRecent] = React.useState<string[]>(["Deep clean Tuesday", "INV-2038"])
  const [query, setQuery] = React.useState("")
  const [asked, setAsked] = React.useState<string | null>(null)

  return (
    <div className="flex w-full max-w-lg flex-col gap-8">
      <div className="flex flex-col gap-3">
        <VanishInput
          placeholders={SEARCH_HINTS}
          label="Search clients, bookings and invoices"
          submitLabel="Search"
          value={query}
          onValueChange={setQuery}
          onSubmit={(v) => setRecent((r) => [v, ...r.filter((x) => x !== v)].slice(0, 5))}
        />
        <div className="flex min-h-8 flex-wrap items-center gap-1.5">
          <span className="mr-1 text-xs font-medium text-muted-foreground">Recent</span>
          <AnimatePresence initial={false} mode="popLayout">
            {recent.map((r) => (
              <motion.span
                key={r}
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={spring.ui}
                className="inline-flex items-center gap-1 rounded-full border bg-muted/50 py-0.5 pr-1 pl-2 text-xs"
              >
                <button type="button" className="inline-flex items-center gap-1 rounded-full outline-none focus-visible:ring-3 focus-visible:ring-ring/50" onClick={() => setQuery(r)}>
                  <Clock className="size-3 text-muted-foreground" /> {r}
                </button>
                <button
                  type="button"
                  aria-label={`Remove ${r}`}
                  onClick={() => setRecent((x) => x.filter((y) => y !== r))}
                  className="grid size-4 place-items-center rounded-full text-muted-foreground outline-none hover:bg-foreground/10 hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
                >
                  <X className="size-3" />
                </button>
              </motion.span>
            ))}
          </AnimatePresence>
        </div>
      </div>

      <div className="flex flex-col gap-3 rounded-2xl border bg-card p-3 shadow-sm">
        <div className="flex items-center gap-2 px-1 text-sm font-medium">
          <Sparkles className="size-4 text-violet-500" /> Scheduling assistant
        </div>
        <VanishInput
          placeholders={AI_HINTS}
          interval={3600}
          label="Ask the scheduling assistant"
          submitLabel="Ask"
          className="h-11 rounded-xl"
          onSubmit={setAsked}
        />
        <p className="min-h-5 px-1 text-xs text-muted-foreground" aria-live="polite">
          {asked ? (
            <>
              Working on: <span className="font-medium text-foreground">{asked}</span>
            </>
          ) : (
            "Type a request and press Enter."
          )}
        </p>
      </div>
    </div>
  )
}
