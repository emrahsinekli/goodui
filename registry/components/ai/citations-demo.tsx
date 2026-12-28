"use client"

import * as React from "react"
import { BookOpen, FileText, Shield } from "lucide-react"
import { Citations, CitedText, SourceList, type CitationSource } from "@/registry/components/ai/citations"

const SOURCES: CitationSource[] = [
  { n: 1, title: "Deposits and no-show fees", domain: "help.glowstudio.app", url: "https://example.com/help/deposits", snippet: "New clients pay a 20% deposit at booking. It is refunded automatically when the appointment is cancelled more than 24 hours ahead.", date: "Updated Oct 2026", icon: <BookOpen /> },
  { n: 2, title: "No-show report, September–October", domain: "reports.glowstudio.app", url: "https://example.com/reports/no-shows", snippet: "9 no-shows in September, 3 in October. All three October no-shows were first-time clients who booked via Instagram.", date: "Nov 1, 2026", icon: <FileText /> },
  { n: 3, title: "SMS reminder settings", domain: "help.glowstudio.app", url: "https://example.com/help/reminders", snippet: "Reminders go out 24 hours before the appointment and again 2 hours before. Clients can reply to confirm or reschedule.", date: "Updated Sep 2026", icon: <BookOpen /> },
  { n: 4, title: "Marketing consent and opt-outs", domain: "glowstudio.app/legal", url: "https://example.com/legal/consent", snippet: "Clients who reply STOP are removed from marketing messages within one minute. Appointment reminders are transactional and continue.", date: "Jul 2026", icon: <Shield /> },
]

const ANSWER =
  "No-shows fell from 9 to 3 between September and October [2]. The drop lines up with the 24-hour SMS reminder you switched on in September [3]. The three that still happened were all first-time clients booking through Instagram [2], who don't pay a deposit yet; new clients are only charged 20% when the deposit rule is on [1]. Turning it on for Instagram bookings is allowed, since deposits are transactional and not covered by marketing consent [4]."

export default function CitationsDemo() {
  return (
    <div className="w-full max-w-xl rounded-xl border bg-card p-5 text-card-foreground">
      <Citations sources={SOURCES}>
        <p className="text-[15px] leading-7">
          <CitedText text={ANSWER} />
        </p>
        <p className="mt-2 text-xs text-muted-foreground">Hover or focus a number for the source card. Tab moves between citations; Enter opens the source.</p>
        <SourceList className="mt-4 border-t pt-4" limit={3} />
      </Citations>
    </div>
  )
}
