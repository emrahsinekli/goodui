"use client"

import * as React from "react"
import { Eye, EyeOff, Link2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { CopyButton } from "@/registry/components/buttons/copy-button"

const KEY = "pk_live_51Hq8sKBrightClean7c2e9fA2"
const CMD = "npx shadcn@latest add https://goodui.com/r/copy-button.json"

export default function CopyButtonDemo() {
  const [reveal, setReveal] = React.useState(false)
  const [copies, setCopies] = React.useState(0)

  return (
    <div className="flex w-full max-w-md min-w-0 flex-col gap-4">
      <div className="grid min-w-0 grid-cols-1 gap-1.5">
        <span className="text-sm font-medium">Booking page</span>
        <div className="flex items-center gap-2">
          <div className="flex h-9 min-w-0 flex-1 items-center gap-2 rounded-lg border bg-muted/40 px-3 text-sm">
            <Link2 className="size-4 shrink-0 text-muted-foreground" />
            <span className="truncate">book.goodui.com/brightclean</span>
          </div>
          <CopyButton value="https://book.goodui.com/brightclean" label="Copy link" copiedLabel="Copied" variant="outline" size="md" onCopied={() => setCopies((c) => c + 1)} />
        </div>
        <span className="text-xs text-muted-foreground">Shared {copies} time{copies === 1 ? "" : "s"} this session</span>
      </div>

      <div className="grid min-w-0 grid-cols-1 gap-1.5">
        <span className="text-sm font-medium">Publishable key</span>
        <div className="flex h-9 items-center gap-1 rounded-lg border ps-3 pe-1">
          <code className="min-w-0 flex-1 truncate font-mono text-xs">{reveal ? KEY : `pk_live_${"•".repeat(18)}${KEY.slice(-4)}`}</code>
          <Button variant="ghost" size="icon-sm" aria-label={reveal ? "Hide key" : "Reveal key"} onClick={() => setReveal((r) => !r)}>
            {reveal ? <EyeOff /> : <Eye />}
          </Button>
          <CopyButton value={KEY} hint="Copy key" />
        </div>
      </div>

      <div className="relative rounded-lg border bg-zinc-950 p-3 pe-11 text-zinc-100 dark:bg-zinc-900">
        {/* Scrollable, so it is focusable and named for keyboard users. */}
        <code
          tabIndex={0}
          role="region"
          aria-label="Install command"
          className="block overflow-x-auto rounded-sm font-mono text-xs leading-5 whitespace-pre outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          <span className="text-zinc-400 select-none">$ </span>
          {CMD}
        </code>
        <CopyButton value={CMD} hint="Copy command" className="absolute end-2 top-2 text-zinc-400 hover:bg-white/10 hover:text-white" />
      </div>

      <div className="flex items-center gap-2 text-sm">
        Invoice
        <span className="inline-flex items-center gap-0.5 rounded-md border bg-muted/40 py-0.5 ps-2 pe-0.5 font-mono text-xs">
          INV-2041
          <CopyButton value="INV-2041" hint="Copy invoice number" className="size-6" />
        </span>
        <span className="text-muted-foreground">· $89.00 · paid</span>
      </div>
    </div>
  )
}
