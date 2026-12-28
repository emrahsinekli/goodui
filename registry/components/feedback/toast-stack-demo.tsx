"use client"

import * as React from "react"
import { CalendarCheck, CalendarX, CreditCard, Send, WifiOff, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { toast, Toaster, type ToasterPosition } from "@/registry/components/feedback/toast-stack"

const POSITIONS: { value: ToasterPosition; label: string }[] = [
  { value: "top-left", label: "Top left" },
  { value: "top-center", label: "Top" },
  { value: "top-right", label: "Top right" },
  { value: "bottom-left", label: "Bottom left" },
  { value: "bottom-center", label: "Bottom" },
  { value: "bottom-right", label: "Bottom right" },
]

const CLIENTS = ["Maya Chen", "Diego Alvarez", "Priya Nair", "Sam Okafor", "Lena Fischer"]
const SERVICES = ["Balayage", "Skin fade", "Gel manicure", "Deep tissue massage", "Brow lamination"]
const TIMES = ["Thu 2:30 PM", "Fri 10:00 AM", "Sat 11:15 AM", "Mon 4:45 PM", "Tue 9:30 AM"]

export default function ToastStackDemo() {
  const [position, setPosition] = React.useState<ToasterPosition>("bottom-right")
  const n = React.useRef(0)
  const next = () => n.current++ % CLIENTS.length
  const invoice = React.useRef(1042)
  const touched = React.useRef(false)

  const confirmed = () => {
    const i = next()
    toast.success("Booking confirmed", { description: `${CLIENTS[i]} · ${SERVICES[i]} · ${TIMES[i]}` })
  }

  const cancelled = () => {
    const i = next()
    toast("Appointment cancelled", {
      description: `${CLIENTS[i]}'s ${SERVICES[i].toLowerCase()} on ${TIMES[i]}`,
      icon: <CalendarX className="size-[18px] text-muted-foreground" />,
      duration: 6000,
      action: { label: "Undo", onClick: () => toast.success("Appointment restored", { description: `${CLIENTS[i]} is back on ${TIMES[i]}` }) },
    })
  }

  const sendInvoice = () => {
    const no = invoice.current++
    toast.promise(
      () => new Promise<number>((resolve, reject) => setTimeout(() => (Math.random() < 0.75 ? resolve(no) : reject(new Error("SMTP timeout"))), 1600)),
      {
        loading: `Sending invoice #${no}…`,
        description: "Emailing a PDF to the client",
        success: (id) => `Invoice #${id} sent`,
        error: () => `Invoice #${no} could not be sent. Try again.`,
        action: { label: "View", onClick: () => toast.info(`Opened invoice #${no}`) },
      },
    )
  }

  const paymentFailed = () =>
    toast.error("Payment failed", {
      description: "Card ending 4242 was declined. The deposit is still due.",
      duration: 7000,
    })

  const offline = () =>
    toast.warning("You're offline", {
      description: "Changes are saved on this device and sync when you reconnect.",
      icon: <WifiOff className="size-[18px] text-amber-600 dark:text-amber-400" />,
    })

  // Plays on its own until the visitor presses something. In an app you would mount <Toaster /> once at the root, without this frame.
  React.useEffect(() => {
    const script = [sendInvoice, confirmed, cancelled, confirmed]
    let i = 0
    const tick = () => {
      if (touched.current || document.hidden) return
      script[i++ % script.length]?.()
    }
    tick()
    const first = window.setTimeout(tick, 500)
    const loop = window.setInterval(tick, 6000)
    return () => {
      window.clearTimeout(first)
      window.clearInterval(loop)
      toast.dismiss()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <div className="flex w-full max-w-lg flex-col items-center gap-5" onPointerDownCapture={() => (touched.current = true)}>
      <div className="relative h-64 w-full overflow-hidden rounded-2xl bg-muted/50 shadow-[var(--pc-well)]">
        <div className="p-4 text-xs text-muted-foreground">Glow Studio · Thu 6 Nov</div>
        <Toaster position={position} className="absolute w-[calc(100%-2rem)] sm:w-[340px]" />
      </div>
      <div className="grid w-full grid-cols-2 gap-2 sm:grid-cols-3">
        <Button variant="outline" onClick={confirmed}>
          <CalendarCheck /> Confirm
        </Button>
        <Button variant="outline" onClick={cancelled}>
          <CalendarX /> Cancel + undo
        </Button>
        <Button variant="outline" onClick={sendInvoice}>
          <Send /> Send invoice
        </Button>
        <Button variant="outline" onClick={paymentFailed}>
          <CreditCard /> Payment failed
        </Button>
        <Button variant="outline" onClick={offline}>
          <WifiOff /> Offline
        </Button>
        <Button variant="ghost" onClick={() => toast.dismiss()}>
          <X /> Clear all
        </Button>
      </div>
      <div className="flex flex-col items-center gap-2">
        <div className="text-xs text-muted-foreground">Position</div>
        <div
          role="radiogroup"
          aria-label="Toaster position"
          onKeyDown={(e) => {
            if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(e.key)) return
            e.preventDefault()
            const i = POSITIONS.findIndex((p) => p.value === position)
            const step = e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 1
            const nextPos = POSITIONS[(i + step + POSITIONS.length) % POSITIONS.length].value
            setPosition(nextPos)
            e.currentTarget.querySelector<HTMLButtonElement>(`[data-value="${nextPos}"]`)?.focus()
          }}
          className="flex flex-wrap justify-center gap-1 rounded-lg border bg-muted/40 p-1"
        >
          {POSITIONS.map((p) => (
            <button
              key={p.value}
              type="button"
              role="radio"
              data-value={p.value}
              tabIndex={position === p.value ? 0 : -1}
              aria-checked={position === p.value}
              onClick={() => {
                toast.dismiss()
                setPosition(p.value)
              }}
              className="rounded-md px-2.5 py-1 text-xs font-medium text-foreground/65 transition-colors outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 aria-checked:bg-background aria-checked:text-foreground aria-checked:shadow-sm"
            >
              {p.label}
            </button>
          ))}
        </div>
        <p className="max-w-sm text-center text-xs text-muted-foreground">
          Hover the stack to expand it and pause the timers. Drag a toast sideways to dismiss. Alt+T focuses it, Esc closes.
        </p>
      </div>
    </div>
  )
}
