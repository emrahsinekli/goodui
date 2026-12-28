"use client"

import * as React from "react"
import { CreditCard, Mail, Scissors, Users } from "lucide-react"
import { MultiStepForm, type FormStep, type MultiStepFormHeader, type MultiStepFormSnapshot, type MultiStepFormTone, type MultiStepFormTransition, type MultiStepFormVariant } from "@/registry/components/core/multi-step-form"
import { Input } from "@/registry/components/core/input"
import { Select, type SelectOption } from "@/registry/components/core/select"
import { Checkbox } from "@/registry/components/core/checkbox"
import { NumberInput } from "@/registry/components/core/number-input"
import { ToggleGroup } from "@/registry/components/core/toggle-group"
import { Button } from "@/registry/components/core/button"

const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms))
const FieldError = ({ children }: { children?: string }) => (children ? <p className="text-xs font-medium text-red-600 dark:text-red-400">{children}</p> : null)
const FieldLabel = ({ htmlFor, children }: { htmlFor?: string; children: React.ReactNode }) => (
  <label htmlFor={htmlFor} className="text-sm leading-none font-medium">
    {children}
  </label>
)

/* ---------- Booking signup ---------- */

type Booking = {
  service: string | null
  stylist: string | null
  guests: number | null
  time: string | null
  name: string
  email: string
  terms: boolean
  notes: string
  reminders: boolean
}
const EMPTY_BOOKING: Booking = { service: null, stylist: null, guests: 1, time: null, name: "", email: "", terms: false, notes: "", reminders: true }
const SERVICES: SelectOption[] = [
  { value: "cut", label: "Haircut", description: "45 min · $55", group: "Hair" },
  { value: "color", label: "Color & highlights", description: "2 h · $160", group: "Hair" },
  { value: "beard", label: "Beard trim", description: "20 min · $25", group: "Grooming" },
  { value: "kids", label: "Kids cut", description: "30 min · $30", group: "Hair" },
]
const STYLISTS: SelectOption[] = [
  { value: "maya", label: "Maya Chen", description: "Color specialist", avatar: true },
  { value: "leo", label: "Leo Park", description: "Barber", avatar: true },
  { value: "ana", label: "Ana Ruiz", description: "Senior stylist", avatar: true },
]
const label = (opts: SelectOption[], v: string | null) => opts.find((o) => o.value === v)?.label ?? "—"

const BOOKING_STEPS: FormStep<Booking>[] = [
  {
    id: "service",
    title: "Service",
    description: "Pick what you're coming in for.",
    icon: <Scissors />,
    fields: ["service", "stylist"],
    validate: (v) => ({ service: v.service ? undefined : "Choose a service to continue." }),
    content: ({ values, setValue, error }) => (
      <div className="grid gap-4 sm:grid-cols-2">
        <div data-field="service" className="flex flex-col gap-1.5">
          <FieldLabel htmlFor="bk-service">Service</FieldLabel>
          <Select id="bk-service" className="w-full" options={SERVICES} value={values.service} onValueChange={(s) => setValue("service", s)} invalid={!!error("service")} placeholder="Choose a service" />
          <FieldError>{error("service")}</FieldError>
        </div>
        <div data-field="stylist" className="flex flex-col gap-1.5">
          <FieldLabel htmlFor="bk-stylist">Stylist</FieldLabel>
          <Select id="bk-stylist" className="w-full" options={STYLISTS} value={values.stylist} onValueChange={(s) => setValue("stylist", s)} placeholder="Anyone available" clearable />
        </div>
      </div>
    ),
    summary: (v) => [
      { label: "Service", value: label(SERVICES, v.service) },
      { label: "Stylist", value: v.stylist ? label(STYLISTS, v.stylist) : "Anyone available" },
    ],
  },
  {
    id: "when",
    title: "When",
    description: "How many people and what time of day suits you?",
    fields: ["guests", "time"],
    validate: (v) => ({ time: v.time ? undefined : "Pick a time of day." }),
    content: ({ values, setValue, error }) => (
      <div className="grid gap-4 sm:grid-cols-2">
        <NumberInput label="People" value={values.guests} onValueChange={(n) => setValue("guests", n)} min={1} max={6} steppers="split" fullWidth trailing="people" />
        <div data-field="time" className="flex flex-col gap-1.5">
          <span className="text-sm leading-none font-medium" id="bk-time">
            Time of day
          </span>
          <ToggleGroup
            aria-labelledby="bk-time"
            variant="segmented"
            fullWidth
            value={values.time}
            onValueChange={(t) => setValue("time", t)}
            tone={error("time") ? "danger" : "primary"}
            items={[
              { value: "morning", label: "Morning" },
              { value: "afternoon", label: "Afternoon" },
              { value: "evening", label: "Evening" },
            ]}
          />
          <FieldError>{error("time")}</FieldError>
        </div>
      </div>
    ),
  },
  {
    id: "contact",
    title: "Contact",
    description: "We'll send the confirmation here. Try taken@studio.com to see the async check.",
    icon: <Mail />,
    fields: ["name", "email", "terms"],
    validate: async (v) => {
      const errors = {
        name: v.name.trim() ? undefined : "Enter your name.",
        email: /^\S+@\S+\.\S+$/.test(v.email) ? undefined : "Enter a valid email.",
        terms: v.terms ? undefined : "Please accept the cancellation policy.",
      }
      if (errors.email) return errors
      await wait(700)
      if (v.email.trim().toLowerCase() === "taken@studio.com") errors.email = "That email already has an account. Sign in instead."
      return errors
    },
    content: ({ values, setValue, error }) => (
      <>
        <div className="grid gap-4 sm:grid-cols-2">
          <Input label="Full name" name="name" autoComplete="name" value={values.name} onValueChange={(s) => setValue("name", s)} state={error("name") ? "error" : "default"} message={error("name")} />
          <Input
            label="Email"
            name="email"
            type="email"
            autoComplete="email"
            value={values.email}
            onValueChange={(s) => setValue("email", s)}
            state={error("email") ? "error" : "default"}
            message={error("email")}
          />
        </div>
        <div data-field="terms" className="flex flex-col gap-1.5">
          <Checkbox
            checked={values.terms}
            onCheckedChange={(c) => setValue("terms", c)}
            invalid={!!error("terms")}
            label="I accept the 24-hour cancellation policy"
            description="Late cancellations are charged 50% of the service."
          />
          <FieldError>{error("terms")}</FieldError>
        </div>
      </>
    ),
  },
  {
    id: "extras",
    title: "Extras",
    optional: true,
    description: "Anything your stylist should know?",
    fields: ["notes", "reminders"],
    content: ({ values, setValue }) => (
      <>
        <Input label="Notes" multiline rows={3} autoResize placeholder="Allergies, reference photos, parking…" value={values.notes} onValueChange={(s) => setValue("notes", s)} />
        <Checkbox checked={values.reminders} onCheckedChange={(c) => setValue("reminders", c)} label="Text me a reminder the day before" />
      </>
    ),
  },
]

const DRAFT_KEY = "goodui-demo-booking-draft"
type Draft = MultiStepFormSnapshot<Booking>

function BookingWizard() {
  const [header, setHeader] = React.useState<MultiStepFormHeader>("numbered")
  const [transition, setTransition] = React.useState<MultiStepFormTransition>("slide")
  const [variant, setVariant] = React.useState<MultiStepFormVariant>("card")
  const [tone, setTone] = React.useState<MultiStepFormTone>("primary")
  const [failNext, setFailNext] = React.useState(false)
  const [draft, setDraft] = React.useState<Draft | null>(null)
  const [restored, setRestored] = React.useState<Draft | null>(null)
  const [formKey, setFormKey] = React.useState(0)
  const [savedAt, setSavedAt] = React.useState<string | null>(null)
  const failRef = React.useRef(failNext)
  failRef.current = failNext

  // Drafts live in localStorage; read after mount so the first render matches the server.
  React.useEffect(() => {
    try {
      const raw = localStorage.getItem(DRAFT_KEY)
      if (raw) setDraft(JSON.parse(raw) as Draft)
    } catch {
      /* private mode or blocked storage: no drafts */
    }
  }, [])

  const persist = (snap: Draft) => {
    try {
      localStorage.setItem(DRAFT_KEY, JSON.stringify(snap))
      setSavedAt(new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" }))
    } catch {
      /* ignore */
    }
  }
  const clearDraft = () => {
    try {
      localStorage.removeItem(DRAFT_KEY)
    } catch {
      /* ignore */
    }
    setDraft(null)
    setSavedAt(null)
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-2">
        <ToggleGroup
          size="sm"
          variant="segmented"
          aria-label="Header"
          value={header}
          onValueChange={(v) => v && setHeader(v as MultiStepFormHeader)}
          items={["numbered", "progress", "vertical"].map((v) => ({ value: v, label: v }))}
        />
        <ToggleGroup
          size="sm"
          variant="segmented"
          aria-label="Transition"
          value={transition}
          onValueChange={(v) => v && setTransition(v as MultiStepFormTransition)}
          items={["slide", "fade", "none"].map((v) => ({ value: v, label: v }))}
        />
        <ToggleGroup
          size="sm"
          variant="segmented"
          aria-label="Variant"
          value={variant}
          onValueChange={(v) => v && setVariant(v as MultiStepFormVariant)}
          items={["card", "outline", "neo"].map((v) => ({ value: v, label: v }))}
        />
        <ToggleGroup
          size="sm"
          variant="soft"
          shape="pill"
          aria-label="Tone"
          value={tone}
          onValueChange={(v) => v && setTone(v as MultiStepFormTone)}
          items={["primary", "success", "info", "danger"].map((v) => ({ value: v, label: v }))}
        />
        <label className="ms-auto flex items-center gap-2 text-xs text-muted-foreground">
          <input type="checkbox" checked={failNext} onChange={(e) => setFailNext(e.target.checked)} className="accent-current" />
          Fail next submit
        </label>
      </div>

      {draft && !restored && (
        <div className="flex flex-wrap items-center gap-3 rounded-lg border border-dashed bg-muted/40 px-3 py-2 text-sm">
          <span className="flex-1">You have an unfinished booking (step {draft.step + 1}).</span>
          <Button
            size="xs"
            onClick={() => {
              setRestored(draft)
              setFormKey((k) => k + 1)
            }}
          >
            Resume draft
          </Button>
          <Button size="xs" variant="ghost" tone="neutral" onClick={clearDraft}>
            Discard
          </Button>
        </div>
      )}

      <MultiStepForm<Booking>
        key={formKey}
        steps={BOOKING_STEPS}
        review
        header={header}
        transition={transition}
        variant={variant}
        tone={tone}
        defaultValues={restored?.values ?? EMPTY_BOOKING}
        defaultStep={restored?.step ?? 0}
        defaultCompleted={restored?.completed}
        onPersist={persist}
        fieldLabels={{ guests: "People", time: "Time of day", name: "Name", email: "Email", terms: "Policy accepted", notes: "Notes", reminders: "Reminder" }}
        onSubmit={async () => {
          await wait(1200)
          if (failRef.current) {
            setFailNext(false)
            throw new Error("The card processor timed out. Nothing was charged, try again.")
          }
          clearDraft()
        }}
        success={({ values, reset }) => (
          <div className="flex flex-col items-center gap-2 py-2">
            <p className="text-lg font-semibold">You&apos;re booked, {values.name.split(" ")[0] || "friend"}!</p>
            <p className="max-w-sm text-sm text-muted-foreground">
              {label(SERVICES, values.service)} for {values.guests ?? 1} · {values.time}. A confirmation is on its way to {values.email}.
            </p>
            <Button
              size="sm"
              variant="outline"
              tone="neutral"
              className="mt-2"
              onClick={() => {
                setRestored(null)
                reset()
              }}
            >
              Book another
            </Button>
          </div>
        )}
        className="max-w-none"
      />
      <p className="text-xs text-muted-foreground" aria-live="polite">
        {savedAt ? `Draft saved at ${savedAt}` : "Drafts save to this browser as you go."}
      </p>
    </div>
  )
}

/* ---------- Onboarding ---------- */

type Workspace = { workspace: string; teamSize: number | null; plan: string | null; invites: string }
const ONBOARDING_STEPS: FormStep<Workspace>[] = [
  {
    id: "workspace",
    title: "Workspace",
    fields: ["workspace"],
    validate: (v) => ({ workspace: v.workspace.trim().length >= 3 ? undefined : "Use at least 3 characters." }),
    content: ({ values, setValue, error }) => (
      <Input
        label="Studio name"
        name="workspace"
        size="sm"
        addonAfter=".goodui.app"
        value={values.workspace}
        onValueChange={(s) => setValue("workspace", s)}
        state={error("workspace") ? "error" : "default"}
        message={error("workspace")}
      />
    ),
  },
  {
    id: "team",
    title: "Team",
    fields: ["teamSize", "plan"],
    validate: (v) => ({ plan: v.plan ? undefined : "Pick a plan." }),
    content: ({ values, setValue, error }) => (
      <>
        <NumberInput label="Team size" size="sm" value={values.teamSize} onValueChange={(n) => setValue("teamSize", n)} min={1} max={500} leading={<Users />} fullWidth />
        <div data-field="plan" className="flex flex-col gap-1.5">
          <span id="ob-plan" className="text-sm leading-none font-medium">
            Plan
          </span>
          <ToggleGroup
            aria-labelledby="ob-plan"
            size="sm"
            variant="outline"
            fullWidth
            value={values.plan}
            onValueChange={(p) => setValue("plan", p)}
            items={[
              { value: "starter", label: "Starter" },
              { value: "pro", label: "Pro" },
              { value: "scale", label: "Scale" },
            ]}
          />
          <FieldError>{error("plan")}</FieldError>
        </div>
      </>
    ),
  },
  {
    id: "invite",
    title: "Invite",
    optional: true,
    fields: ["invites"],
    validate: (v) => {
      const bad = v.invites
        .split(/[\s,]+/)
        .filter(Boolean)
        .find((e) => !/^\S+@\S+\.\S+$/.test(e))
      return bad ? { invites: `"${bad}" is not an email address.` } : null
    },
    content: ({ values, setValue, error }) => (
      <Input
        label="Teammates"
        size="sm"
        multiline
        rows={2}
        name="invites"
        placeholder="leo@studio.com, ana@studio.com"
        value={values.invites}
        onValueChange={(s) => setValue("invites", s)}
        state={error("invites") ? "error" : "default"}
        message={error("invites")}
        description="Comma separated. You can skip this and invite later."
      />
    ),
  },
]

/* ---------- Checkout ---------- */

type Checkout = { seats: number | null; company: string; card: string; vat: string }
const CHECKOUT_STEPS: FormStep<Checkout>[] = [
  {
    id: "seats",
    title: "Seats",
    description: "$12 per seat each month.",
    fields: ["seats"],
    content: ({ values, setValue }) => (
      <NumberInput label="Seats" value={values.seats} onValueChange={(n) => setValue("seats", n)} min={1} max={250} steppers="split" stepAnimation="pop" description={`$${(values.seats ?? 0) * 12}/month`} />
    ),
  },
  {
    id: "billing",
    title: "Billing",
    icon: <CreditCard />,
    fields: ["company", "card", "vat"],
    validate: (v) => ({
      company: v.company.trim() ? undefined : "Enter the company name for the invoice.",
      card: v.card.replace(/\s/g, "").length === 16 ? undefined : "Card numbers have 16 digits.",
    }),
    summary: (v) => [
      { label: "Company", value: v.company },
      { label: "Card", value: `•••• ${v.card.replace(/\s/g, "").slice(-4)}` },
      { label: "VAT ID", value: v.vat || "—" },
    ],
    content: ({ values, setValue, error }) => (
      <>
        <Input label="Company" name="company" value={values.company} onValueChange={(s) => setValue("company", s)} state={error("company") ? "error" : "default"} message={error("company")} />
        <Input
          label="Card number"
          name="card"
          inputMode="numeric"
          placeholder="4242 4242 4242 4242"
          leading={<CreditCard />}
          value={values.card}
          onValueChange={(s) =>
            setValue(
              "card",
              s
                .replace(/\D/g, "")
                .slice(0, 16)
                .replace(/(\d{4})(?=\d)/g, "$1 "),
            )
          }
          state={error("card") ? "error" : "default"}
          message={error("card")}
        />
        <Input label="VAT ID" name="vat" placeholder="Optional" value={values.vat} onValueChange={(s) => setValue("vat", s)} />
      </>
    ),
  },
]

export default function MultiStepFormDemo() {
  return (
    <div className="flex w-full max-w-4xl flex-col gap-8">
      <BookingWizard />
      <div className="grid gap-6 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
        <MultiStepForm<Workspace>
          steps={ONBOARDING_STEPS}
          header="progress"
          transition="fade"
          variant="outline"
          size="sm"
          tone="info"
          defaultValues={{ workspace: "", teamSize: 4, plan: null, invites: "" }}
          onSubmit={() => wait(900)}
          labels={{ next: "Next", submit: "Create workspace", successTitle: "Workspace ready", successText: "Your team can sign in now." }}
        />
        <MultiStepForm<Checkout>
          steps={CHECKOUT_STEPS}
          header="vertical"
          review
          size="sm"
          tone="success"
          shadow="md"
          defaultValues={{ seats: 5, company: "", card: "", vat: "" }}
          fieldLabels={{ seats: "Seats", company: "Company", card: "Card", vat: "VAT ID" }}
          onSubmit={() => wait(1100)}
          labels={{ submit: "Pay and upgrade", successTitle: "Upgraded to Pro", successText: "Receipt sent to your billing email." }}
        />
      </div>
    </div>
  )
}
