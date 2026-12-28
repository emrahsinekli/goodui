"use client"

import * as React from "react"
import { CalendarPlus, Code2, FileText, Languages, MessageCircle, Receipt, Search, Sparkles } from "lucide-react"
import { ChatComposer, type ComposerMode, type SlashCommand } from "@/registry/components/ai/chat-composer"
import { ChatMessage } from "@/registry/components/ai/chat-message"
import { StreamingText } from "@/registry/components/ai/streaming-text"
import type { ModelOption } from "@/registry/components/ai/model-picker"
import { GooduiTokens } from "@/lib/goodui-motion"

const COMMANDS: SlashCommand[] = [
  { name: "summarize", description: "Summarise the selected conversation", icon: <FileText /> },
  { name: "schedule", description: "Find a slot and book it", icon: <CalendarPlus /> },
  { name: "invoice", description: "Draft an invoice from a booking", icon: <Receipt /> },
  { name: "translate", description: "Translate the last reply", icon: <Languages /> },
  { name: "sql", description: "Query bookings with SQL", icon: <Code2 /> },
]

const MODELS: ModelOption[] = [
  { id: "sonnet", name: "Claude Sonnet 4.5", provider: "Anthropic", speed: 4, quality: 5, context: 200_000, price: { input: 3, output: 15 } },
  { id: "haiku", name: "Claude Haiku 4.5", provider: "Anthropic", speed: 5, quality: 3, context: 200_000, price: { input: 1, output: 5 } },
  { id: "gpt5", name: "GPT-5", provider: "OpenAI", speed: 3, quality: 5, context: 400_000, price: { input: 1.25, output: 10 } },
]

const MODES: ComposerMode[] = [
  { id: "chat", label: "Chat", icon: <MessageCircle /> },
  { id: "research", label: "Research", icon: <Search /> },
  { id: "agent", label: "Agent", icon: <Sparkles /> },
]

const REPLIES: Record<string, string> = {
  chat: "Sure. Your busiest hour this week is Saturday at 11:00 with 4 overlapping bookings; Tuesday afternoons are nearly empty, so that's the slot to promote.",
  research: "I checked the last 6 months: clients who get an SMS reminder 24 hours ahead no-show 71% less often. The remaining no-shows are mostly first-time Instagram bookings.",
  agent: "Done. I found a 150-minute gap on Saturday at 11:15, held it for Maya and queued the SMS. I'll confirm here once she replies.",
}

type Turn = { id: number; text: string; mode: string; files: number; reply: string }

export default function ChatComposerDemo() {
  const [turns, setTurns] = React.useState<Turn[]>([])
  const [streaming, setStreaming] = React.useState(false)
  const [lastCommand, setLastCommand] = React.useState<string | null>(null)
  const [draft, setDraft] = React.useState("")
  const touched = React.useRef(false)

  // Plays one exchange by itself; any real typing takes over.
  React.useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const text = "Which slot should I promote next week? I keep getting no-shows on Tuesdays, and my Saturdays are full by Wednesday."
    let i = 0
    let id = 0
    const type = () => {
      if (touched.current) return
      i += 1 + (i % 3)
      setDraft(text.slice(0, i))
      if (i < text.length) id = window.setTimeout(type, 26)
      else
        id = window.setTimeout(() => {
          if (touched.current) return
          setDraft("")
          submit(text, { attachments: [] })
        }, 700)
    }
    id = window.setTimeout(type, 900)
    return () => window.clearTimeout(id)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const submit = (text: string, meta: { attachments: unknown[]; model?: string; mode?: string }) => {
    const mode = meta.mode ?? "chat"
    setTurns((t) => [...t.slice(-1), { id: Date.now(), text, mode, files: meta.attachments.length, reply: REPLIES[mode] ?? REPLIES.chat ?? "" }])
    setStreaming(true)
  }

  return (
    <div className="flex w-full max-w-2xl flex-col gap-4">
      <GooduiTokens />
      <div className="min-h-[7rem] rounded-xl bg-background p-4 shadow-[var(--pc-e1)]">
        {turns.length === 0 && (
          <p className="text-sm text-muted-foreground">
            Try typing <code className="rounded bg-muted px-1 font-mono text-xs">/</code> for commands, paste or attach a file, switch the model or mode, then send with Enter or Cmd+Enter. Stop interrupts the reply.
          </p>
        )}
        {turns.map((t) => (
          <React.Fragment key={t.id}>
            <ChatMessage role="user" name="Lena" content={t.text + (t.files ? `  (${t.files} attachment${t.files > 1 ? "s" : ""})` : "")} time="now" status="sent" />
            <ChatMessage role="assistant" name="Aiko" streaming={streaming && t === turns[turns.length - 1]} copyText={t.reply} onFeedback={() => {}}>
              <StreamingText text={t.reply} speed={85} playing={streaming || t !== turns[turns.length - 1]} cursor={false} onComplete={() => setStreaming(false)} className="block text-[15px] leading-7" />
            </ChatMessage>
          </React.Fragment>
        ))}
      </div>
      <ChatComposer
        placeholder="Ask Aiko, or type / for commands…"
        autoFocus
        value={draft}
        onValueChange={(v) => {
          touched.current = true
          setDraft(v)
        }}
        accept="image/*,.pdf,.csv"
        commands={COMMANDS}
        onCommand={(c) => setLastCommand(c.name)}
        models={MODELS}
        modes={MODES}
        maxTokens={8000}
        streaming={streaming}
        onStop={() => setStreaming(false)}
        onSubmit={(text, meta) => {
          setDraft("")
          submit(text, meta)
        }}
        sound
      />
      {lastCommand && <p className="text-xs text-muted-foreground">Last command picked: /{lastCommand}</p>}
    </div>
  )
}
