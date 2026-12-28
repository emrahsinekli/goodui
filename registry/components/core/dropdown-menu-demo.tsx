"use client"

import * as React from "react"
import {
  Archive,
  CalendarClock,
  CalendarPlus,
  Ban,
  ClipboardPaste,
  Copy,
  Download,
  FileSpreadsheet,
  FileText,
  Link2,
  Mail,
  MoreHorizontal,
  Pencil,
  Printer,
  Send,
  Settings2,
  Trash2,
  UserCog,
} from "lucide-react"
import { Button } from "@/registry/components/core/button"
import { DropdownMenu, type DropdownMenuHighlight, type DropdownMenuItem, type DropdownMenuVariant } from "@/registry/components/core/dropdown-menu"

const VARIANTS: { variant: DropdownMenuVariant; highlight: DropdownMenuHighlight }[] = [
  { variant: "default", highlight: "soft" },
  { variant: "glass", highlight: "soft" },
  { variant: "neo", highlight: "solid" },
  { variant: "inverted", highlight: "soft" },
  { variant: "flat", highlight: "bar" },
  { variant: "default", highlight: "outline" },
]
const TONES = ["primary", "neutral", "success", "warning", "danger", "info"] as const

const SIMPLE: DropdownMenuItem[] = [
  { label: "Edit", icon: <Pencil />, shortcut: "Mod+E" },
  { label: "Duplicate", icon: <Copy />, shortcut: "Mod+D" },
  { label: "Copy link", icon: <Link2 /> },
  { type: "separator" },
  { label: "Archive", icon: <Archive />, disabled: true },
  { label: "Delete", icon: <Trash2 />, destructive: true },
]

type Booking = { id: string; client: string; service: string; time: string; status: string; remind: boolean }
const STATUS_LABEL: Record<string, string> = { confirmed: "Confirmed", pending: "Pending deposit", noshow: "No-show", cancelled: "Cancelled" }

export default function DropdownMenuDemo() {
  const [bookings, setBookings] = React.useState<Booking[]>([
    { id: "b1", client: "Maya Chen", service: "Balayage", time: "Today 14:30", status: "confirmed", remind: true },
    { id: "b2", client: "Leo Fischer", service: "Beard trim", time: "Today 16:00", status: "pending", remind: false },
  ])
  const [log, setLog] = React.useState("Press ⌘/Ctrl+Shift+E or ⌘/Ctrl+Shift+F: the Export menu’s shortcuts are live.")
  const [columns, setColumns] = React.useState({ email: true, phone: false, visits: true })
  const [role, setRole] = React.useState("admin")
  const [slot, setSlot] = React.useState<string | null>(null)

  const patch = (id: string, p: Partial<Booking>) => setBookings((bs) => bs.map((b) => (b.id === id ? { ...b, ...p } : b)))
  const bookingItems = (b: Booking): DropdownMenuItem[] => [
    { type: "label", label: `${b.client} · ${b.service}` },
    { label: "Edit booking", icon: <Pencil />, shortcut: "Mod+E", onSelect: () => setLog(`Editing ${b.client}'s booking`) },
    {
      type: "sub",
      label: "Reschedule",
      icon: <CalendarClock />,
      items: [
        { label: "Tomorrow, same time", onSelect: () => patch(b.id, { time: "Tomorrow " + b.time.split(" ")[1] }) },
        { label: "Next Monday 10:00", onSelect: () => patch(b.id, { time: "Mon 10:00" }) },
        {
          type: "sub",
          label: "Later this month",
          items: ["Nov 18", "Nov 21", "Nov 26"].map((d) => ({ label: `${d}, 11:00`, onSelect: () => patch(b.id, { time: `${d} 11:00` }) })),
        },
      ],
    },
    { label: "Send confirmation", icon: <Send />, description: "SMS and email", onSelect: () => setLog(`Confirmation sent to ${b.client}`) },
    { type: "separator" },
    { type: "checkbox", id: "remind", label: "Reminder 24 h before", checked: b.remind, onCheckedChange: (remind) => patch(b.id, { remind }) },
    {
      type: "radio",
      id: "status",
      label: "Status",
      value: b.status,
      onValueChange: (status) => patch(b.id, { status }),
      options: [
        { value: "confirmed", label: "Confirmed" },
        { value: "pending", label: "Pending deposit" },
        { value: "noshow", label: "No-show" },
      ],
    },
    { type: "separator" },
    { label: "Cancel booking", icon: <Ban />, destructive: true, disabled: b.status === "cancelled", onSelect: () => patch(b.id, { status: "cancelled" }) },
  ]

  const exportItems: DropdownMenuItem[] = [
    { label: "Download PDF", icon: <FileText />, shortcut: "Mod+Shift+F", onSelect: () => setLog("INV-2041.pdf downloaded") },
    { label: "Email to client", icon: <Mail />, shortcut: "Mod+Shift+E", onSelect: () => setLog("Invoice emailed to billing@northwind.co") },
    {
      type: "sub",
      label: "Export as",
      icon: <Download />,
      items: [
        { label: "Excel (.xlsx)", icon: <FileSpreadsheet />, onSelect: () => setLog("Exported INV-2041.xlsx") },
        { label: "CSV", icon: <FileText />, onSelect: () => setLog("Exported INV-2041.csv") },
      ],
    },
    { label: "Print", icon: <Printer />, shortcut: "Mod+Shift+L", onSelect: () => setLog("Sent to printer") },
    { type: "separator" },
    { label: "Void invoice", icon: <Trash2 />, destructive: true, onSelect: () => setLog("INV-2041 voided") },
  ]

  return (
    <div className="flex w-full max-w-4xl flex-col gap-8">
      {/* Variant gallery */}
      <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {VARIANTS.map(({ variant, highlight }) => (
          <div
            key={variant + highlight}
            className={
              variant === "glass"
                ? "flex items-center justify-between gap-3 rounded-xl border bg-[linear-gradient(135deg,oklch(0.75_0.12_300),oklch(0.8_0.12_200))] p-3"
                : "flex items-center justify-between gap-3 rounded-xl border bg-card p-3"
            }
          >
            <span className="font-mono text-[11px] text-muted-foreground">
              {variant} · {highlight}
            </span>
            <DropdownMenu items={SIMPLE} variant={variant} highlight={highlight} size="sm" label="Actions" animation={variant === "neo" ? "slide" : "scale"} />
          </div>
        ))}
      </section>

      {/* Tones with the solid highlight */}
      <section className="flex flex-wrap items-center gap-2">
        {TONES.map((t) => (
          <DropdownMenu key={t} tone={t} highlight="solid" size="sm" shape="pill" label={t} items={SIMPLE} />
        ))}
      </section>

      {/* Booking rows: icon-only trigger, sub-menus, checkbox, radio, destructive */}
      <section className="overflow-hidden rounded-xl border bg-card">
        <div className="border-b px-4 py-2.5 text-sm font-medium">Today&apos;s bookings</div>
        {bookings.map((b) => (
          <div key={b.id} className="flex items-center gap-3 border-b px-4 py-3 last:border-b-0">
            <div className="min-w-0 flex-1">
              <div className="truncate text-sm font-medium">
                {b.client} <span className="font-normal text-muted-foreground">· {b.service}</span>
              </div>
              <div className="text-xs text-muted-foreground">
                {b.time} · {STATUS_LABEL[b.status]} {b.remind ? "· reminder on" : ""}
              </div>
            </div>
            <DropdownMenu
              items={bookingItems(b)}
              align="end"
              trigger={
                <Button variant="ghost" tone="neutral" size="sm" iconOnly aria-label={`Actions for ${b.client}`}>
                  <MoreHorizontal />
                </Button>
              }
            />
          </div>
        ))}
      </section>

      <section className="grid gap-4 md:grid-cols-2">
        {/* Billing: live shortcuts */}
        <div className="flex flex-col gap-3 rounded-xl border bg-card p-4">
          <div className="flex items-center justify-between gap-2">
            <div>
              <div className="text-sm font-medium">INV-2041 · Northwind Co.</div>
              <div className="text-xs text-muted-foreground">$1,840.00 · due Nov 30</div>
            </div>
            <DropdownMenu items={exportItems} bindShortcuts tone="info" highlight="bar" align="end" trigger={<Button size="sm" variant="soft" tone="info" iconLeft={<Download />}>Export</Button>} />
          </div>
          <p className="rounded-lg bg-muted px-3 py-2 text-xs text-foreground/80" aria-live="polite">
            {log}
          </p>
        </div>

        {/* Team: radio role + checkbox columns */}
        <div className="flex flex-col gap-3 rounded-xl border bg-card p-4">
          <div className="flex items-center justify-between gap-2">
            <div>
              <div className="text-sm font-medium">Ana Lima</div>
              <div className="text-xs text-muted-foreground">Role: {role} · columns: {Object.entries(columns).filter(([, v]) => v).map(([k]) => k).join(", ") || "none"}</div>
            </div>
            <div className="flex gap-1.5">
              <DropdownMenu
                variant="neo"
                highlight="solid"
                tone="warning"
                shape="square"
                align="end"
                animation="slide"
                trigger={<Button size="sm" variant="outline" tone="neutral" iconOnly aria-label="Change role"><UserCog /></Button>}
                items={[
                  {
                    type: "radio",
                    id: "role",
                    label: "Role",
                    value: role,
                    onValueChange: setRole,
                    options: [
                      { value: "owner", label: "Owner", description: "Billing and deletion", disabled: true },
                      { value: "admin", label: "Admin", description: "Manage team and settings" },
                      { value: "staff", label: "Staff", description: "Own calendar only" },
                    ],
                  },
                ]}
              />
              <DropdownMenu
                align="end"
                size="sm"
                trigger={<Button size="sm" variant="outline" tone="neutral" iconOnly aria-label="Visible columns"><Settings2 /></Button>}
                items={[
                  {
                    type: "group",
                    label: "Columns",
                    items: (["email", "phone", "visits"] as const).map((k) => ({
                      type: "checkbox" as const,
                      id: k,
                      label: k[0]!.toUpperCase() + k.slice(1),
                      checked: columns[k],
                      onCheckedChange: (v: boolean) => setColumns((c) => ({ ...c, [k]: v })),
                    })),
                  },
                ]}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Scheduling: context menu on a calendar */}
      <DropdownMenu
        mode="context"
        variant="glass"
        animation="scale"
        className="rounded-xl border bg-card p-4"
        items={[
          { type: "label", label: slot ?? "Calendar" },
          { label: "New booking here", icon: <CalendarPlus />, shortcut: "N", onSelect: () => setLog(`New booking at ${slot ?? "this slot"}`) },
          { label: "Block this time", icon: <Ban />, onSelect: () => setLog(`Blocked ${slot ?? "slot"}`) },
          { label: "Paste booking", icon: <ClipboardPaste />, shortcut: "Mod+V", disabled: true },
        ]}
      >
        <div className="mb-2 flex items-center justify-between text-sm">
          <span className="font-medium">Thursday, Nov 14</span>
          <span className="text-xs text-muted-foreground">Right-click or long-press a slot</span>
        </div>
        <div className="grid grid-cols-4 gap-1.5 sm:grid-cols-8">
          {["09:00", "09:30", "10:00", "10:30", "11:00", "11:30", "12:00", "12:30"].map((t, i) => (
            <button
              key={t}
              type="button"
              onFocus={() => setSlot(`Thu ${t}`)}
              onPointerDown={() => setSlot(`Thu ${t}`)}
              className={
                i === 2 || i === 3
                  ? "h-12 rounded-md bg-primary/15 text-xs font-medium text-foreground outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
                  : "h-12 rounded-md border border-dashed text-xs text-muted-foreground outline-none hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50"
              }
            >
              {t}
            </button>
          ))}
        </div>
      </DropdownMenu>
    </div>
  )
}
