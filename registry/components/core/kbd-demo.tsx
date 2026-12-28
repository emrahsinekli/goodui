"use client"

import * as React from "react"
import { Search } from "lucide-react"
import { Kbd, type KbdVariant } from "@/registry/components/core/kbd"

const VARIANTS: KbdVariant[] = ["flat", "raised", "outline", "glass", "neo", "solid"]
const TONES = ["primary", "neutral", "success", "warning", "danger", "info"] as const

export default function KbdDemo() {
  const inputRef = React.useRef<HTMLInputElement>(null)
  const [last, setLast] = React.useState("Try ⌘/Ctrl + K, N, G then T, or the arrow keys")
  const [week, setWeek] = React.useState(46)
  const fire = (msg: string) => () => setLast(msg)

  return (
    <div className="flex w-full max-w-4xl flex-col gap-8">
      {/* Command palette trigger: the hotkey actually focuses the input */}
      <section className="mx-auto flex w-full max-w-md flex-col gap-2">
        <label className="flex h-11 items-center gap-2 rounded-xl border bg-card px-3 shadow-sm focus-within:ring-3 focus-within:ring-ring/50">
          <Search className="size-4 text-muted-foreground" />
          <input ref={inputRef} placeholder="Search bookings, clients…" className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground" />
          <Kbd
            keys={["Mod", "K"]}
            variant="raised"
            onTrigger={() => {
              inputRef.current?.focus()
              setLast("Mod + K → focused search")
            }}
          />
        </label>
        <p className="text-center text-xs text-muted-foreground" aria-live="polite">
          {last}
        </p>
      </section>

      {/* Variant gallery */}
      <section className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {VARIANTS.map((v) => (
          <div
            key={v}
            className={
              v === "glass"
                ? "flex flex-col items-start gap-3 rounded-xl border bg-[radial-gradient(at_20%_20%,#f472b6_0,transparent_55%),radial-gradient(at_85%_60%,#60a5fa_0,transparent_55%)] p-4"
                : "flex flex-col items-start gap-3 rounded-xl border bg-card p-4"
            }
          >
            <span className={v === "glass" ? "font-mono text-[11px] text-foreground/80" : "font-mono text-[11px] text-muted-foreground"}>variant=&quot;{v}&quot;</span>
            <div className="flex flex-wrap items-center gap-2">
              <Kbd variant={v} keys="Mod+Shift+P" tone={v === "solid" ? "primary" : "neutral"} />
              <Kbd variant={v} keys="Esc" size="sm" tone={v === "neo" ? "warning" : "neutral"} />
            </div>
          </div>
        ))}
      </section>

      {/* Tones + sizes + shapes */}
      <section className="flex flex-col gap-4 rounded-xl border bg-card p-4">
        <div className="flex flex-wrap items-center gap-3">
          {TONES.map((t) => (
            <Kbd key={t} keys="Enter" variant="solid" tone={t} animation="glow" />
          ))}
          {TONES.map((t) => (
            <Kbd key={t + "o"} keys="Space" variant="outline" tone={t} shape="pill" />
          ))}
        </div>
        <div className="flex flex-wrap items-end gap-3">
          {(["xs", "sm", "md", "lg"] as const).map((s) => (
            <Kbd key={s} keys="Alt+Up" size={s} />
          ))}
          <Kbd keys="Ctrl+C" font="mono" symbols={false} variant="flat" size="md" />
          <Kbd keys="Shift+Tab" symbols={false} shape="square" variant="neo" size="md" />
          <Kbd keys={["G", "T"]} separator="then" variant="flat" size="md" />
        </div>
      </section>

      {/* Calendar shortcuts sheet: every row is live */}
      <section className="grid gap-4 md:grid-cols-[1fr_auto]">
        <div className="rounded-xl border bg-card">
          <div className="border-b px-4 py-3 text-sm font-medium">Calendar shortcuts</div>
          <ul className="divide-y text-sm">
            <li className="flex items-center justify-between gap-3 px-4 py-2.5">
              <span>New booking</span>
              <Kbd keys="N" variant="outline" onTrigger={fire("N → new booking dialog")} preventDefault={false} />
            </li>
            <li className="flex items-center justify-between gap-3 px-4 py-2.5">
              <span>Go to today</span>
              <Kbd keys={["G", "T"]} separator="then" variant="outline" onTrigger={fire("G then T → jumped to today")} />
            </li>
            <li className="flex items-center justify-between gap-3 px-4 py-2.5">
              <span>Save and notify client</span>
              <Kbd keys="Mod+Enter" variant="outline" onTrigger={fire("Mod + Enter → saved, SMS sent")} />
            </li>
            <li className="flex items-center justify-between gap-3 px-4 py-2.5">
              <span>Command menu</span>
              <Kbd keys="Mod+K" variant="outline" tone="info" animation="glow" />
            </li>
          </ul>
        </div>

        {/* Arrow cluster drives a real week picker */}
        <div className="flex flex-col items-center justify-center gap-3 rounded-xl border bg-card p-5">
          <span className="text-xs text-muted-foreground">Week</span>
          <span className="text-2xl font-semibold tabular-nums">{week}</span>
          <div className="grid grid-cols-3 gap-1">
            <span />
            <Kbd keys="Up" size="lg" variant="raised" />
            <span />
            <Kbd
              keys="Left"
              size="lg"
              variant="raised"
              onTrigger={() => {
                setWeek((w) => Math.max(1, w - 1))
                setLast("← previous week")
              }}
            />
            <Kbd keys="Down" size="lg" variant="raised" />
            <Kbd
              keys="Right"
              size="lg"
              variant="raised"
              onTrigger={() => {
                setWeek((w) => Math.min(52, w + 1))
                setLast("→ next week")
              }}
            />
          </div>
        </div>
      </section>
    </div>
  )
}
