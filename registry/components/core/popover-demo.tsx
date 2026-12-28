"use client"

import * as React from "react"
import { Calendar, Check, ChevronDown, Copy, Link2, Mail, MapPin, MessageCircle, QrCode, Share2, StickyNote } from "lucide-react"
import { Button } from "@/registry/components/core/button"
import { Popover, type PopoverAnimation, type PopoverSide, type PopoverVariant } from "@/registry/components/core/popover"

const VARIANTS: PopoverVariant[] = ["default", "soft", "glass", "neo", "inverted"]
const ANIMATIONS: PopoverAnimation[] = ["scale", "fade", "slide", "spring", "none"]
const SIDES: PopoverSide[] = ["top", "bottom", "start", "end"]
const PRESETS = ["Today", "Yesterday", "Last 7 days", "Last 30 days", "This month", "Custom"] as const
const LOCATIONS = [
  { id: "dt", name: "Downtown", sub: "12 chairs · 214 Main St" },
  { id: "rs", name: "Riverside", sub: "8 chairs · 9 Water Ln" },
  { id: "nh", name: "North Hills", sub: "5 chairs · 77 Oak Ave" },
]
const BOOKINGS = [
  { id: 1, who: "Maya Chen", what: "Balayage", when: "14:30" },
  { id: 2, who: "Omar Haddad", what: "Beard trim", when: "15:15" },
]

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="flex flex-col gap-3">
      <h3 className="text-xs font-medium tracking-wide text-muted-foreground uppercase">{title}</h3>
      {children}
    </section>
  )
}
const fieldCls = "h-9 w-full rounded-lg border bg-background px-2.5 text-sm outline-none focus-visible:ring-3 focus-visible:ring-ring/40"

export default function PopoverDemo() {
  const [range, setRange] = React.useState<(typeof PRESETS)[number]>("Last 7 days")
  const [draft, setDraft] = React.useState<(typeof PRESETS)[number]>("Last 7 days")
  const [from, setFrom] = React.useState("2026-11-01")
  const [to, setTo] = React.useState("2026-11-07")
  const [copied, setCopied] = React.useState(false)
  const [location, setLocation] = React.useState("dt")
  const [notes, setNotes] = React.useState<Record<number, string>>({ 2: "Prefers a hot towel" })
  const [noteDraft, setNoteDraft] = React.useState("")
  const [log, setLog] = React.useState("")
  const loc = LOCATIONS.find((l) => l.id === location)!

  return (
    <div className="flex w-full max-w-4xl flex-col gap-8">
      <Section title="In an app">
        <div className="flex flex-wrap items-start gap-3">
          {/* Date filter: presets + custom range, applied from the footer. */}
          <Popover
            align="start"
            size="md"
            title="Date range"
            description="Filters bookings and revenue."
            onOpenChange={(o) => o && setDraft(range)}
            trigger={
              <Button variant="outline" tone="neutral" iconLeft={<Calendar />} iconRight={<ChevronDown />}>
                {range === "Custom" ? `${from.slice(5)} → ${to.slice(5)}` : range}
              </Button>
            }
            footer={({ close }) => (
              <>
                <Button size="sm" variant="ghost" tone="neutral" onClick={close}>
                  Cancel
                </Button>
                <Button
                  size="sm"
                  disabled={draft === "Custom" && from > to}
                  onClick={() => {
                    setRange(draft)
                    setLog(`Showing ${draft === "Custom" ? `${from} to ${to}` : draft.toLowerCase()}.`)
                    close()
                  }}
                >
                  Apply
                </Button>
              </>
            )}
          >
            <div role="radiogroup" aria-label="Preset" className="grid grid-cols-2 gap-1.5">
              {PRESETS.map((p) => (
                <button
                  key={p}
                  type="button"
                  role="radio"
                  aria-checked={draft === p}
                  onClick={() => setDraft(p)}
                  className={
                    "flex h-8 items-center justify-between rounded-md border px-2.5 text-start text-[13px] outline-none focus-visible:ring-3 focus-visible:ring-ring/40 " +
                    (draft === p ? "border-primary bg-primary/10 font-medium" : "hover:bg-muted")
                  }
                >
                  {p}
                  {draft === p && <Check className="size-3.5" />}
                </button>
              ))}
            </div>
            {draft === "Custom" && (
              <div className="mt-3 grid grid-cols-2 gap-2">
                <label className="flex flex-col gap-1 text-xs text-muted-foreground">
                  From
                  <input type="date" className={fieldCls} value={from} onChange={(e) => setFrom(e.target.value)} />
                </label>
                <label className="flex flex-col gap-1 text-xs text-muted-foreground">
                  To
                  <input type="date" className={fieldCls} value={to} onChange={(e) => setTo(e.target.value)} />
                </label>
                {from > to && <p className="col-span-2 text-xs text-red-600 dark:text-red-400">The end date is before the start date.</p>}
              </div>
            )}
          </Popover>

          {/* Share menu: copy with feedback, share targets. */}
          <Popover
            size="sm"
            side="bottom"
            align="end"
            animation="spring"
            title="Share booking page"
            onOpenChange={(o) => !o && setCopied(false)}
            trigger={
              <Button variant="outline" tone="neutral" iconLeft={<Share2 />}>
                Share
              </Button>
            }
          >
            {({ close }) => (
              <div className="flex flex-col gap-3">
                <div className="flex gap-1.5">
                  <input readOnly aria-label="Booking link" value="book.studio/maya" className={fieldCls + " font-mono text-xs"} onFocus={(e) => e.currentTarget.select()} />
                  <Button
                    size="sm"
                    tone={copied ? "success" : "primary"}
                    iconOnly
                    aria-label={copied ? "Copied" : "Copy link"}
                    onClick={() => {
                      void navigator.clipboard?.writeText("https://book.studio/maya").catch(() => {})
                      setCopied(true)
                    }}
                    className="h-9 w-9"
                  >
                    {copied ? <Check /> : <Copy />}
                  </Button>
                </div>
                <div className="grid grid-cols-4 gap-1.5">
                  {[
                    { label: "Email", icon: <Mail /> },
                    { label: "WhatsApp", icon: <MessageCircle /> },
                    { label: "QR code", icon: <QrCode /> },
                    { label: "Embed", icon: <Link2 /> },
                  ].map((t) => (
                    <button
                      key={t.label}
                      type="button"
                      onClick={() => {
                        setLog(`Shared via ${t.label}.`)
                        close()
                      }}
                      className="flex flex-col items-center gap-1 rounded-lg py-2 text-[11px] outline-none hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/40 [&_svg]:size-4"
                    >
                      {t.icon}
                      {t.label}
                    </button>
                  ))}
                </div>
                <p className="text-xs text-muted-foreground" aria-live="polite">
                  {copied ? "Link copied." : "Anyone with the link can book."}
                </p>
              </div>
            )}
          </Popover>

          {/* Location switcher: same width as its trigger. */}
          <Popover
            matchTriggerWidth
            arrow={false}
            offset={6}
            align="start"
            aria-label="Switch location"
            trigger={
              <Button variant="outline" tone="neutral" className="w-56 justify-between" iconLeft={<MapPin />} iconRight={<ChevronDown />}>
                <span className="flex-1 truncate text-start">{loc.name}</span>
              </Button>
            }
          >
            {({ close }) => (
              <div className="-m-2 flex flex-col">
                {LOCATIONS.map((l) => (
                  <button
                    key={l.id}
                    type="button"
                    aria-pressed={l.id === location}
                    onClick={() => {
                      setLocation(l.id)
                      close()
                    }}
                    className="flex items-center gap-2 rounded-md px-2 py-1.5 text-start outline-none hover:bg-muted focus-visible:bg-muted"
                  >
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-medium">{l.name}</span>
                      <span className="block truncate text-xs text-muted-foreground">{l.sub}</span>
                    </span>
                    {l.id === location && <Check className="size-4 shrink-0" />}
                  </button>
                ))}
              </div>
            )}
          </Popover>
        </div>

        {/* Mini form on a booking row, modal: focus stays inside until it is saved or dismissed. */}
        <ul className="flex flex-col divide-y rounded-xl border bg-card">
          {BOOKINGS.map((b) => (
            <li key={b.id} className="flex items-center gap-3 px-4 py-3">
              <span className="w-12 shrink-0 text-sm font-medium tabular-nums">{b.when}</span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm">
                  {b.who} · {b.what}
                </span>
                <span className="block truncate text-xs text-muted-foreground">{notes[b.id] ?? "No note"}</span>
              </span>
              <Popover
                modal
                side="start"
                size="sm"
                variant="soft"
                tone="warning"
                title={`Note for ${b.who.split(" ")[0]}`}
                description="Only your team sees notes."
                onOpenChange={(o) => o && setNoteDraft(notes[b.id] ?? "")}
                trigger={
                  <Button size="sm" variant="ghost" tone="neutral" iconLeft={<StickyNote />}>
                    Note
                  </Button>
                }
                footer={({ close }) => (
                  <>
                    <Button size="sm" variant="ghost" tone="neutral" onClick={close}>
                      Cancel
                    </Button>
                    <Button
                      size="sm"
                      tone="warning"
                      onClick={() => {
                        setNotes((n) => ({ ...n, [b.id]: noteDraft.trim() || "No note" }))
                        setLog(`Note saved for ${b.who}.`)
                        close()
                      }}
                    >
                      Save note
                    </Button>
                  </>
                )}
              >
                <textarea
                  aria-label="Note"
                  value={noteDraft}
                  onChange={(e) => setNoteDraft(e.target.value)}
                  placeholder="Allergies, preferences, parking…"
                  className="h-20 w-full resize-none rounded-lg border bg-background p-2.5 text-sm outline-none focus-visible:ring-3 focus-visible:ring-ring/40"
                />
              </Popover>
            </li>
          ))}
        </ul>
        <p className="min-h-5 text-sm text-muted-foreground" aria-live="polite">
          {log}
        </p>
      </Section>

      <Section title="Variants">
        <div className="flex flex-wrap items-center gap-2 rounded-xl bg-[radial-gradient(circle_at_75%_30%,rgb(244_114_182/.45),transparent_55%),radial-gradient(circle_at_20%_80%,rgb(56_189_248/.4),transparent_55%)] p-3">
          {VARIANTS.map((v) => (
            <Popover
              key={v}
              variant={v}
              tone={v === "soft" ? "info" : v === "neo" ? "warning" : "primary"}
              size="sm"
              title="Deposit required"
              description="Bookings over $100 ask for a 20% deposit."
              trigger={
                <Button size="sm" variant={v === "neo" ? "neo" : v === "glass" ? "glass" : "outline"} tone={v === "neo" ? "warning" : "neutral"}>
                  {v}
                </Button>
              }
              footer={({ close }) => (
                <Button size="sm" variant={v === "neo" ? "neo" : "solid"} tone={v === "inverted" ? "neutral" : v === "soft" ? "info" : v === "neo" ? "warning" : "primary"} onClick={close}>
                  Got it
                </Button>
              )}
            />
          ))}
        </div>
      </Section>

      <div className="grid gap-8 md:grid-cols-2">
        <Section title="Side · flips when there is no room">
          <div className="flex flex-wrap gap-2">
            {SIDES.map((s) => (
              <Popover key={s} side={s} size="auto" aria-label={`Popover on ${s}`} trigger={<Button size="sm" variant="soft" tone="neutral">{s}</Button>}>
                <p className="text-sm">
                  Opens on the <strong>{s}</strong> side.
                </p>
              </Popover>
            ))}
          </div>
        </Section>
        <Section title="Animation">
          <div className="flex flex-wrap gap-2">
            {ANIMATIONS.map((a) => (
              <Popover key={a} animation={a} size="auto" aria-label={`${a} animation`} trigger={<Button size="sm" variant="outline" tone="neutral" shape="pill">{a}</Button>}>
                <p className="text-sm">{a} in, quick fade out.</p>
              </Popover>
            ))}
          </div>
        </Section>
      </div>
    </div>
  )
}
