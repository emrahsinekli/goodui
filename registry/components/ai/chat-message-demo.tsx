"use client"

import * as React from "react"
import { RotateCcw } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ChatMessage, type ChatFeedback } from "@/registry/components/ai/chat-message"
import { ChatComposer } from "@/registry/components/ai/chat-composer"
import { StreamingText } from "@/registry/components/ai/streaming-text"

const ANSWER = `**14 clients** haven't rebooked since September. The three with the highest lifetime value:

1. **Maya Chen** — last visit Sep 2, balayage, $180 average ticket
2. **Diego Alvarez** — Aug 28, skin fade, every 3 weeks until then
3. **Priya Nair** — Aug 21, gel manicure

Want me to draft a win-back SMS for them? This is the segment I used:

\`\`\`sql
SELECT c.name, MAX(b.starts_at) AS last_visit
FROM clients c JOIN bookings b ON b.client_id = c.id
GROUP BY c.id
HAVING MAX(b.starts_at) < now() - interval '60 days'
ORDER BY c.lifetime_value DESC;
\`\`\``

const DRAFT = `Here's a first draft for Maya:

"Hi Maya, it's Lena from Glow Studio. Your balayage is due for a refresh — book this month and the gloss treatment is on us. Reply YES and I'll hold Saturday 11:15 for you."

I kept it under 160 characters, so it fits one SMS. Say the word and I'll personalise the other two.`

const REPLIES = [
  "Done — all three drafts are in your Outbox. Diego's mentions his usual Thursday slot, Priya's offers a free nail-art add-on. Review them and hit Send whenever you like.",
  "Scheduled for tomorrow at 10:00, their most-opened hour. I'll report replies and bookings here as they come in.",
]

type Msg = { id: number; role: "user" | "assistant"; text: string; live?: boolean; time?: string }

export default function ChatMessageDemo() {
  const [variant, setVariant] = React.useState<"flat" | "bubble">("flat")
  const [feedback, setFeedback] = React.useState<ChatFeedback>(null)
  const [extra, setExtra] = React.useState<Msg[]>([])
  const [streaming, setStreaming] = React.useState(false)
  const [playKey, setPlayKey] = React.useState(0)
  const [draft, setDraft] = React.useState("")
  const n = React.useRef(0)
  const listRef = React.useRef<HTMLDivElement>(null)

  React.useEffect(() => {
    if (extra.length) listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" })
  }, [extra.length, streaming])

  const send = (text: string) => {
    const id = Date.now()
    const reply = REPLIES[n.current++ % REPLIES.length] ?? ""
    setExtra((m) => [...m, { id, role: "user", text, time: "now" }])
    setStreaming(true)
    window.setTimeout(() => setExtra((m) => [...m, { id: id + 1, role: "assistant", text: reply, live: true }]), 500)
  }

  const replay = () => {
    setExtra([])
    setFeedback(null)
    setStreaming(false)
    setPlayKey((k) => k + 1)
  }

  return (
    <div className="flex w-full max-w-2xl flex-col gap-3">
      <div className="flex flex-wrap items-center gap-2">
        <div role="radiogroup" aria-label="Layout" className="flex rounded-lg border bg-muted/40 p-0.5">
          {(["flat", "bubble"] as const).map((v) => (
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
        <Button variant="outline" size="sm" className="ms-auto" onClick={replay}>
          <RotateCcw /> Replay
        </Button>
      </div>

      <div ref={listRef} className="flex max-h-[440px] flex-col overflow-y-auto rounded-xl border bg-background p-4" key={playKey}>
        <ChatMessage role="system" content="Aiko has access to bookings, clients and the SMS outbox" />
        <ChatMessage role="user" name="Lena" content="Which clients haven't rebooked in the last 60 days?" time="14:02" status="sent" variant={variant} onEdit={() => setDraft("Which clients haven't rebooked in the last 60 days?")} />
        <ChatMessage role="assistant" name="Aiko" time="14:02" content={ANSWER} variant={variant} feedback={feedback} onFeedback={setFeedback} onRetry={replay} />
        <ChatMessage role="user" name="Lena" content="Yes, draft it for the top three. Keep it friendly." variant={variant} grouped status="sent" time="14:03" />
        <ChatMessage role="assistant" name="Aiko" variant={variant} copyText={DRAFT} onFeedback={() => {}} onRetry={replay}>
          <StreamingText text={DRAFT} speed={90} className="block text-[15px] leading-7" />
        </ChatMessage>
        {extra.map((m, i) => {
          const prev = extra[i - 1]
          return m.role === "user" ? (
            <ChatMessage key={m.id} role="user" name="Lena" content={m.text} variant={variant} time={m.time} status="sent" grouped={prev?.role === "user"} />
          ) : (
            <ChatMessage key={m.id} role="assistant" name="Aiko" variant={variant} streaming={streaming} copyText={m.text} onFeedback={() => {}}>
              <StreamingText text={m.text} speed={80} playing={streaming} cursor={false} onComplete={() => setStreaming(false)} className="block text-[15px] leading-7" />
            </ChatMessage>
          )
        })}
      </div>

      <ChatComposer value={draft} onValueChange={setDraft} placeholder="Ask Aiko about clients, bookings or revenue…" streaming={streaming} onStop={() => setStreaming(false)} onSubmit={send} maxTokens={4000} />
    </div>
  )
}
