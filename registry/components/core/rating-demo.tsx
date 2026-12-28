"use client"

import * as React from "react"
import { ThumbsUp } from "lucide-react"
import { Rating } from "@/registry/components/core/rating"
import { Button } from "@/registry/components/core/button"

const VARIANTS = ["solid", "soft", "outline", "glow", "neo"] as const
const TONES = ["primary", "neutral", "success", "warning", "danger", "info"] as const
const WORDS = ["Poor", "Fair", "Good", "Great", "Excellent"]
const STYLISTS = [
  { name: "Maya Chen", role: "Color specialist", rating: 4.9, count: 1284 },
  { name: "Leo Park", role: "Barber", rating: 4.6, count: 532 },
  { name: "Ana Ruiz", role: "Senior stylist", rating: 4.3, count: 87 },
]

export default function RatingDemo() {
  const [score, setScore] = React.useState(0)
  const [sent, setSent] = React.useState(false)
  const [half, setHalf] = React.useState(3.5)

  return (
    <div className="flex w-full max-w-4xl flex-col gap-8">
      <div className="grid gap-3 sm:grid-cols-3">
        {VARIANTS.map((v) => (
          <div key={v} className="flex items-center gap-3 rounded-lg border bg-card p-3">
            <span className="w-14 shrink-0 font-mono text-[11px] text-muted-foreground">{v}</span>
            <Rating variant={v} defaultValue={3} aria-label={`${v} rating`} />
          </div>
        ))}
        <div className="flex items-center gap-3 rounded-lg border bg-card p-3">
          <span className="w-14 shrink-0 font-mono text-[11px] text-muted-foreground">custom</span>
          <Rating icon={<ThumbsUp />} tone="info" variant="soft" defaultValue={2} max={4} aria-label="Helpfulness" labels={{ item: (n) => `${n} thumbs` }} />
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
        {TONES.map((t, i) => (
          <Rating key={t} tone={t} size="sm" icon={(["star", "heart", "circle", "bolt", "diamond", "star"] as const)[i]} defaultValue={4} aria-label={`${t} rating`} />
        ))}
      </div>

      <div className="flex flex-wrap items-end gap-6">
        {(["xs", "sm", "md", "lg", "xl"] as const).map((s) => (
          <Rating key={s} size={s} defaultValue={3} animation="wave" aria-label={`Size ${s}`} />
        ))}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <section className="flex flex-col gap-3 rounded-xl border bg-card p-4">
          <div>
            <h3 className="text-sm font-semibold">How was your balayage with Maya?</h3>
            <p className="text-xs text-muted-foreground">Hover to preview, click again to clear, or use the arrow keys.</p>
          </div>
          {sent ? (
            <div className="flex flex-col items-start gap-2 text-sm">
              <Rating value={score} readOnly showValue size="lg" />
              <p className="text-muted-foreground">Thanks! Your review helps other clients book.</p>
              <Button size="sm" variant="ghost" tone="neutral" onClick={() => setSent(false)}>
                Edit review
              </Button>
            </div>
          ) : (
            <>
              <Rating value={score} onValueChange={setScore} size="lg" itemLabels={WORDS} showLabel animation="wave" aria-label="Rate your appointment" />
              <Button size="sm" disabled={!score} onClick={() => setSent(true)} className="self-start">
                Send review
              </Button>
            </>
          )}
        </section>

        <section className="flex flex-col gap-3 rounded-xl border bg-card p-4">
          <h3 className="text-sm font-semibold">Top rated this month</h3>
          <ul className="flex flex-col divide-y">
            {STYLISTS.map((s) => (
              <li key={s.name} className="flex items-center justify-between gap-3 py-2.5">
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium">{s.name}</p>
                  <p className="truncate text-xs text-muted-foreground">{s.role}</p>
                </div>
                <Rating value={s.rating} readOnly size="xs" showValue count={s.count} className="shrink-0" />
              </li>
            ))}
          </ul>
        </section>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-2 rounded-xl border bg-card p-4">
          <p className="text-sm font-medium">Half steps (slider semantics)</p>
          <Rating value={half} onValueChange={setHalf} precision={0.5} showValue variant="glow" size="lg" aria-label="Product quality" />
        </div>
        <div dir="rtl" className="flex flex-col gap-2 rounded-xl border bg-card p-4">
          <p className="text-sm font-medium">تقييم الخدمة (RTL)</p>
          <Rating
            defaultValue={3.5}
            precision={0.5}
            showValue
            tone="danger"
            icon="heart"
            aria-label="تقييم الخدمة"
            labels={{ valueText: (v, max) => `${v} من ${max}` }}
          />
        </div>
      </div>
    </div>
  )
}
