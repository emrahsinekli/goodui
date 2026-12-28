"use client"

import * as React from "react"
import { AtSign, Lock, Mail, Phone, Search, User } from "lucide-react"
import { Input, type InputAnimation, type InputLabelMode, type InputVariant } from "@/registry/components/core/input"
import { Button } from "@/registry/components/core/button"

const VARIANTS: InputVariant[] = ["outline", "filled", "underline", "ghost", "neo", "glass"]
const LABELS: InputLabelMode[] = ["top", "floating", "inline", "none"]
const FOCUS: InputAnimation[] = ["ring", "glow", "underline-grow", "lift"]

const emailOk = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)

export default function InputDemo() {
  const [form, setForm] = React.useState({ name: "", email: "", phone: "", notes: "" })
  const [tried, setTried] = React.useState(false)
  const [sent, setSent] = React.useState(false)
  const [attempt, setAttempt] = React.useState(0)
  const [handle, setHandle] = React.useState("lumen")

  const errors = {
    name: form.name.trim().length < 2 ? "Tell us who's coming." : "",
    email: !form.email ? "We need an email to send the confirmation." : !emailOk(form.email) ? "That doesn't look like an email." : "",
  }
  const field = (k: keyof typeof form) => ({
    value: form[k],
    onValueChange: (v: string) => {
      setForm((f) => ({ ...f, [k]: v }))
      setSent(false)
    },
  })
  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    setTried(true)
    setAttempt((a) => a + 1)
    if (!errors.name && !errors.email) setSent(true)
  }
  const handleTaken = ["admin", "studio", "salon"].includes(handle.toLowerCase())

  return (
    <div className="flex w-full max-w-4xl flex-col gap-8">
      {/* Variant gallery */}
      <div className="grid gap-4 rounded-2xl bg-[radial-gradient(at_95%_80%,color-mix(in_oklab,#f472b6_40%,transparent)_0,transparent_35%),radial-gradient(at_75%_95%,color-mix(in_oklab,#60a5fa_40%,transparent)_0,transparent_35%)] p-1 sm:grid-cols-2 md:grid-cols-3">
        {VARIANTS.map((v) => (
          <Input key={v} variant={v} label={v} placeholder="Maya Chen" leading={<User />} clearable defaultValue={v === "neo" ? "Maya Chen" : ""} />
        ))}
      </div>

      {/* Label modes + focus animations */}
      <div className="grid gap-6 md:grid-cols-2">
        <div className="flex flex-col gap-3">
          <span className="font-mono text-[11px] text-muted-foreground">labelMode</span>
          {LABELS.map((m) => (
            <Input key={m} labelMode={m} label={m === "none" ? "Search clients" : m === "inline" ? "To" : `Email (${m})`} placeholder={m === "none" ? "Search clients…" : m === "inline" ? "maya@studio.com" : "you@studio.com"} leading={m === "none" ? <Search /> : undefined} shape={m === "none" ? "pill" : "rounded"} clearable={m === "none"} />
          ))}
        </div>
        <div className="flex flex-col gap-3">
          <span className="font-mono text-[11px] text-muted-foreground">animation (focus me)</span>
          {FOCUS.map((a, i) => (
            <Input key={a} animation={a} tone={(["primary", "info", "success", "warning"] as const)[i]} variant={a === "underline-grow" ? "underline" : "outline"} label={a} labelMode="inline" placeholder="Click to focus" />
          ))}
        </div>
      </div>

      {/* Addons, states, multiline */}
      <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
        <Input label="Deposit" leading="$" trailing="USD" defaultValue="40.00" inputMode="decimal" description="Charged when the client books." />
        <Input
          label="Booking page"
          addonBefore="book.at/"
          value={handle}
          onValueChange={(v) => setHandle(v.replace(/[^a-z0-9-]/gi, ""))}
          state={!handle ? "default" : handleTaken ? "error" : "success"}
          message={handleTaken ? `“${handle}” is taken. Try “${handle}-studio”.` : "Nice, that one is free."}
          description="Try “salon” to see the error."
        />
        <Input label="Website" variant="filled" addonBefore="https://" addonAfter=".com" placeholder="studiolumen" />
        <Input label="Password" type="password" leading={<Lock />} defaultValue="hunter2" state="error" message="At least 8 characters." variant="filled" animation="glow" />
        <Input label="Coupon" defaultValue="WELCOME20" state="success" message="20% off the first visit." shape="pill" animation="glow" />
        <Input label="Gift card" size="lg" variant="neo" shape="square" placeholder="XXXX-XXXX" animation="lift" />
      </div>

      {/* Composition: booking form */}
      <form onSubmit={submit} noValidate className="grid gap-4 rounded-xl border bg-card p-4 sm:p-6 md:grid-cols-[1fr_1.2fr]">
        <div className="flex flex-col gap-3">
          <div>
            <h3 className="text-base font-semibold">Book a visit</h3>
            <p className="text-sm text-muted-foreground">Balayage with Ana · Thu, Nov 6 · 09:30</p>
          </div>
          <Input label="Full name" labelMode="floating" leading={<User />} {...field("name")} state={tried && errors.name ? "error" : "default"} message={errors.name} shakeKey={attempt} />
          <Input label="Email" labelMode="floating" type="email" leading={<AtSign />} {...field("email")} state={tried && errors.email ? "error" : tried && !errors.email ? "success" : "default"} message={errors.email || "We'll send the confirmation here."} shakeKey={attempt} />
          <Input label="Phone (optional)" labelMode="floating" type="tel" leading={<Phone />} {...field("phone")} />
        </div>
        <div className="flex flex-col gap-3">
          <Input label="Notes for Ana" multiline autoResize rows={4} maxLength={200} showCount placeholder="Allergies, reference photos, parking…" {...field("notes")} variant="filled" />
          <div className="mt-auto flex flex-wrap items-center gap-3">
            <Button type="submit" animation="press" iconLeft={<Mail />} tone={sent ? "success" : "primary"}>
              {sent ? "Request sent" : "Request booking"}
            </Button>
            <span className="text-xs text-muted-foreground">Submit empty to see the shake.</span>
          </div>
        </div>
      </form>
    </div>
  )
}
