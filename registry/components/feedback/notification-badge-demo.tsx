"use client"

import * as React from "react"
import { Bell, CalendarClock, CheckCheck, Inbox, MessageSquare, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { NotificationBadge } from "@/registry/components/feedback/notification-badge"

const ICON_BUTTON =
  "inline-flex size-10 items-center justify-center rounded-xl border bg-card text-foreground transition-colors outline-none hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50 [&_svg]:size-[18px]"

export default function NotificationBadgeDemo() {
  const [requests, setRequests] = React.useState(3)
  const [messages, setMessages] = React.useState(true)
  const [inbox, setInbox] = React.useState(96)
  const [waitlist, setWaitlist] = React.useState(0)
  const [pulse, setPulse] = React.useState(true)

  return (
    <div className="flex w-full max-w-md flex-col items-center gap-8">
      <div className="flex w-full items-center justify-between rounded-2xl border bg-background px-4 py-3 shadow-sm">
        <div>
          <div className="text-sm font-semibold">Front desk</div>
          <div className="text-xs text-muted-foreground">Glow Studio · Downtown</div>
        </div>
        <div className="flex items-center gap-3">
          <NotificationBadge count={requests} pulse={pulse} label="booking requests">
            <button type="button" className={ICON_BUTTON} aria-label="Booking requests" onClick={() => setRequests(0)}>
              <Bell />
            </button>
          </NotificationBadge>
          <NotificationBadge count={messages ? 1 : 0} dot tone="emerald" label="new messages">
            <button type="button" className={ICON_BUTTON} aria-label="Messages" onClick={() => setMessages(false)}>
              <MessageSquare />
            </button>
          </NotificationBadge>
          <NotificationBadge count={inbox} tone="primary" label="emails">
            <button type="button" className={ICON_BUTTON} aria-label="Inbox" onClick={() => setInbox(0)}>
              <Inbox />
            </button>
          </NotificationBadge>
          <NotificationBadge count={waitlist} tone="amber" label="people on the waitlist">
            <button type="button" className={ICON_BUTTON} aria-label="Waitlist" onClick={() => setWaitlist(0)}>
              <CalendarClock />
            </button>
          </NotificationBadge>
        </div>
      </div>

      <div className="flex flex-col items-center gap-4">
        <div className="flex flex-wrap justify-center gap-2">
          <Button variant="outline" size="sm" onClick={() => setRequests((c) => c + 1)}>
            <Plus /> Booking request
          </Button>
          <Button variant="outline" size="sm" onClick={() => setMessages(true)}>
            <Plus /> Message
          </Button>
          <Button variant="outline" size="sm" onClick={() => setInbox((c) => c + 2)}>
            <Plus /> 2 emails
          </Button>
          <Button variant="outline" size="sm" onClick={() => setWaitlist((c) => c + 1)}>
            <Plus /> Waitlist
          </Button>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <div className="flex items-center gap-2">
            <Switch id="nb-pulse" checked={pulse} onCheckedChange={(v) => setPulse(v)} />
            <Label htmlFor="nb-pulse" className="text-sm">
              Pulse ring
            </Label>
          </div>
          <Button
            size="sm"
            onClick={() => {
              setRequests(0)
              setMessages(false)
              setInbox(0)
              setWaitlist(0)
            }}
          >
            <CheckCheck /> Mark all read
          </Button>
        </div>
        <p className="text-center text-xs text-muted-foreground">Click an icon to clear it. Inbox caps at 99+.</p>
      </div>
    </div>
  )
}
