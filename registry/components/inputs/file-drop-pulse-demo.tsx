"use client"

import * as React from "react"
import { Paperclip, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { FileDropPulse, type FileDropPulseHandle, type UploadItem } from "@/registry/components/inputs/file-drop-pulse"

const MB = 1024 * 1024

const sample = (name: string, bytes: number, type: string) => new File([new Uint8Array(bytes)], name, { type })

export default function FileDropPulseDemo() {
  const drop = React.useRef<FileDropPulseHandle>(null)
  const [items, setItems] = React.useState<UploadItem[]>([])
  const done = items.filter((i) => i.status === "done").length

  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <div className="flex items-end justify-between gap-2">
        <div>
          <h3 className="text-sm font-semibold">Job photos & documents</h3>
          <p className="text-xs text-muted-foreground">Booking #2041 · Maya Chen · Deep clean</p>
        </div>
        <span className="text-xs text-muted-foreground tabular-nums">
          {done}/{items.length} uploaded
        </span>
      </div>
      <FileDropPulse
        ref={drop}
        accept="image/*,.pdf,.csv,.xlsx"
        maxSize={5 * MB}
        maxFiles={6}
        onFilesChange={setItems}
        hint="Photos, PDF or spreadsheets · up to 5 MB each · 6 files max"
        className="[&_.pc-file-drop-pulse-zone]:py-6"
      />
      <div className="flex flex-wrap gap-2">
        <Button
          variant="outline"
          size="sm"
          onClick={() =>
            drop.current?.addFiles([
              sample("kitchen-before.jpg", Math.round(2.4 * MB), "image/jpeg"),
              sample("quote-INV-2041.pdf", 380 * 1024, "application/pdf"),
              sample("supplies-october.csv", 12 * 1024, "text/csv"),
              sample("living-room-panorama.jpg", Math.round(6.2 * MB), "image/jpeg"),
            ])
          }
        >
          <Paperclip /> Add sample files
        </Button>
        <Button variant="ghost" size="sm" onClick={() => drop.current?.clear()} disabled={items.length === 0}>
          <Trash2 /> Clear all
        </Button>
      </div>
    </div>
  )
}
