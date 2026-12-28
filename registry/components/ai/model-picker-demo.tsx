"use client"

import * as React from "react"
import { Cpu, Sparkles } from "lucide-react"
import { ModelPicker, type ModelOption } from "@/registry/components/ai/model-picker"

const MODELS: ModelOption[] = [
  { id: "claude-sonnet-4-5", name: "Claude Sonnet 4.5", provider: "Anthropic", description: "Best balance for agents and coding", speed: 4, quality: 5, context: 200_000, price: { input: 3, output: 15 }, badge: "Recommended" },
  { id: "claude-opus-4-1", name: "Claude Opus 4.1", provider: "Anthropic", description: "Deepest reasoning for hard problems", speed: 2, quality: 5, context: 200_000, price: { input: 15, output: 75 } },
  { id: "claude-haiku-4-5", name: "Claude Haiku 4.5", provider: "Anthropic", description: "Fast and cheap for classification", speed: 5, quality: 3, context: 200_000, price: { input: 1, output: 5 } },
  { id: "gpt-5", name: "GPT-5", provider: "OpenAI", description: "General purpose with long outputs", speed: 3, quality: 5, context: 400_000, price: { input: 1.25, output: 10 } },
  { id: "gpt-5-mini", name: "GPT-5 mini", provider: "OpenAI", description: "Cheaper tier for routine tasks", speed: 5, quality: 3, context: 400_000, price: { input: 0.25, output: 2 } },
  { id: "gemini-2-5-pro", name: "Gemini 2.5 Pro", provider: "Google", description: "Huge context for long documents", speed: 3, quality: 4, context: 1_000_000, price: { input: 1.25, output: 10 } },
  { id: "gemini-2-5-flash", name: "Gemini 2.5 Flash", provider: "Google", description: "Low latency summaries", speed: 5, quality: 3, context: 1_000_000, price: { input: 0.3, output: 2.5 } },
  { id: "llama-local", name: "Llama 4 (local)", provider: "On-device", description: "Runs on the salon's Mac mini, no data leaves", speed: 2, quality: 2, context: 128_000, price: { input: 0, output: 0 }, badge: "Private" },
  { id: "legacy", name: "Legacy summariser", provider: "On-device", description: "Retired on 1 Dec", speed: 1, quality: 1, context: 8_000, disabled: true },
]

const ICONS = { "On-device": <Cpu /> }

export default function ModelPickerDemo() {
  const [value, setValue] = React.useState("claude-sonnet-4-5")
  const [compact, setCompact] = React.useState("claude-haiku-4-5")
  const current = MODELS.find((m) => m.id === value)

  return (
    <div className="flex w-full max-w-xl flex-col gap-6">
      <div className="flex flex-col gap-3 rounded-xl border bg-card p-4 text-card-foreground">
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-sm font-medium">Assistant model</span>
          <ModelPicker models={MODELS} value={value} onValueChange={setValue} providerIcons={ICONS} className="ms-auto" />
        </div>
        {current && (
          <dl className="grid grid-cols-2 gap-x-4 gap-y-1 text-xs sm:grid-cols-4">
            <dt className="text-muted-foreground">Context</dt>
            <dd className="tabular-nums sm:order-none">{current.context ? `${Math.round(current.context / 1000)}K tokens` : "—"}</dd>
            <dt className="text-muted-foreground">Price</dt>
            <dd className="tabular-nums">{current.price ? `$${current.price.input} in · $${current.price.output} out / 1M` : "—"}</dd>
            <dt className="text-muted-foreground">Speed</dt>
            <dd>{current.speed}/5</dd>
            <dt className="text-muted-foreground">Quality</dt>
            <dd>{current.quality}/5</dd>
          </dl>
        )}
        <p className="text-xs text-muted-foreground">Sample pricing in USD per million tokens. Arrow keys move, type to jump, Enter picks, Esc closes.</p>
      </div>

      <div className="flex items-center gap-2 rounded-xl border bg-card p-2 text-card-foreground">
        <span className="grid size-8 place-items-center rounded-lg bg-muted text-muted-foreground">
          <Sparkles className="size-4" aria-hidden="true" />
        </span>
        <span className="text-sm">Compact ghost trigger for toolbars</span>
        <ModelPicker models={MODELS.slice(0, 5)} value={compact} onValueChange={setCompact} variant="ghost" size="sm" align="end" showMeters={false} className="ms-auto" />
      </div>
    </div>
  )
}
