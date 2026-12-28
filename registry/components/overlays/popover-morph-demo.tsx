"use client"

import * as React from "react"
import { AnimatePresence, motion } from "motion/react"
import { BellRing, Check, StickyNote, TicketPercent } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { PopoverMorph } from "@/registry/components/overlays/popover-morph"

const WHEN = ["15 min", "1 hour", "1 day"] as const
const CODES: Record<string, number> = { WELCOME10: 10, VIP20: 20 }

export default function PopoverMorphDemo() {
  const [notes, setNotes] = React.useState<{ id: number; text: string }[]>([
    { id: 1, text: "Prefers a cooler tone than last time." },
  ])
  const [draft, setDraft] = React.useState("")
  const [when, setWhen] = React.useState<(typeof WHEN)[number]>("1 hour")
  const [sms, setSms] = React.useState(true)
  const [reminder, setReminder] = React.useState<string | null>(null)
  const [code, setCode] = React.useState("")
  const [codeError, setCodeError] = React.useState("")
  const [discount, setDiscount] = React.useState<{ code: string; pct: number } | null>(null)

  const price = 185
  const total = discount ? price * (1 - discount.pct / 100) : price

  return (
    <div className="w-full max-w-lg">
      <div className="rounded-2xl border bg-card p-4 shadow-xs sm:p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="truncate font-medium">Sofia Martinez</div>
            <div className="text-sm text-muted-foreground">Balayage & gloss · Tue 2:30 PM</div>
          </div>
          <div className="text-right">
            <div className="font-semibold tabular-nums">${total.toFixed(2)}</div>
            {discount && <div className="text-xs text-emerald-700 tabular-nums line-through decoration-muted-foreground/60 dark:text-emerald-400">${price.toFixed(2)}</div>}
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          <PopoverMorph label={<><StickyNote /> Add note</>}>
            {({ close }) => (
              <form
                onSubmit={(e) => {
                  e.preventDefault()
                  if (!draft.trim()) return
                  setNotes((n) => [{ id: Date.now(), text: draft.trim() }, ...n])
                  setDraft("")
                  close()
                }}
                className="space-y-2.5"
              >
                <Textarea
                  data-autofocus
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) e.currentTarget.form?.requestSubmit()
                  }}
                  placeholder="Allergies, colour formula, parking…"
                  className="min-h-20 resize-none"
                />
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">Ctrl + Enter to save</span>
                  <Button type="submit" size="sm" disabled={!draft.trim()}>
                    Save note
                  </Button>
                </div>
              </form>
            )}
          </PopoverMorph>

          <PopoverMorph label={<><BellRing /> {reminder ? "Reminder on" : "Remind"}</>} title={<><BellRing /> Remind client</>}>
            {({ close }) => (
              <div className="space-y-3">
                <div className="grid grid-cols-3 gap-1.5" role="radiogroup" aria-label="Send before">
                  {WHEN.map((w) => (
                    <button
                      key={w}
                      type="button"
                      role="radio"
                      aria-checked={when === w}
                      onClick={() => setWhen(w)}
                      className="rounded-lg border px-2 py-1.5 text-sm transition-colors outline-none hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50 aria-checked:border-primary aria-checked:bg-primary aria-checked:text-primary-foreground"
                    >
                      {w}
                    </button>
                  ))}
                </div>
                <label className="flex items-center gap-2 text-sm">
                  <input type="checkbox" checked={sms} onChange={(e) => setSms(e.target.checked)} className="size-4 accent-[var(--primary)]" />
                  Send by SMS as well as email
                </label>
                <div className="flex justify-end gap-2">
                  {reminder && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => {
                        setReminder(null)
                        close()
                      }}
                    >
                      Turn off
                    </Button>
                  )}
                  <Button
                    size="sm"
                    onClick={() => {
                      setReminder(`${when} before · ${sms ? "SMS + email" : "email"}`)
                      close()
                    }}
                  >
                    Save reminder
                  </Button>
                </div>
              </div>
            )}
          </PopoverMorph>

          <PopoverMorph label={<><TicketPercent /> {discount ? discount.code : "Discount"}</>} title={<><TicketPercent /> Apply a code</>} align="end" width={280}>
            {({ close }) => (
              <form
                onSubmit={(e) => {
                  e.preventDefault()
                  const key = code.trim().toUpperCase()
                  if (!CODES[key]) return setCodeError("Try WELCOME10 or VIP20")
                  setDiscount({ code: key, pct: CODES[key] })
                  setCodeError("")
                  setCode("")
                  close()
                }}
                className="space-y-2"
              >
                <div className="flex gap-2">
                  <Input
                    value={code}
                    onChange={(e) => {
                      setCode(e.target.value)
                      setCodeError("")
                    }}
                    aria-invalid={!!codeError}
                    placeholder="WELCOME10"
                    className="uppercase"
                  />
                  <Button type="submit" size="sm" className="h-8">
                    Apply
                  </Button>
                </div>
                {codeError ? (
                  <p className="text-xs text-destructive">{codeError}</p>
                ) : discount ? (
                  <button type="button" onClick={() => { setDiscount(null); close() }} className="text-xs text-muted-foreground underline underline-offset-2 outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50">
                    Remove {discount.code} ({discount.pct}% off)
                  </button>
                ) : (
                  <p className="text-xs text-muted-foreground">Applied to the service total.</p>
                )}
              </form>
            )}
          </PopoverMorph>
        </div>

        {reminder && (
          <div className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-muted px-2.5 py-1 text-xs text-foreground/75">
            <Check className="size-3.5 text-emerald-700 dark:text-emerald-400" /> Reminder {reminder}
          </div>
        )}

        <ul className="mt-4 space-y-2 border-t pt-4">
          <AnimatePresence initial={false}>
            {notes.map((n) => (
              <motion.li
                key={n.id}
                layout
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="flex items-start gap-2 text-sm"
              >
                <StickyNote className="mt-0.5 size-3.5 shrink-0 text-amber-500" />
                <span className="min-w-0 flex-1">{n.text}</span>
                <button
                  type="button"
                  onClick={() => setNotes((all) => all.filter((x) => x.id !== n.id))}
                  className="shrink-0 rounded text-xs text-muted-foreground outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
                >
                  Delete
                </button>
              </motion.li>
            ))}
          </AnimatePresence>
          {notes.length === 0 && <li className="text-sm text-muted-foreground">No notes yet.</li>}
        </ul>
      </div>
    </div>
  )
}
