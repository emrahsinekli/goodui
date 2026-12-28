"use client"

import * as React from "react"
import { Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { TypingIndicator } from "@/registry/components/ai/typing-indicator"
import { ChatMessage } from "@/registry/components/ai/chat-message"

export default function TypingIndicatorDemo() {
  const [show, setShow] = React.useState(true)
  const [size, setSize] = React.useState<"sm" | "md" | "lg">("md")

  return (
    <div className="flex w-full max-w-xl flex-col gap-4">
      <div className="flex flex-wrap items-center gap-2">
        <Button variant="outline" size="sm" onClick={() => setShow((s) => !s)}>
          {show ? "Hide" : "Show"}
        </Button>
        <div role="radiogroup" aria-label="Size" className="ms-auto flex rounded-lg border bg-muted/40 p-0.5">
          {(["sm", "md", "lg"] as const).map((s) => (
            <button
              key={s}
              type="button"
              role="radio"
              aria-checked={size === s}
              onClick={() => setSize(s)}
              className="rounded-md px-2.5 py-1 text-xs font-medium text-foreground/65 outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 aria-checked:bg-background aria-checked:text-foreground aria-checked:shadow-sm"
            >
              {s}
            </button>
          ))}
        </div>
      </div>
      <div className="rounded-xl border bg-background p-4">
        <ChatMessage role="user" name="Lena" content="Can you draft the Tuesday promo?" time="15:41" status="sent" animate={false} />
        <div className="mt-3 min-h-[3.5rem]">
          <TypingIndicator names="Aiko" size={size} show={show} avatar={<Sparkles className="text-foreground" />} />
        </div>
      </div>
      <div className="flex flex-col gap-3 rounded-xl border bg-card p-4 text-card-foreground">
        <div className="min-h-6">
          <TypingIndicator variant="inline" names={["Aiko", "Sam"]} size={size} show={show} />
        </div>
        <div className="min-h-6">
          <TypingIndicator variant="inline" names={["Aiko", "Sam", "Lena"]} size={size} show={show} labels={{ typing: (names) => `${names.length} people are typing` }} />
        </div>
        <div className="flex min-h-6 items-center gap-2 text-sm text-muted-foreground">
          <span>Dots only (sentence stays for screen readers)</span>
          <TypingIndicator variant="dots" names="Aiko" size={size} show={show} />
        </div>
      </div>
    </div>
  )
}
