"use client"

import * as React from "react"
import { Mail, MapPin, Package, Search, User } from "lucide-react"
import { Combobox, type ComboboxOption, type ComboboxVariant } from "@/registry/components/core/combobox"

const FIRST = ["Maya", "Leo", "Ana", "Sam", "Priya", "Jonas", "Chloé", "Mateo", "Aiko", "Noah", "Zeynep", "Liam", "Sofia", "Omar", "Elena", "Kofi", "Ingrid", "Diego", "Hana", "Lucas"]
const LAST = ["Chen", "Fischer", "Lima", "Patel", "Okafor", "Novak", "Dubois", "García", "Tanaka", "Brown", "Yılmaz", "Murphy", "Rossi", "Haddad", "Kowalski", "Mensah", "Larsen", "Silva", "Kim", "Martin"]
const SERVICES = ["Balayage", "Haircut", "Beard trim", "Gloss & tone", "Keratin", "Blow-dry", "Color correction"]

// 20 × 20 × 25 = 10,000 client records, generated deterministically (no randomness during render).
const CLIENTS: ComboboxOption[] = []
for (let k = 0; k < 25; k++)
  FIRST.forEach((f, i) =>
    LAST.forEach((l, j) => {
      const n = k * 400 + i * 20 + j
      CLIENTS.push({ value: `c${n}`, label: `${f} ${l}${k ? ` ${k + 1}` : ""}`, description: `${SERVICES[n % SERVICES.length]} · #${String(1000 + n)}`, avatar: true })
    }),
  )

const CATEGORIES = ["Color", "Care", "Styling", "Tools", "Retail"]
const PRODUCTS = ["Shampoo", "Conditioner", "Toner", "Bond repair", "Hair oil", "Dry shampoo", "Heat spray", "Clay", "Brush", "Foils", "Developer", "Mask"]
const SIZES_ML = ["50 ml", "250 ml", "500 ml", "1 L"]
// 5 × 12 × 4 × 42 = 10,080 catalog rows in five groups: virtualized automatically.
const CATALOG: ComboboxOption[] = []
CATEGORIES.forEach((c, ci) =>
  PRODUCTS.forEach((p, pi) =>
    SIZES_ML.forEach((s, si) => {
      for (let b = 0; b < 42; b++) {
        const n = ((ci * 12 + pi) * 4 + si) * 42 + b
        CATALOG.push({ value: `sku${n}`, label: `${p} ${s} · batch ${b + 1}`, description: `SKU ${String(n).padStart(5, "0")} · $${(4 + ((n * 37) % 90)).toFixed(2)}`, group: c })
      }
    }),
  ),
)

const TEAM: ComboboxOption[] = [
  { value: "maya@studio.co", label: "Maya Okafor", description: "maya@studio.co", avatar: true, group: "Stylists" },
  { value: "leo@studio.co", label: "Leo Fischer", description: "leo@studio.co", avatar: true, group: "Stylists" },
  { value: "ana@studio.co", label: "Ana Lima", description: "ana@studio.co", avatar: true, group: "Stylists" },
  { value: "sam@studio.co", label: "Sam Patel", description: "sam@studio.co · on leave", avatar: true, group: "Front desk", disabled: true },
  { value: "priya@studio.co", label: "Priya Novak", description: "priya@studio.co", avatar: true, group: "Front desk" },
  { value: "jonas@studio.co", label: "Jonas Brown", description: "jonas@studio.co", avatar: true, group: "Owners" },
]

const CITIES = ["Amsterdam", "Barcelona", "Berlin", "Istanbul", "Lisbon", "London", "Málaga", "München", "Paris", "São Paulo", "Zürich"]
const VARIANTS: ComboboxVariant[] = ["outline", "filled", "ghost", "underline", "pill", "neo"]
const TONES = ["primary", "neutral", "success", "warning", "danger", "info"] as const

/** A fake API: 450 ms latency, honours AbortSignal, can be told to fail. */
function searchClients(query: string, signal: AbortSignal, fail: boolean) {
  return new Promise<ComboboxOption[]>((resolve, reject) => {
    const t = setTimeout(() => {
      if (fail) return reject(new Error("503"))
      const q = query.toLowerCase()
      resolve(CLIENTS.filter((c) => c.label.toLowerCase().includes(q) || c.description?.toLowerCase().includes(q)).slice(0, 50))
    }, 450)
    signal.addEventListener("abort", () => {
      clearTimeout(t)
      reject(new DOMException("Aborted", "AbortError"))
    })
  })
}

export default function ComboboxDemo() {
  const [client, setClient] = React.useState<ComboboxOption | null>(null)
  const [fail, setFail] = React.useState(false)
  const [invitees, setInvitees] = React.useState<string[]>(["maya@studio.co"])
  const [product, setProduct] = React.useState<ComboboxOption | null>(null)
  const [tags, setTags] = React.useState<string[]>(["VIP", "Allergy: latex"])

  const invalidEmails = invitees.filter((v) => !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v))

  return (
    <div className="flex w-full max-w-4xl flex-col gap-8">
      {/* Booking: async client search with create */}
      <section className="grid gap-4 rounded-xl border bg-card p-5 md:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="cbx-client" className="text-sm font-medium">
            Client
          </label>
          <Combobox
            id="cbx-client"
            className="w-full"
            icon={<Search />}
            placeholder="Search 10,000 clients…"
            minChars={2}
            loadOptions={(q, { signal }) => searchClients(q, signal, fail)}
            cache={!fail}
            creatable
            clearable
            onCreate={(text) => ({ value: "new-" + text.toLowerCase().replace(/\s+/g, "-"), label: text, description: "New client", avatar: true })}
            onValueChange={(_, o) => setClient(o)}
          />
          <label className="mt-1 flex items-center gap-2 text-xs text-muted-foreground">
            <input type="checkbox" checked={fail} onChange={(e) => setFail(e.target.checked)} className="accent-current" />
            Simulate a failing API (shows the error state and Retry)
          </label>
        </div>
        <div className="flex flex-col justify-center gap-1 rounded-lg bg-muted/60 p-4 text-sm" aria-live="polite">
          {client ? (
            <>
              <span className="font-medium">{client.label}</span>
              <span className="text-muted-foreground">{client.description}</span>
            </>
          ) : (
            <span className="text-muted-foreground">Type two letters, e.g. “ch” or “#1042”. Results arrive after 450 ms; typing again cancels the request.</span>
          )}
        </div>
      </section>

      {/* Variant gallery */}
      <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {VARIANTS.map((v) => (
          <div key={v} className="flex flex-col gap-2 rounded-xl border bg-card p-4">
            <span className="font-mono text-[11px] text-muted-foreground">variant=&quot;{v}&quot;</span>
            <Combobox
              variant={v}
              options={CITIES}
              defaultValue={v === "outline" ? "Lisbon" : null}
              placeholder="City"
              icon={<MapPin />}
              animation={v === "neo" ? "slide" : v === "pill" ? "stagger" : "fade-scale"}
              tone={v === "neo" ? "warning" : "primary"}
              shadow={v === "outline" ? "sm" : "none"}
              className="w-full"
              aria-label={`City (${v})`}
            />
          </div>
        ))}
      </section>

      {/* Tones: free-form tags with create */}
      <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {TONES.map((t) => (
          <Combobox key={t} multiple creatable tone={t} size="sm" options={["VIP", "Allergy: latex", "Prefers mornings", "Student", "Referral"]} defaultValue={["VIP"]} className="w-full" aria-label={`Client tags (${t})`} />
        ))}
      </section>

      <section className="grid gap-4 md:grid-cols-2">
        {/* Team: multi with chips, groups, avatars, creatable emails */}
        <div className="flex flex-col gap-2 rounded-xl border bg-card p-4">
          <span className="text-sm font-medium">Invite to the shift</span>
          <Combobox
            multiple
            creatable
            clearable
            icon={<Mail />}
            tone="info"
            options={TEAM}
            value={invitees}
            onValueChange={setInvitees}
            placeholder="Name or email"
            labels={{ create: (t) => `Invite “${t}” by email` }}
            invalid={invalidEmails.length > 0}
            className="w-full"
            aria-label="Invitees"
          />
          <p className="text-xs text-muted-foreground">
            {invalidEmails.length ? `“${invalidEmails[0]}” is not an email address.` : `${invitees.length} invited · Backspace removes the last chip.`}
          </p>
        </div>

        {/* Billing: 10k-row catalog, virtualized */}
        <div className="flex flex-col gap-2 rounded-xl border bg-card p-4">
          <span className="text-sm font-medium">Add line item</span>
          <Combobox options={CATALOG} icon={<Package />} variant="filled" placeholder="Search 10,080 products…" onValueChange={(_, o) => setProduct(o)} className="w-full" aria-label="Product" />
          <p className="text-xs text-muted-foreground" aria-live="polite">
            {product ? `${product.label} · ${product.description}` : "Scroll the full list or press PageDown / End; only the visible rows are rendered."}
          </p>
        </div>
      </section>

      {/* Scheduling: controlled tags in a compact toolbar */}
      <section className="flex flex-wrap items-center gap-3 rounded-xl border bg-card p-3">
        <User className="ms-1 size-4 text-muted-foreground" aria-hidden="true" />
        <span className="text-sm font-medium">Maya Chen</span>
        <Combobox
          multiple
          creatable
          variant="ghost"
          size="sm"
          options={["VIP", "Allergy: latex", "Prefers mornings", "Student", "Referral"]}
          value={tags}
          onValueChange={setTags}
          placeholder="Add tag"
          className="min-w-0 flex-1"
          aria-label="Tags for Maya Chen"
        />
        <span className="ms-auto text-xs text-muted-foreground">{tags.length} tags</span>
      </section>
    </div>
  )
}
