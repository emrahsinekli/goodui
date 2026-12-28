"use client"

import * as React from "react"
import {
  Bell,
  CalendarDays,
  CalendarPlus,
  Clock,
  LayoutDashboard,
  Receipt,
  Settings,
  UserPlus,
  UserRound,
  Users,
} from "lucide-react"
import { CommandPaletteMorph, type CommandPaletteItem } from "@/registry/components/navigation/command-palette-morph"

function ClientCard({ name, visits, last, spend, note }: { name: string; visits: number; last: string; spend: string; note: string }) {
  return (
    <div className="flex flex-col gap-3 text-sm">
      <div className="flex items-center gap-3">
        <span className="grid size-10 place-items-center rounded-full bg-primary text-xs font-semibold text-primary-foreground">
          {name
            .split(" ")
            .map((p) => p[0])
            .join("")}
        </span>
        <div className="min-w-0">
          <div className="truncate font-medium">{name}</div>
          <div className="text-xs text-muted-foreground">{visits} visits</div>
        </div>
      </div>
      <dl className="grid grid-cols-2 gap-2 text-xs">
        <div className="rounded-lg bg-muted/60 p-2.5">
          <dt className="text-muted-foreground">Last visit</dt>
          <dd className="font-medium">{last}</dd>
        </div>
        <div className="rounded-lg bg-muted/60 p-2.5">
          <dt className="text-muted-foreground">Lifetime</dt>
          <dd className="font-medium tabular-nums">{spend}</dd>
        </div>
      </dl>
      <p className="text-xs leading-relaxed text-muted-foreground">{note}</p>
    </div>
  )
}

function InvoiceCard({ no, client, amount, status }: { no: string; client: string; amount: string; status: string }) {
  return (
    <div className="flex flex-col gap-1 text-sm">
      <div className="text-xs text-muted-foreground">{no}</div>
      <div className="font-heading text-2xl font-semibold tabular-nums">{amount}</div>
      <div className="text-muted-foreground">{client}</div>
      <div className="mt-2 w-fit rounded-full bg-muted px-2 py-0.5 text-xs font-medium">{status}</div>
    </div>
  )
}

const BASE: Omit<CommandPaletteItem, "onSelect">[] = [
  { id: "new-booking", label: "New booking", group: "Actions", icon: CalendarPlus, shortcut: ["N"] },
  { id: "block-time", label: "Block time on calendar", group: "Actions", icon: Clock, shortcut: ["B"] },
  { id: "add-client", label: "Add client", group: "Actions", icon: UserPlus, shortcut: ["C"] },
  { id: "reminders", label: "Send reminders for tomorrow", group: "Actions", icon: Bell, keywords: ["sms", "email", "notify"] },
  { id: "go-dashboard", label: "Dashboard", group: "Go to", icon: LayoutDashboard, shortcut: ["G", "D"] },
  { id: "go-calendar", label: "Calendar", group: "Go to", icon: CalendarDays, shortcut: ["G", "C"] },
  { id: "go-clients", label: "Clients", group: "Go to", icon: Users, shortcut: ["G", "L"] },
  { id: "go-invoices", label: "Invoices", group: "Go to", icon: Receipt, shortcut: ["G", "I"] },
  { id: "go-settings", label: "Settings", group: "Go to", icon: Settings, keywords: ["preferences", "booking page", "payments"] },
  { id: "c-maya", label: "Maya Chen", group: "Clients", icon: UserRound, hint: "12 visits · VIP", keywords: ["maya@studio.co"], preview: <ClientCard name="Maya Chen" visits={12} last="Oct 3" spend="$1,840" note="Prefers Lena. Allergic to latex." /> },
  { id: "c-jonas", label: "Jonas Weber", group: "Clients", icon: UserRound, hint: "4 visits", keywords: ["jonas.weber@mail.de"], preview: <ClientCard name="Jonas Weber" visits={4} last="Sep 18" spend="$380" note="Books Friday mornings." /> },
  { id: "c-priya", label: "Priya Nair", group: "Clients", icon: UserRound, hint: "7 visits", keywords: ["priya@nair.in"], preview: <ClientCard name="Priya Nair" visits={7} last="Oct 21" spend="$910" note="Pays by card on file." /> },
  { id: "c-hannah", label: "Hannah Okafor", group: "Clients", icon: UserRound, hint: "New client", keywords: ["hannah@okafor.co.uk"], preview: <ClientCard name="Hannah Okafor" visits={0} last="None yet" spend="$0" note="Booked her first visit for Thu 6 Nov." /> },
  { id: "inv-2041", label: "INV-2041 · Maya Chen", group: "Invoices", icon: Receipt, hint: "Overdue · $240", preview: <InvoiceCard no="INV-2041" client="Maya Chen" amount="$240.00" status="Overdue 3 days" /> },
  { id: "inv-2040", label: "INV-2040 · Jonas Weber", group: "Invoices", icon: Receipt, hint: "Paid · $45", preview: <InvoiceCard no="INV-2040" client="Jonas Weber" amount="$45.00" status="Paid" /> },
  { id: "inv-2039", label: "INV-2039 · Priya Nair", group: "Invoices", icon: Receipt, hint: "Paid · $65", preview: <InvoiceCard no="INV-2039" client="Priya Nair" amount="$65.00" status="Paid" /> },
]

const RESULT: Record<string, string> = {
  "new-booking": "Opened a new booking for Thu 6 Nov.",
  "block-time": "Blocked 12:00–13:00 on Lena's calendar.",
  "add-client": "New client form opened.",
  reminders: "Reminders queued for 6 clients booked tomorrow.",
}

export default function CommandPaletteMorphDemo() {
  const [log, setLog] = React.useState<string[]>([])

  const handle = (item: CommandPaletteItem) => {
    const text = RESULT[item.id] ?? (item.group === "Go to" ? `Navigated to ${item.label}.` : `Opened ${item.label}.`)
    setLog((l) => [text, ...l].slice(0, 3))
  }

  return (
    <div className="flex w-full max-w-2xl flex-col gap-4">
      <div className="flex items-center gap-3 rounded-xl bg-card px-3 py-2.5 text-card-foreground shadow-[var(--pc-e2)]">
        <div className="hidden items-center gap-2 sm:flex">
          <span className="flex size-7 items-center justify-center rounded-md bg-primary text-xs font-bold text-primary-foreground">SK</span>
          <span className="text-sm font-semibold whitespace-nowrap">Studio Kingsland</span>
        </div>
        <div className="flex flex-1 justify-center">
          <CommandPaletteMorph items={BASE} onSelect={handle} triggerLabel="Search clients, invoices…" placeholder="Search or type a command…" />
        </div>
        <CommandPaletteMorph items={BASE} onSelect={handle} variant="icon" hotkey={false} triggerLabel="Quick search" />
        <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-muted text-xs font-semibold">LS</span>
      </div>

      <div className="rounded-xl bg-card p-4 text-card-foreground shadow-[var(--pc-e1)]">
        <div className="mb-2 text-sm font-semibold">Activity</div>
        {log.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            Click the search field or press <kbd className="rounded border bg-muted px-1 text-xs text-foreground/75">Ctrl</kbd> /{" "}
            <kbd className="rounded border bg-muted px-1 text-xs text-foreground/75">⌘</kbd> + <kbd className="rounded border bg-muted px-1 text-xs text-foreground/75">K</kbd>. Try typing
            “mc” or “inv 41”.
          </p>
        ) : (
          <ul className="flex flex-col gap-1.5 text-sm" aria-live="polite">
            {log.map((l, i) => (
              <li key={log.length - i} className={i === 0 ? "font-medium" : "text-muted-foreground"}>
                {l}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}
