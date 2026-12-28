"use client"

// npx shadcn@latest add @goodui/text-reveal @goodui/word-rotate @goodui/marquee @goodui/spotlight-card \
//   @goodui/border-beam @goodui/number-flow @goodui/segmented-control @goodui/accordion-height @goodui/shimmer-button
import * as React from "react"
import { AccordionHeight } from "@/components/goodui/accordion-height"
import { BorderBeam } from "@/components/goodui/border-beam"
import { Marquee } from "@/components/goodui/marquee"
import { NumberFlow } from "@/components/goodui/number-flow"
import { SegmentedControl } from "@/components/goodui/segmented-control"
import { SpotlightCard, SpotlightGroup } from "@/components/goodui/spotlight-card"
import { TextReveal } from "@/components/goodui/text-reveal"
import { WordRotate } from "@/components/goodui/word-rotate"
import { Button } from "@/components/ui/button"

// An invented product: a booking book for small studios.
const DOES = [
  ["Books while you work", "People pick a free hour on your page. You see it when you put the clay down."],
  ["Asks for the deposit", "The place is held when the deposit is paid, so an empty chair still pays."],
  ["Remembers people", "Who came, what they made, and that they are allergic to dust."],
] as const
const PLANS = [
  { name: "One room", month: 12, text: "One calendar, all the bookings you can take." },
  { name: "Studio", month: 29, text: "Five calendars, deposits and a waiting list.", best: true },
  { name: "Several studios", month: 79, text: "A calendar for every room in every town." },
]

export default function Landing() {
  const [yearly, setYearly] = React.useState("year")
  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-8">
      <section className="py-20 sm:py-28">
        <TextReveal as="h2" text="The booking book for people with wet hands" className="max-w-3xl text-4xl font-semibold tracking-tight text-balance sm:text-6xl" trigger="mount" />
        <p className="mt-6 text-lg text-muted-foreground">For <WordRotate words={["potters", "barbers", "florists", "tattooists"]} className="font-medium text-foreground" /> who cannot pick up the phone.</p>
        <div className="mt-8 flex gap-3">
          <Button size="lg">Try it for a month</Button>
          <Button size="lg" variant="outline">See a studio's page</Button>
        </div>
      </section>

      <Marquee duration={30} fade className="border-y py-5 text-sm text-muted-foreground">
        {["Wheel throwing", "Beard trim", "Wedding flowers", "Fine line", "Glazing", "Hot towel shave", "Dried bouquets"].map((t) => <span key={t} className="px-4">{t}</span>)}
      </Marquee>

      <SpotlightGroup className="grid gap-4 py-20 md:grid-cols-3">
        {DOES.map(([title, text]) => (
          <SpotlightCard key={title} className="p-6">
            <h3 className="font-semibold">{title}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{text}</p>
          </SpotlightCard>
        ))}
      </SpotlightGroup>

      <section className="pb-20">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <h2 className="text-3xl font-semibold tracking-tight">What it costs</h2>
          <SegmentedControl aria-label="Pay by" value={yearly} onValueChange={setYearly} options={[{ value: "month", label: "By month" }, { value: "year", label: "By year" }]} />
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {PLANS.map((p) => {
            const price = yearly === "year" ? Math.round(p.month * 10) : p.month
            const card = (
              <div className="flex h-full flex-col rounded-xl border bg-card p-6">
                <h3 className="font-medium">{p.name}</h3>
                <p className="mt-4 flex items-baseline gap-1.5"><NumberFlow value={price} prefix="€" className="text-4xl font-semibold tracking-tight" /><span className="text-sm text-muted-foreground">a {yearly}</span></p>
                <p className="mt-3 mb-6 text-sm text-muted-foreground">{p.text}</p>
                <Button variant={p.best ? "default" : "outline"} className="mt-auto">Choose {p.name.toLowerCase()}</Button>
              </div>
            )
            return p.best ? <BorderBeam key={p.name}>{card}</BorderBeam> : <div key={p.name}>{card}</div>
          })}
        </div>
      </section>

      <section className="pb-24">
        <h2 className="mb-6 text-3xl font-semibold tracking-tight">Before you ask</h2>
        <AccordionHeight
          items={[
            { value: "a", title: "Can people book without an account?", content: "Yes. A name and a phone number are enough." },
            { value: "b", title: "What if somebody does not come?", content: "You keep the deposit, or give it back with one press." },
            { value: "c", title: "Can I leave with my list?", content: "Any day, as a file that opens in every spreadsheet." },
          ]}
        />
      </section>
    </div>
  )
}
