"use client"

import * as React from "react"
import { ChevronsDownUp, ChevronsUpDown, FileSpreadsheet, FileText, Folder, FolderOpen, ImageIcon, Scissors, Sparkles, Palette, Hand } from "lucide-react"
import { Button } from "@/components/ui/button"
import { TreeExpand, type TreeExpandNode } from "@/registry/components/lists/tree-expand"

const folder = { icon: <Folder />, openIcon: <FolderOpen /> }

const FILES: TreeExpandNode[] = [
  {
    id: "invoices",
    label: "Invoices",
    ...folder,
    children: [
      {
        id: "2026",
        label: "2026",
        ...folder,
        children: [
          { id: "inv-1042", label: "INV-1042 Ava Thompson.pdf", icon: <FileText />, meta: "84 KB" },
          { id: "inv-1043", label: "INV-1043 Noah Kim.pdf", icon: <FileText />, meta: "79 KB" },
          { id: "inv-1044", label: "INV-1044 Hannah Weber.pdf", icon: <FileText />, meta: "91 KB" },
        ],
      },
      { id: "2025", label: "2025", ...folder, children: [{ id: "q4", label: "Q4 summary.xlsx", icon: <FileSpreadsheet />, meta: "1.2 MB" }] },
    ],
  },
  {
    id: "clients",
    label: "Client files",
    ...folder,
    children: [
      { id: "consent", label: "Color consent forms", ...folder, children: [{ id: "c-ava", label: "Ava Thompson.pdf", icon: <FileText />, meta: "212 KB" }] },
      { id: "photos", label: "Before & after", ...folder, children: [{ id: "p-1", label: "balayage-aug.jpg", icon: <ImageIcon />, meta: "2.4 MB" }] },
    ],
  },
  { id: "pricelist", label: "Price list 2026.pdf", icon: <FileText />, meta: "156 KB" },
  { id: "payroll", label: "Payroll (locked)", icon: <FileSpreadsheet />, meta: "—", disabled: true },
]

type Service = { price: number; minutes: number }
const PRICES: Record<string, Service> = {
  "w-cut": { price: 65, minutes: 45 },
  "m-cut": { price: 38, minutes: 30 },
  kids: { price: 25, minutes: 20 },
  balayage: { price: 180, minutes: 150 },
  highlights: { price: 140, minutes: 120 },
  gloss: { price: 55, minutes: 40 },
  gel: { price: 45, minutes: 50 },
  pedicure: { price: 50, minutes: 60 },
  facial: { price: 90, minutes: 60 },
}

const SERVICES: TreeExpandNode[] = [
  {
    id: "hair",
    label: "Hair",
    icon: <Scissors />,
    meta: 3,
    children: [
      { id: "w-cut", label: "Women's haircut", meta: "$65" },
      { id: "m-cut", label: "Men's cut", meta: "$38" },
      { id: "kids", label: "Kids' cut", meta: "$25" },
    ],
  },
  {
    id: "color",
    label: "Color",
    icon: <Palette />,
    meta: 3,
    children: [
      { id: "balayage", label: "Balayage", meta: "$180" },
      { id: "highlights", label: "Full highlights", meta: "$140" },
      { id: "gloss", label: "Gloss treatment", meta: "$55" },
    ],
  },
  {
    id: "nails",
    label: "Nails",
    icon: <Hand />,
    meta: 2,
    children: [
      { id: "gel", label: "Gel manicure", meta: "$45" },
      { id: "pedicure", label: "Spa pedicure", meta: "$50" },
    ],
  },
  { id: "skin", label: "Skin", icon: <Sparkles />, meta: 1, children: [{ id: "facial", label: "Signature facial", meta: "$90" }] },
]

function allParents(list: TreeExpandNode[]): string[] {
  return list.flatMap((n) => (n.children?.length ? [n.id, ...allParents(n.children)] : []))
}

export default function TreeExpandDemo() {
  const [expanded, setExpanded] = React.useState<string[]>(["invoices", "2026"])
  const [file, setFile] = React.useState<TreeExpandNode | null>(null)
  const [service, setService] = React.useState<{ id: string; label: string } | null>({ id: "balayage", label: "Balayage" })
  const parents = React.useMemo(() => allParents(FILES), [])
  const allOpen = parents.every((p) => expanded.includes(p))
  const picked = service ? PRICES[service.id] : undefined

  return (
    <div className="grid w-full max-w-4xl items-start gap-8 md:grid-cols-2">
      <section className="min-w-0 space-y-3">
        <div className="flex items-end justify-between gap-2">
          <div>
            <h2 className="text-sm font-semibold">Documents</h2>
            <p className="text-xs text-muted-foreground">↑ ↓ move · → ← open and close · type to jump</p>
          </div>
          <Button variant="outline" size="sm" onClick={() => setExpanded(allOpen ? [] : parents)}>
            {allOpen ? <ChevronsDownUp /> : <ChevronsUpDown />}
            {allOpen ? "Collapse" : "Expand"} all
          </Button>
        </div>
        <div className="rounded-xl border bg-card p-1.5">
          <TreeExpand
            label="Documents"
            nodes={FILES}
            expanded={expanded}
            onExpandedChange={setExpanded}
            onSelectedChange={(_, node) => setFile(node)}
          />
        </div>
        <p className="truncate text-xs text-muted-foreground" aria-live="polite">
          {file ? `Selected: ${file.label}` : "Nothing selected"}
        </p>
      </section>

      <section className="min-w-0 space-y-3">
        <div>
          <h2 className="text-sm font-semibold">Service menu</h2>
          <p className="text-xs text-muted-foreground">No guides · selection glides between rows</p>
        </div>
        <div className="rounded-xl border bg-card p-1.5">
          <TreeExpand
            label="Services"
            nodes={SERVICES}
            guides={false}
            indent={24}
            defaultExpanded={["color"]}
            selected={service?.id ?? null}
            onSelectedChange={(id, node) => {
              // Categories only open and close; a service is what gets picked.
              if (id && node && !node.children) setService({ id, label: node.label })
            }}
          />
        </div>
        <div className="flex items-center justify-between rounded-xl bg-muted/50 px-3 py-2.5 text-sm">
          <span className="min-w-0 truncate">{service ? service.label : "Pick a service"}</span>
          {picked && (
            <span className="shrink-0 text-foreground/70 tabular-nums">
              {picked.minutes} min · <span className="font-medium text-foreground">${picked.price}</span>
            </span>
          )}
        </div>
      </section>
    </div>
  )
}
