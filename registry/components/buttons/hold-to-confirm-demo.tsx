"use client"

import * as React from "react"
import { AnimatePresence, motion } from "motion/react"
import { CalendarCheck, Check, RotateCcw, Trash2, XCircle } from "lucide-react"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { HoldToConfirm } from "@/registry/components/buttons/hold-to-confirm"

export default function HoldToConfirmDemo() {
  const [deleted, setDeleted] = React.useState(false)
  const [published, setPublished] = React.useState(false)
  const [cancelled, setCancelled] = React.useState(false)

  return (
    <div className="flex w-full max-w-md flex-col gap-4">
      <div className="relative overflow-hidden rounded-xl border bg-card p-4 shadow-sm">
        <AnimatePresence mode="wait" initial={false}>
          {deleted ? (
            <motion.div
              key="gone"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="flex h-[76px] items-center justify-between gap-3"
            >
              <div className="text-sm">
                <div className="font-medium">Maya Chen was deleted</div>
                <div className="text-muted-foreground">23 bookings archived for 30 days.</div>
              </div>
              <Button variant="outline" size="sm" onClick={() => setDeleted(false)}>
                <RotateCcw /> Undo
              </Button>
            </motion.div>
          ) : (
            <motion.div key="card" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="flex min-w-0 flex-1 items-center gap-3">
                <Avatar className="size-10">
                  <AvatarFallback>MC</AvatarFallback>
                </Avatar>
                <div className="min-w-0">
                  <div className="truncate font-medium">Maya Chen</div>
                  <div className="truncate text-sm text-muted-foreground">23 bookings · $2,140 lifetime</div>
                </div>
              </div>
              <HoldToConfirm
                onConfirm={() => window.setTimeout(() => setDeleted(true), 700)}
                holdingLabel={
                  <>
                    <Trash2 /> Keep holding…
                  </>
                }
                confirmedLabel={
                  <>
                    <Check /> Deleted
                  </>
                }
                resetAfter={0}
              >
                <Trash2 /> Hold to delete client
              </HoldToConfirm>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-3">
        <HoldToConfirm
          variant="default"
          duration={1000}
          onConfirm={() => setPublished(true)}
          confirmedLabel={
            <>
              <Check /> Published
            </>
          }
        >
          <CalendarCheck /> {published ? "Publish again" : "Hold to publish week"}
        </HoldToConfirm>
        <HoldToConfirm
          variant="outline"
          size="sm"
          duration={3000}
          onConfirm={() => setCancelled(true)}
          confirmedLabel="Subscription cancelled"
          resetAfter={2400}
        >
          <XCircle /> {cancelled ? "Cancelled · hold to cancel again" : "Cancel plan (3 s)"}
        </HoldToConfirm>
      </div>
      <p className="text-center text-xs text-muted-foreground">Mouse, touch, or focus and hold Space / Enter. Release early to rewind.</p>
    </div>
  )
}
