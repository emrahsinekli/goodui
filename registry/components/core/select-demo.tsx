"use client"

import * as React from "react"
import { Droplets, MapPin, Palette, Scissors, Sparkles, Wind } from "lucide-react"
import { Select, type SelectOption, type SelectVariant } from "@/registry/components/core/select"

const SERVICES: SelectOption[] = [
  { value: "cut", label: "Haircut", description: "45 min · $55", icon: <Scissors />, group: "Hair" },
  { value: "blowout", label: "Wash & blow-dry", description: "30 min · $40", icon: <Wind />, group: "Hair" },
  { value: "balayage", label: "Balayage", description: "2 h 30 min · $220", icon: <Palette />, group: "Color", keywords: ["highlights"] },
  { value: "gloss", label: "Gloss & tone", description: "45 min · $75", icon: <Droplets />, group: "Color" },
  { value: "roots", label: "Root touch-up", description: "Fully booked this week", icon: <Palette />, group: "Color", disabled: true },
  { value: "treatment", label: "Keratin treatment", description: "1 h 30 min · $160", icon: <Sparkles />, group: "Care" },
]
const STAFF: SelectOption[] = [
  { value: "maya", label: "Maya Okafor", description: "Senior stylist · next free 14:30", avatar: true },
  { value: "leo", label: "Leo Fischer", description: "Colorist · next free tomorrow", avatar: true },
  { value: "ana", label: "Ana Lima", description: "Stylist · next free 16:00", avatar: true },
  { value: "sam", label: "Sam Patel", description: "Junior stylist · free now", avatar: true },
]
const ADDONS = ["Scalp massage", "Deep conditioning", "Brow tidy", "Olaplex bond", "Hot towel", "Head spa"]
const LOCATIONS = ["Downtown", "Riverside", "North Hills"]
const STATUSES: SelectOption[] = [
  { value: "confirmed", label: "Confirmed" },
  { value: "pending", label: "Pending deposit" },
  { value: "noshow", label: "No-show" },
  { value: "cancelled", label: "Cancelled" },
]
const VARIANTS: SelectVariant[] = ["outline", "filled", "ghost", "underline", "pill", "neo"]
const TONES = ["primary", "neutral", "success", "warning", "danger", "info"] as const

export default function SelectDemo() {
  const [service, setService] = React.useState<string | null>("balayage")
  const [staff, setStaff] = React.useState<string | null>("maya")
  const [addons, setAddons] = React.useState<string[]>(["Scalp massage", "Olaplex bond"])
  const [statuses, setStatuses] = React.useState<string[]>(["confirmed", "pending"])
  const [location, setLocation] = React.useState<string | null>("Downtown")

  const svc = SERVICES.find((s) => s.value === service)
  const who = STAFF.find((s) => s.value === staff)

  return (
    <div className="flex w-full max-w-4xl flex-col gap-8">
      {/* Booking form */}
      <section className="grid gap-4 rounded-xl border bg-card p-5 md:grid-cols-[1fr_1fr]">
        <div className="flex flex-col gap-1.5">
          <span className="text-sm font-medium">Service</span>
          <Select options={SERVICES} value={service} onValueChange={setService} searchable clearable placeholder="Choose a service" animation="fade-scale" className="w-full" aria-label="Service" />
        </div>
        <div className="flex flex-col gap-1.5">
          <span className="text-sm font-medium">Stylist</span>
          <Select options={STAFF} value={staff} onValueChange={setStaff} placeholder="Any stylist" clearable className="w-full" aria-label="Stylist" />
        </div>
        <div className="flex flex-col gap-1.5 md:col-span-2">
          <span className="text-sm font-medium">Add-ons</span>
          <Select multiple options={ADDONS} value={addons} onValueChange={setAddons} searchable clearable placeholder="Add extras" animation="slide" tone="info" className="w-full" aria-label="Add-ons" />
        </div>
        <p className="text-sm text-muted-foreground md:col-span-2" aria-live="polite">
          {svc ? (
            <>
              <span className="font-medium text-foreground">{svc.label}</span> with {who ? who.label.split(" ")[0] : "any stylist"}
              {addons.length ? ` + ${addons.length} add-on${addons.length > 1 ? "s" : ""}` : ""} · {svc.description?.split("·")[1]?.trim()}
            </>
          ) : (
            "Pick a service to see the price."
          )}
        </p>
      </section>

      {/* Variant gallery */}
      <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {VARIANTS.map((v) => (
          <div key={v} className="flex flex-col gap-2 rounded-xl border bg-card p-4">
            <span className="font-mono text-[11px] text-muted-foreground">variant=&quot;{v}&quot;</span>
            <Select
              variant={v}
              options={LOCATIONS}
              defaultValue={v === "ghost" || v === "underline" ? null : "Riverside"}
              placeholder="Location"
              icon={<MapPin />}
              animation={v === "neo" ? "slide" : "fade-scale"}
              tone={v === "neo" ? "warning" : "primary"}
              shadow={v === "outline" ? "sm" : "none"}
              className="w-full"
              aria-label={`Location (${v})`}
            />
          </div>
        ))}
      </section>

      {/* Tones: chips + checkboxes follow the tone */}
      <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {TONES.map((t) => (
          <Select key={t} multiple tone={t} size="sm" options={["Mon", "Tue", "Wed", "Thu", "Fri"]} defaultValue={["Mon", "Wed"]} className="w-full" aria-label={`Open days (${t})`} />
        ))}
      </section>

      {/* Filter bar */}
      <section className="flex flex-wrap items-center gap-3 rounded-xl border bg-card p-3">
        <span className="px-1 text-sm font-medium">Appointments</span>
        <Select
          multiple
          variant="ghost"
          size="sm"
          options={STATUSES}
          value={statuses}
          onValueChange={setStatuses}
          maxChips={1}
          placeholder="All statuses"
          className="w-56"
          aria-label="Status filter"
        />
        <Select variant="pill" size="sm" options={LOCATIONS} value={location} onValueChange={setLocation} icon={<MapPin />} className="w-44" aria-label="Location filter" />
        <Select variant="filled" size="sm" options={["Today", "This week", "This month"]} defaultValue="This week" animation="none" className="w-36" aria-label="Range" />
        <span className="ms-auto text-xs text-muted-foreground">
          {statuses.length || "All"} status{statuses.length === 1 ? "" : "es"} · {location ?? "All locations"}
        </span>
      </section>
    </div>
  )
}
