"use client"

import * as React from "react"
import { RotateCcw } from "lucide-react"
import { Button } from "@/components/ui/button"
import { CodeBlock, type CodeLanguage } from "@/registry/components/ai/code-block"

const SNIPPETS: { id: string; fileName?: string; language: CodeLanguage; code: string; highlight?: number[] }[] = [
  {
    id: "ts",
    fileName: "app/api/bookings/route.ts",
    language: "ts",
    highlight: [9, 10],
    code: `import { NextResponse } from "next/server"
import { depositFor } from "@/lib/pricing"
import { db } from "@/lib/db"

export async function POST(req: Request) {
  const body = await req.json()
  const client = await db.client.find(body.clientId)
  // New Instagram clients pay 20% up front; everyone else pays at the salon.
  const deposit = depositFor(body, client)
  const booking = await db.booking.create({ ...body, deposit, status: deposit ? "awaiting_deposit" : "confirmed" })
  return NextResponse.json({ booking }, { status: 201 })
}`,
  },
  {
    id: "bash",
    fileName: "terminal",
    language: "bash",
    code: `# Install the component and run the pricing tests
npx shadcn@latest add @goodui/code-block
npm run test -- tests/pricing --reporter=dot

export STRIPE_KEY="sk_test_..."   # deposits are charged through Stripe
curl -s https://api.glowstudio.app/bookings | jq '.[] | select(.deposit > 0)'`,
  },
  {
    id: "json",
    fileName: "deposit-rules.json",
    language: "json",
    code: `{
  "rate": 0.2,
  "sources": ["instagram", "walk-in"],
  "refundWindowHours": 24,
  "reminders": [{ "hoursBefore": 24 }, { "hoursBefore": 2, "channel": "sms" }],
  "enabled": true
}`,
  },
  {
    id: "py",
    fileName: "scripts/no_shows.py",
    language: "python",
    code: `import pandas as pd

def no_show_rate(bookings: pd.DataFrame, since: str) -> float:
    """Share of bookings marked no-show since a date."""
    recent = bookings[bookings["starts_at"] >= since]
    return round((recent["status"] == "no_show").mean() * 100, 1)

print(f"No-show rate: {no_show_rate(df, '2026-10-01')}%")`,
  },
]

export default function CodeBlockDemo() {
  const [id, setId] = React.useState("ts")
  const [play, setPlay] = React.useState(0)
  const [lines, setLines] = React.useState(true)
  const snippet = SNIPPETS.find((s) => s.id === id) ?? SNIPPETS[0]!

  return (
    <div className="flex w-full max-w-2xl flex-col gap-3">
      <div className="flex flex-wrap items-center gap-2">
        <div role="radiogroup" aria-label="Snippet" className="flex rounded-lg border bg-muted/40 p-0.5">
          {SNIPPETS.map((s) => (
            <button
              key={s.id}
              type="button"
              role="radio"
              aria-checked={id === s.id}
              onClick={() => {
                setId(s.id)
                setPlay((p) => p + 1)
              }}
              className="rounded-md px-2.5 py-1 text-xs font-medium text-foreground/65 uppercase outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 aria-checked:bg-background aria-checked:text-foreground aria-checked:shadow-sm"
            >
              {s.language}
            </button>
          ))}
        </div>
        <Button variant="outline" size="sm" aria-pressed={lines} onClick={() => setLines((v) => !v)}>
          Line numbers
        </Button>
        <Button variant="outline" size="sm" className="ms-auto" onClick={() => setPlay((p) => p + 1)}>
          <RotateCcw /> Replay
        </Button>
      </div>
      <CodeBlock key={`${snippet.id}-${play}`} code={snippet.code} language={snippet.language} fileName={snippet.fileName} highlightLines={snippet.highlight} showLineNumbers={lines} appear="lines" maxHeight={380} />
      <p className="text-xs text-muted-foreground">Lines 9–10 are highlighted in the TypeScript sample. Copy and wrap live in the header; the tokenizer is built in, or pass your own tokens.</p>
    </div>
  )
}
