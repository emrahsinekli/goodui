"use client"

import * as React from "react"
import { motion } from "motion/react"
import { CalendarCheck, Clock, Flower2, Hand, Sparkles, Star } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  MorphingDialog,
  MorphingDialogClose,
  MorphingDialogContainer,
  MorphingDialogContent,
  MorphingDialogDescription,
  MorphingDialogMedia,
  MorphingDialogSubtitle,
  MorphingDialogTitle,
  MorphingDialogTrigger,
} from "@/registry/components/overlays/morphing-dialog"

const SERVICES = [
  {
    id: "balayage",
    name: "Balayage & gloss",
    meta: "2 h 30 min · $185",
    staff: "Maya Chen",
    rating: 4.9,
    icon: Sparkles,
    tone: "from-amber-300 via-orange-300 to-rose-400 dark:from-amber-500/70 dark:via-orange-500/60 dark:to-rose-600/70",
    about:
      "Hand-painted highlights for a soft, sun-kissed grow-out, finished with a toning gloss and blow-dry. Includes a 10 minute colour consultation.",
    slots: ["Today 2:30 PM", "Today 4:00 PM", "Tue 10:00 AM", "Tue 1:15 PM"],
  },
  {
    id: "massage",
    name: "Deep tissue massage",
    meta: "60 min · $95",
    staff: "Jonas Weber",
    rating: 4.8,
    icon: Flower2,
    tone: "from-emerald-300 via-teal-300 to-sky-400 dark:from-emerald-500/70 dark:via-teal-500/60 dark:to-sky-600/70",
    about:
      "Slow, firm pressure for tight shoulders and lower back. Hot stones on request. Arrive ten minutes early to fill in the health form.",
    slots: ["Today 5:30 PM", "Wed 9:00 AM", "Wed 11:30 AM", "Thu 6:00 PM"],
  },
  {
    id: "manicure",
    name: "Gel manicure",
    meta: "45 min · $48",
    staff: "Aisha Khan",
    rating: 5.0,
    icon: Hand,
    tone: "from-violet-300 via-fuchsia-300 to-pink-400 dark:from-violet-500/70 dark:via-fuchsia-500/60 dark:to-pink-600/70",
    about: "Shape, cuticle care and a long-wear gel colour of your choice. Removal of an old gel set is included at no extra cost.",
    slots: ["Today 3:45 PM", "Tue 12:00 PM", "Tue 2:00 PM", "Fri 10:30 AM"],
  },
]

type Service = (typeof SERVICES)[number]

function ServiceCard({ service, booked, onBook }: { service: Service; booked?: string; onBook: (slot: string) => void }) {
  const [open, setOpen] = React.useState(false)
  const [slot, setSlot] = React.useState(service.slots[0])
  const Icon = service.icon

  return (
    <MorphingDialog open={open} onOpenChange={setOpen}>
      <MorphingDialogTrigger className="group hover:shadow-[var(--pc-e2)]">
        <MorphingDialogMedia className={`h-24 bg-gradient-to-br ${service.tone}`}>
          <motion.span layout className="absolute end-3 bottom-3 grid size-9 place-items-center rounded-full bg-white/70 text-zinc-900 shadow-sm backdrop-blur dark:bg-black/40 dark:text-white">
            <Icon className="size-4" />
          </motion.span>
        </MorphingDialogMedia>
        <span className="block p-4">
          <MorphingDialogTitle>{service.name}</MorphingDialogTitle>
          <MorphingDialogSubtitle>{service.meta}</MorphingDialogSubtitle>
          <span className="mt-3 flex items-center justify-between text-xs text-muted-foreground">
            <span>with {service.staff}</span>
            {booked ? (
              <span className="inline-flex items-center gap-1 font-medium text-emerald-700 dark:text-emerald-400">
                <CalendarCheck className="size-3.5" /> {booked}
              </span>
            ) : (
              <span className="inline-flex items-center gap-1">
                <Star className="size-3.5 fill-amber-400 text-amber-400" /> {service.rating.toFixed(1)}
              </span>
            )}
          </span>
        </span>
      </MorphingDialogTrigger>

      <MorphingDialogContainer>
        <MorphingDialogContent>
          <MorphingDialogClose />
          <MorphingDialogMedia className={`h-36 shrink-0 bg-gradient-to-br sm:h-44 ${service.tone}`}>
            <motion.span layout className="absolute end-4 bottom-4 grid size-12 place-items-center rounded-full bg-white/70 text-zinc-900 shadow-sm backdrop-blur dark:bg-black/40 dark:text-white">
              <Icon className="size-5" />
            </motion.span>
          </MorphingDialogMedia>
          <div className="overflow-y-auto p-5 sm:p-6">
            <MorphingDialogTitle>{service.name}</MorphingDialogTitle>
            <MorphingDialogSubtitle>{service.meta}</MorphingDialogSubtitle>
            <MorphingDialogDescription className="mt-4 space-y-5">
              <p className="text-sm leading-relaxed text-muted-foreground">{service.about}</p>
              <div className="flex items-center gap-3 rounded-xl bg-muted/60 p-3">
                <span className="grid size-9 place-items-center rounded-full bg-primary text-xs font-semibold text-primary-foreground">
                  {service.staff
                    .split(" ")
                    .map((p) => p[0])
                    .join("")}
                </span>
                <div className="min-w-0 flex-1 text-sm">
                  <div className="font-medium">{service.staff}</div>
                  <div className="text-xs text-muted-foreground">
                    Senior specialist · {service.rating.toFixed(1)} from 212 reviews
                  </div>
                </div>
                <Badge variant="secondary">Available</Badge>
              </div>
              <fieldset>
                <legend className="mb-2 flex items-center gap-1.5 text-sm font-medium">
                  <Clock className="size-4 text-muted-foreground" /> Pick a time
                </legend>
                <div className="grid grid-cols-2 gap-2">
                  {service.slots.map((s) => (
                    <button
                      key={s}
                      type="button"
                      aria-pressed={slot === s}
                      onClick={() => setSlot(s)}
                      className="rounded-lg border px-3 py-2 text-sm transition-colors outline-none hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50 aria-pressed:border-primary aria-pressed:bg-primary aria-pressed:text-primary-foreground"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </fieldset>
              <div className="flex gap-2">
                <Button variant="outline" className="flex-1" onClick={() => setOpen(false)}>
                  Not now
                </Button>
                <Button
                  className="flex-1"
                  onClick={() => {
                    onBook(slot)
                    setOpen(false)
                  }}
                >
                  <CalendarCheck /> Book {slot.replace("Today ", "")}
                </Button>
              </div>
            </MorphingDialogDescription>
          </div>
        </MorphingDialogContent>
      </MorphingDialogContainer>
    </MorphingDialog>
  )
}

export default function MorphingDialogDemo() {
  const [booked, setBooked] = React.useState<Record<string, string>>({})
  const count = Object.keys(booked).length
  return (
    <div className="flex w-full max-w-3xl flex-col gap-4">
      <div className="flex items-end justify-between gap-3">
        <div>
          <div className="text-sm font-medium">Popular services</div>
          <div className="text-xs text-muted-foreground">Open a card to see times and book.</div>
        </div>
        {count > 0 && (
          <Button variant="ghost" size="sm" onClick={() => setBooked({})}>
            Reset {count} booking{count > 1 ? "s" : ""}
          </Button>
        )}
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        {SERVICES.map((s) => (
          <ServiceCard key={s.id} service={s} booked={booked[s.id]} onBook={(slot) => setBooked((b) => ({ ...b, [s.id]: slot }))} />
        ))}
      </div>
    </div>
  )
}
