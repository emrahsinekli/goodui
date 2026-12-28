"use client"

import * as React from "react"
import { Minus, Plus, Shuffle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { NumberFlow } from "@/registry/components/numbers/number-flow"

export default function NumberFlowDemo() {
  const [revenue, setRevenue] = React.useState(48295.5)
  const [bookings, setBookings] = React.useState(1284)
  const [rate, setRate] = React.useState(0.684)

  const shuffle = () => {
    setRevenue(Math.round(20000 + Math.random() * 80000) + Math.round(Math.random() * 100) / 100)
    setBookings(Math.round(200 + Math.random() * 4000))
    setRate(Math.round(Math.random() * 1000) / 1000)
  }

  // Keeps moving on its own, like a live dashboard; stops for reduced motion.
  React.useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const id = window.setInterval(() => {
      setRevenue((r) => Math.round((r + 12 + Math.random() * 180) * 100) / 100)
      setBookings((b) => b + 1)
    }, 1800)
    return () => window.clearInterval(id)
  }, [])

  return (
    <div className="flex w-full max-w-3xl flex-col items-center gap-8">
      <div className="grid w-full gap-6 text-center sm:grid-cols-3">
        <div>
          <div className="text-sm text-muted-foreground">Revenue</div>
          <NumberFlow value={revenue} format={{ style: "currency", currency: "USD" }} className="text-3xl font-semibold tracking-tight sm:text-4xl" />
        </div>
        <div>
          <div className="text-sm text-muted-foreground">Bookings</div>
          <NumberFlow value={bookings} className="text-3xl font-semibold tracking-tight sm:text-4xl" />
        </div>
        <div>
          <div className="text-sm text-muted-foreground">Rebooking rate</div>
          <NumberFlow value={rate} format={{ style: "percent", maximumFractionDigits: 1 }} className="text-3xl font-semibold tracking-tight sm:text-4xl" />
        </div>
      </div>
      <div className="flex flex-wrap justify-center gap-2">
        <Button variant="outline" size="sm" onClick={() => setBookings((b) => Math.max(0, b - 1))}>
          <Minus /> Booking
        </Button>
        <Button variant="outline" size="sm" onClick={() => setBookings((b) => b + 1)}>
          <Plus /> Booking
        </Button>
        <Button size="sm" onClick={shuffle}>
          <Shuffle /> Shuffle all
        </Button>
      </div>
    </div>
  )
}
