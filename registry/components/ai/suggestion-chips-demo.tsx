"use client"

import * as React from "react"
import { CalendarClock, ChartNoAxesCombined, MessageSquareHeart, Receipt, Shuffle, Users } from "lucide-react"
import { Button } from "@/components/ui/button"
import { SuggestionChips, type Suggestion } from "@/registry/components/ai/suggestion-chips"
import { ChatComposer } from "@/registry/components/ai/chat-composer"

const SETS: Suggestion[][] = [
  [
    { label: "Who hasn't rebooked?", prompt: "Which clients haven't rebooked in the last 60 days?", icon: <Users />, hint: "Finds overdue clients by their usual interval" },
    { label: "Draft a win-back SMS", prompt: "Draft a friendly win-back SMS for Maya Chen under 160 characters.", icon: <MessageSquareHeart />, hint: "Short, personal, one tap to send" },
    { label: "Weekly revenue recap", prompt: "Summarise this week's revenue against last week, by service.", icon: <ChartNoAxesCombined />, hint: "Compares by service and by day" },
    { label: "Fill Tuesday afternoon", prompt: "Suggest a promotion to fill Tuesday afternoons for the next two weeks.", icon: <CalendarClock />, hint: "Uses your quietest hours" },
  ],
  [
    { label: "Overdue invoices", prompt: "List invoices overdue by more than 14 days with the amount and client.", icon: <Receipt />, hint: "Amounts, clients and days late" },
    { label: "No-show trend", prompt: "How did no-shows change after SMS reminders went on?", icon: <ChartNoAxesCombined />, hint: "Before and after comparison" },
    { label: "Best time for a promo", prompt: "When do my clients open messages most? Suggest a send time.", icon: <CalendarClock />, hint: "Based on open and reply times" },
    { label: "Top clients this quarter", prompt: "Who are my top 10 clients by revenue this quarter?", icon: <Users />, hint: "Ranked by revenue" },
  ],
]

export default function SuggestionChipsDemo() {
  const [set, setSet] = React.useState(0)
  const [variant, setVariant] = React.useState<"chip" | "card" | "scroll">("chip")
  const [draft, setDraft] = React.useState("")
  const [sent, setSent] = React.useState<string | null>(null)

  return (
    <div className="flex w-full max-w-xl flex-col gap-4">
      <div className="flex flex-wrap items-center gap-2">
        <div role="radiogroup" aria-label="Variant" className="flex rounded-lg border bg-muted/40 p-0.5">
          {(["chip", "card", "scroll"] as const).map((v) => (
            <button
              key={v}
              type="button"
              role="radio"
              aria-checked={variant === v}
              onClick={() => setVariant(v)}
              className="rounded-md px-2.5 py-1 text-xs font-medium text-foreground/65 capitalize outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 aria-checked:bg-background aria-checked:text-foreground aria-checked:shadow-sm"
            >
              {v}
            </button>
          ))}
        </div>
        <Button variant="outline" size="sm" className="ms-auto" onClick={() => setSet((s) => (s + 1) % SETS.length)}>
          <Shuffle /> More ideas
        </Button>
      </div>
      <SuggestionChips suggestions={SETS[set] ?? []} variant={variant} playKey={`${set}-${variant}`} onSelect={(prompt) => setDraft(prompt)} />
      <ChatComposer
        value={draft}
        onValueChange={setDraft}
        placeholder="Pick a suggestion or ask anything…"
        maxTokens={4000}
        onSubmit={(text) => {
          setSent(text)
          setDraft("")
        }}
      />
      {sent && <p className="text-xs text-muted-foreground">Sent: “{sent}”</p>}
    </div>
  )
}
