"use client"

import * as React from "react"
import { BadgeCheck, CalendarClock, Check, CreditCard, Info, PanelLeft, PanelRight, PanelBottom, Maximize2, Smartphone, Sparkles, Trash2, TriangleAlert, UserPlus } from "lucide-react"
import { Button } from "@/registry/components/core/button"
import { Dialog, type DialogAnimation, type DialogPlacement, type DialogVariant } from "@/registry/components/core/dialog"

const STEPS = [
  { title: "Pick a service", description: "Studio Nord, Thursday.", items: ["Balayage · 2h 30m · $185", "Skin fade · 45m · $42", "Gel manicure · 1h · $48", "Kids cut · 30m · $28"] },
  { title: "Pick a time", description: "Two slots left with Maya.", items: ["14:30", "16:00"] },
  { title: "All set", description: "We'll text a reminder 24 hours before.", items: [] },
]

function BookingSteps({ onDone }: { onDone: (message: string) => void }) {
  const [step, setStep] = React.useState(0)
  const [picked, setPicked] = React.useState<string[]>([])
  const s = STEPS[step]!
  return (
    <Dialog
      scaleBackground
      size="sm"
      icon={step === 2 ? <BadgeCheck /> : <CalendarClock />}
      tone={step === 2 ? "success" : "primary"}
      title={s.title}
      description={s.description}
      onOpenChange={(o) => {
        if (!o) return
        setStep(0)
        setPicked([])
      }}
      trigger={<Button iconLeft={<CalendarClock />}>Book a visit</Button>}
      footer={({ close }) =>
        step === 2 ? (
          <Button
            fullWidth
            onClick={() => {
              onDone(`Booked: ${picked.join(" at ")}.`)
              close()
            }}
          >
            Done
          </Button>
        ) : null
      }
    >
      {step === 2 ? (
        <p className="rounded-lg bg-muted px-3 py-2 text-sm font-medium">{picked.join(" at ")}</p>
      ) : (
        <div className="flex flex-col gap-1.5">
          {s.items.map((it) => (
            <Button
              key={it}
              variant="soft"
              tone="neutral"
              fullWidth
              className="justify-start"
              onClick={() => {
                setPicked((p) => [...p, it.split(" · ")[0]!])
                setStep(step + 1)
              }}
            >
              {it}
            </Button>
          ))}
        </div>
      )}
    </Dialog>
  )
}

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))

const VARIANTS: DialogVariant[] = ["default", "soft", "glass", "neo"]
const ANIMATIONS: DialogAnimation[] = ["scale", "slide", "morph", "blur", "fade", "none"]
const PLACEMENTS: { p: DialogPlacement; label: string; icon: React.ReactNode }[] = [
  { p: "center", label: "Center", icon: <Sparkles /> },
  { p: "top", label: "Top", icon: <CalendarClock /> },
  { p: "start", label: "Start sheet", icon: <PanelLeft className="rtl:rotate-180" /> },
  { p: "end", label: "End sheet", icon: <PanelRight className="rtl:rotate-180" /> },
  { p: "bottom", label: "Bottom sheet", icon: <PanelBottom /> },
  { p: "fullscreen", label: "Fullscreen", icon: <Maximize2 /> },
]
const SLOTS = ["09:00", "09:45", "10:30", "11:15", "13:00", "13:45", "14:30", "15:15", "16:00", "16:45"]
const TAKEN = new Set(["09:45", "13:00", "15:15"])
const STYLISTS = [
  { id: "maya", name: "Maya Okafor", note: "Senior stylist · free 14:30" },
  { id: "leo", name: "Leo Fischer", note: "Colorist · free 16:00" },
  { id: "ana", name: "Ana Lima", note: "Stylist · free now" },
]

const Field = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <label className="flex flex-col gap-1.5">
    <span className="text-xs font-medium text-muted-foreground">{label}</span>
    {children}
  </label>
)
const inputCls = "h-10 w-full rounded-lg border bg-background px-3 text-sm outline-none focus-visible:ring-3 focus-visible:ring-ring/40"

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="flex flex-col gap-3">
      <h3 className="text-xs font-medium tracking-wide text-muted-foreground uppercase">{title}</h3>
      {children}
    </section>
  )
}

export default function DialogDemo() {
  const [log, setLog] = React.useState("Nothing yet. Open any dialog.")
  const [stylist, setStylist] = React.useState("maya")
  const [slot, setSlot] = React.useState<string | null>("14:30")
  const [attempts, setAttempts] = React.useState(0)
  const [invites, setInvites] = React.useState<string[]>([])
  const [email, setEmail] = React.useState("")

  return (
    <div className="flex w-full max-w-4xl flex-col gap-8">
      <Section title="Steps · height morph · page steps back">
        <div className="flex">
          <BookingSteps onDone={setLog} />
        </div>
      </Section>

      <Section title="Variants">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {VARIANTS.map((v) => (
            <div
              key={v}
              className={
                v === "glass"
                  ? "flex flex-col gap-2 rounded-xl bg-violet-400 bg-[radial-gradient(circle_at_20%_20%,#f472b6,transparent_55%),radial-gradient(circle_at_80%_70%,#38bdf8,transparent_55%)] p-3"
                  : "flex flex-col gap-2 rounded-xl border bg-card p-3"
              }
            >
              <span className={v === "glass" ? "font-mono text-[11px] text-white" : "font-mono text-[11px] text-muted-foreground"}>{v}</span>
              <Dialog
                variant={v}
                overlay={v === "glass" ? "blur" : "dim"}
                tone={v === "soft" ? "info" : "primary"}
                icon={<CalendarClock />}
                title="Reschedule booking"
                description="Maya Chen · Balayage · Thu 14:30. We'll text her the new time."
                onConfirm={async () => {
                  await wait(700)
                  setLog(`Rescheduled (${v} dialog).`)
                }}
                confirmText="Move to Fri 10:30"
                trigger={
                  <Button size="sm" variant={v === "neo" ? "neo" : v === "glass" ? "glass" : "outline"} tone="neutral" fullWidth>
                    Open
                  </Button>
                }
              />
            </div>
          ))}
        </div>
      </Section>

      <Section title="Placement · mobile">
        <div className="flex flex-wrap gap-2">
          {PLACEMENTS.map(({ p, label, icon }) => (
            <Dialog
              key={p}
              placement={p}
              size={p === "start" || p === "end" ? "sm" : "md"}
              title={label}
              description={p === "bottom" ? "Drag the handle down, press Esc or tap outside to close." : "Esc or a click on the backdrop closes it."}
              footer={({ close }) => (
                <Button size="sm" onClick={close}>
                  Done
                </Button>
              )}
              trigger={
                <Button size="sm" variant="soft" tone="neutral" iconLeft={icon}>
                  {label}
                </Button>
              }
            >
              <ul className="flex flex-col gap-2">
                {["Balayage · Maya Chen · 14:30", "Beard trim · Omar Haddad · 15:15", "Kids cut · Lina Park · 16:00"].map((b) => (
                  <li key={b} className="rounded-lg border px-3 py-2">
                    {b}
                  </li>
                ))}
              </ul>
            </Dialog>
          ))}
          <Dialog
            mobile="sheet"
            title="Center on desktop, sheet on phones"
            description="Under 640px wide this dialog opens as a bottom sheet."
            footer={({ close }) => (
              <Button size="sm" onClick={close}>
                Got it
              </Button>
            )}
            trigger={
              <Button size="sm" variant="soft" tone="neutral" iconLeft={<Smartphone />}>
                Mobile → sheet
              </Button>
            }
          />
        </div>
      </Section>

      <Section title="Animation">
        <div className="flex flex-wrap gap-2">
          {ANIMATIONS.map((a) => (
            <Dialog
              key={a}
              animation={a}
              radius={a === "morph" ? "xl" : "lg"}
              title={`${a[0]!.toUpperCase()}${a.slice(1)} entrance`}
              description={a === "morph" ? "The panel grows out of the button that opened it and shrinks back into it." : "Close it to see the exit."}
              footer={({ close }) => (
                <Button size="sm" variant="outline" tone="neutral" onClick={close}>
                  Close
                </Button>
              )}
              trigger={
                <Button size="sm" variant={a === "morph" ? "solid" : "outline"} tone={a === "morph" ? "primary" : "neutral"} shape="pill">
                  {a}
                </Button>
              }
            />
          ))}
        </div>
      </Section>

      <Section title="Alert dialogs · tones">
        <div className="flex flex-wrap gap-2">
          <Dialog
            role="alertdialog"
            tone="danger"
            icon={<Trash2 />}
            title="Delete client?"
            description="Omar Haddad and his 14 past bookings will be removed. This can't be undone."
            confirmText="Delete client"
            onConfirm={async () => {
              await wait(900)
              setLog("Client deleted.")
            }}
            trigger={
              <Button size="sm" tone="danger" variant="soft" iconLeft={<Trash2 />}>
                Delete client
              </Button>
            }
          />
          <Dialog
            role="alertdialog"
            tone="warning"
            icon={<TriangleAlert />}
            title="Discard unsaved changes?"
            description="You edited the opening hours for Riverside. Leaving now loses them."
            confirmText="Discard"
            cancelText="Keep editing"
            onConfirm={() => setLog("Changes discarded.")}
            trigger={
              <Button size="sm" tone="warning" variant="soft" iconLeft={<TriangleAlert />}>
                Leave page
              </Button>
            }
          />
          <Dialog
            tone="success"
            icon={<BadgeCheck />}
            title="Payout sent"
            description="$4,280.00 is on its way to the account ending 4410. It usually lands in 1–2 business days."
            footer={({ close }) => (
              <Button size="sm" tone="success" onClick={close}>
                Great
              </Button>
            )}
            trigger={
              <Button size="sm" tone="success" variant="soft" iconLeft={<Check />}>
                Payout
              </Button>
            }
          />
          <Dialog
            tone="info"
            variant="soft"
            icon={<Info />}
            title="New: deposits for no-show protection"
            description="Ask for a deposit on bookings over $100. Clients pay it when they book."
            confirmText="Turn on deposits"
            onConfirm={() => setLog("Deposits turned on.")}
            trigger={
              <Button size="sm" tone="info" variant="soft" iconLeft={<Info />}>
                What's new
              </Button>
            }
          />
        </div>
      </Section>

      <Section title="In an app">
        <div className="grid gap-3 md:grid-cols-2">
          {/* Booking: a form with a nested dialog and an async save. */}
          <div className="flex items-center justify-between gap-3 rounded-xl border bg-card p-4">
            <div className="min-w-0">
              <p className="truncate text-sm font-medium">Balayage · Maya Chen</p>
              <p className="text-xs text-muted-foreground">
                Thu, Nov 6 · {slot ?? "no time"} · {STYLISTS.find((s) => s.id === stylist)?.name}
              </p>
            </div>
            <Dialog
              size="md"
              animation="morph"
              mobile="fullscreen"
              title="Edit appointment"
              description="Changes are texted to the client."
              confirmText="Save changes"
              onConfirm={async () => {
                await wait(1100)
                setLog(`Appointment saved: ${slot}, ${STYLISTS.find((s) => s.id === stylist)?.name}.`)
              }}
              trigger={
                <Button size="sm" variant="outline" tone="neutral">
                  Edit
                </Button>
              }
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Service">
                  <input className={inputCls} defaultValue="Balayage" />
                </Field>
                <Field label="Time">
                  <select className={inputCls} value={slot ?? ""} onChange={(e) => setSlot(e.target.value)}>
                    {SLOTS.filter((s) => !TAKEN.has(s)).map((s) => (
                      <option key={s}>{s}</option>
                    ))}
                  </select>
                </Field>
                <div className="flex items-end justify-between gap-3 rounded-lg border p-3 sm:col-span-2">
                  <div>
                    <p className="text-xs text-muted-foreground">Stylist</p>
                    <p className="text-sm font-medium">{STYLISTS.find((s) => s.id === stylist)?.name}</p>
                  </div>
                  <Dialog
                    size="sm"
                    title="Choose a stylist"
                    description="The edit dialog steps back while this one is open."
                    trigger={
                      <Button size="xs" variant="soft">
                        Change
                      </Button>
                    }
                  >
                    {({ close }) => (
                      <div className="flex flex-col gap-1.5">
                        {STYLISTS.map((s) => (
                          <button
                            key={s.id}
                            type="button"
                            onClick={() => {
                              setStylist(s.id)
                              close()
                            }}
                            className="flex items-center justify-between gap-3 rounded-lg border px-3 py-2 text-start outline-none hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/40"
                          >
                            <span>
                              <span className="block text-sm font-medium">{s.name}</span>
                              <span className="block text-xs text-muted-foreground">{s.note}</span>
                            </span>
                            {stylist === s.id && <Check className="size-4 shrink-0" />}
                          </button>
                        ))}
                      </div>
                    )}
                  </Dialog>
                </div>
                <Field label="Note for the client">
                  <textarea className={inputCls + " h-20 resize-none py-2"} defaultValue="Please arrive 10 minutes early for the consultation." />
                </Field>
              </div>
            </Dialog>
          </div>

          {/* Billing: type-to-confirm, async confirm that fails once. */}
          <div className="flex items-center justify-between gap-3 rounded-xl border bg-card p-4">
            <div className="min-w-0">
              <p className="truncate text-sm font-medium">Pro plan · $49/mo</p>
              <p className="text-xs text-muted-foreground">Renews Dec 1 · Visa ·· 4242</p>
            </div>
            <Dialog
              role="alertdialog"
              tone="danger"
              icon={<CreditCard />}
              title="Cancel your subscription?"
              description="Online booking, reminders and deposits stop on Dec 1. Your data stays for 90 days."
              confirmPhrase="CANCEL"
              confirmText="Cancel subscription"
              cancelText="Keep Pro"
              onConfirm={async () => {
                await wait(1000)
                const n = attempts + 1
                setAttempts(n)
                if (n === 1) throw new Error("The payment provider didn't answer. Nothing was changed; try again.")
                setLog("Subscription cancelled (it took two tries).")
              }}
              trigger={
                <Button size="sm" variant="ghost" tone="danger">
                  Cancel plan
                </Button>
              }
            />
          </div>

          {/* Team: invite sheet with a custom footer. */}
          <div className="flex items-center justify-between gap-3 rounded-xl border bg-card p-4">
            <div className="min-w-0">
              <p className="truncate text-sm font-medium">Team · 4 members</p>
              <p className="truncate text-xs text-muted-foreground">{invites.length ? `Invited: ${invites.join(", ")}` : "No pending invites"}</p>
            </div>
            <Dialog
              placement="end"
              size="md"
              icon={<UserPlus />}
              title="Invite to your team"
              description="They get an email with a link that expires in 7 days."
              footer={({ close }) => (
                <>
                  <Button variant="ghost" tone="neutral" onClick={close}>
                    Cancel
                  </Button>
                  <Button
                    disabled={!/^\S+@\S+\.\S+$/.test(email)}
                    onClick={() => {
                      setInvites((l) => [...l, email])
                      setLog(`Invite sent to ${email}.`)
                      setEmail("")
                      close()
                    }}
                  >
                    Send invite
                  </Button>
                </>
              )}
              trigger={
                <Button size="sm" variant="outline" tone="neutral" iconLeft={<UserPlus />}>
                  Invite
                </Button>
              }
            >
              <div className="flex flex-col gap-4">
                <Field label="Email">
                  <input className={inputCls} type="email" placeholder="sam@studio.com" value={email} onChange={(e) => setEmail(e.target.value)} />
                </Field>
                <fieldset className="flex flex-col gap-2">
                  <legend className="mb-1.5 text-xs font-medium text-muted-foreground">Role</legend>
                  {[
                    ["Stylist", "Sees their own calendar and clients"],
                    ["Front desk", "Books for everyone, no reports"],
                    ["Manager", "Everything except billing"],
                  ].map(([r, d], i) => (
                    <label key={r} className="flex cursor-pointer items-start gap-3 rounded-lg border p-3 has-checked:border-primary has-checked:bg-primary/5">
                      <input type="radio" name="pc-dialog-demo-role" defaultChecked={i === 0} className="mt-0.5 accent-primary" />
                      <span>
                        <span className="block text-sm font-medium">{r}</span>
                        <span className="block text-xs text-muted-foreground">{d}</span>
                      </span>
                    </label>
                  ))}
                </fieldset>
              </div>
            </Dialog>
          </div>

          {/* Scheduling: bottom sheet slot picker. */}
          <div className="flex items-center justify-between gap-3 rounded-xl border bg-card p-4">
            <div className="min-w-0">
              <p className="truncate text-sm font-medium">Walk-in · Beard trim</p>
              <p className="text-xs text-muted-foreground">{slot ? `Today at ${slot}` : "Pick a time"}</p>
            </div>
            <Dialog
              placement="bottom"
              size="sm"
              title="Pick a time"
              description="Today · 45 min · Omar Haddad"
              trigger={
                <Button size="sm" variant="outline" tone="neutral" iconLeft={<CalendarClock />}>
                  Time
                </Button>
              }
            >
              {({ close }) => (
                <div className="grid grid-cols-3 gap-2 pb-2 sm:grid-cols-5">
                  {SLOTS.map((s) => (
                    <button
                      key={s}
                      type="button"
                      disabled={TAKEN.has(s)}
                      onClick={() => {
                        setSlot(s)
                        setLog(`Walk-in booked at ${s}.`)
                        close()
                      }}
                      className={
                        "h-10 rounded-lg border text-sm font-medium tabular-nums outline-none focus-visible:ring-3 focus-visible:ring-ring/40 disabled:cursor-not-allowed disabled:line-through disabled:opacity-40 " +
                        (slot === s ? "border-primary bg-primary text-primary-foreground" : "hover:bg-muted")
                      }
                    >
                      {s}
                    </button>
                  ))}
                </div>
              )}
            </Dialog>
          </div>
        </div>
        <p className="text-sm text-muted-foreground" aria-live="polite">
          {log}
        </p>
      </Section>
    </div>
  )
}
