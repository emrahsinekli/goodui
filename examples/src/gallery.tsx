import * as React from "react"
import { Menu, Moon, Search, Sun } from "lucide-react"
import registry from "../../registry.json"

type Module = Record<string, unknown>
type Entry = { id: string; title: string; group: string; kind: "Screens" | "Components" | "Blocks"; load: () => Promise<Module> }

const titles = Object.fromEntries(registry.items.map((i) => [i.name, i.title]))
const read = (kind: Entry["kind"], files: Record<string, () => Promise<unknown>>): Entry[] =>
  Object.entries(files).map(([path, load]) => {
    const parts = path.split("/")
    const id = parts.at(-1)!.replace(/(-demo)?\.tsx$/, "")
    return { id, kind, group: kind === "Screens" ? "screens" : parts.at(-2)!, title: titles[id] ?? id.replaceAll("-", " ").replace(/^./, (c) => c.toUpperCase()), load: load as Entry["load"] }
  })

const ENTRIES = [
  ...read("Screens", import.meta.glob("./screens/*.tsx")),
  ...read("Components", import.meta.glob("../../registry/components/*/*-demo.tsx")),
  ...read("Blocks", import.meta.glob("../../registry/blocks/*/*.tsx")),
]
const key = (e: Entry) => `${e.kind.toLowerCase()}/${e.id}`
// A demo is the default export; a block exports its component by name.
const pick = (m: Module) => (m.default ?? Object.entries(m).find(([k, v]) => /^[A-Z]/.test(k) && typeof v === "function")?.[1]) as React.ComponentType
const VIEWS = new Map(ENTRIES.map((e) => [key(e), React.lazy(async () => ({ default: pick(await e.load()) }))]))

class Catch extends React.Component<{ children: React.ReactNode }, { error?: Error }> {
  state: { error?: Error } = {}
  static getDerivedStateFromError(error: Error) {
    return { error }
  }
  render() {
    return this.state.error ? <pre role="alert" className="p-6 text-sm text-destructive">{this.state.error.message}</pre> : this.props.children
  }
}

const now = () => decodeURIComponent(location.hash.slice(2)) || "screens/dashboard"

export function Gallery() {
  const [at, setAt] = React.useState(now)
  const [find, setFind] = React.useState("")
  const [open, setOpen] = React.useState(false)
  const [dark, setDark] = React.useState(() => matchMedia("(prefers-color-scheme: dark)").matches)
  React.useEffect(() => {
    const go = () => (setAt(now()), setOpen(false), scrollTo(0, 0))
    addEventListener("hashchange", go)
    return () => removeEventListener("hashchange", go)
  }, [])
  React.useEffect(() => void document.documentElement.classList.toggle("dark", dark), [dark])

  const entry = ENTRIES.find((e) => key(e) === at) ?? ENTRIES[0]!
  const View = VIEWS.get(key(entry))!
  const shown = ENTRIES.filter((e) => (e.title + " " + e.group).toLowerCase().includes(find.trim().toLowerCase()))
  const groups = [...new Set(shown.map((e) => e.kind + "/" + e.group))]
  const command = entry.kind === "Screens" ? `examples/src/screens/${entry.id}.tsx` : `npx shadcn@latest add https://goodui.dev/r/${entry.id}.json`

  return (
    <div className="min-h-svh lg:grid lg:grid-cols-[260px_1fr]">
      <aside className={(open ? "block" : "hidden") + " fixed inset-0 top-14 z-40 overflow-y-auto border-r bg-background p-4 lg:sticky lg:top-0 lg:block lg:h-svh"}>
        <a href="https://goodui.dev" className="mb-4 hidden font-heading text-lg font-semibold lg:block">goodui</a>
        <label className="mb-4 flex h-10 items-center gap-2 rounded-lg border px-3 text-sm focus-within:border-foreground">
          <Search className="size-4 text-muted-foreground" />
          <input value={find} onChange={(e) => setFind(e.target.value)} placeholder={`Search ${ENTRIES.length} examples`} aria-label="Search examples" className="w-full bg-transparent outline-none" />
        </label>
        <nav aria-label="Examples">
          {groups.map((g) => (
            <div key={g} className="mb-4">
              <h2 className="mb-1 px-2 text-xs text-muted-foreground capitalize">{g.startsWith("Blocks") ? g.slice(7).replace("-", " ") + " blocks" : g.split("/")[1]}</h2>
              {shown.filter((e) => e.kind + "/" + e.group === g).map((e) => (
                <a key={key(e)} href={"#/" + key(e)} aria-current={e === entry ? "page" : undefined} className="block rounded-md px-2 py-1.5 text-sm hover:bg-muted aria-[current=page]:bg-muted aria-[current=page]:font-medium">{e.title}</a>
              ))}
            </div>
          ))}
          {!shown.length && <p className="px-2 text-sm text-muted-foreground">Nothing with that name.</p>}
        </nav>
      </aside>
      <div className="min-w-0">
        <header className="sticky top-0 z-30 flex h-14 items-center gap-3 border-b bg-background px-4">
          <button type="button" aria-label="Examples" aria-expanded={open} onClick={() => setOpen(!open)} className="grid size-9 place-items-center rounded-md hover:bg-muted lg:hidden"><Menu className="size-4" /></button>
          <h1 className="font-medium whitespace-nowrap">{entry.title}</h1>
          <code className="hidden min-w-0 truncate text-xs text-muted-foreground sm:block">{command}</code>
          <button type="button" aria-label={dark ? "Light theme" : "Dark theme"} onClick={() => setDark(!dark)} className="ml-auto grid size-9 shrink-0 place-items-center rounded-md hover:bg-muted">{dark ? <Sun className="size-4" /> : <Moon className="size-4" />}</button>
        </header>
        <main className={entry.kind === "Screens" ? "" : "flex min-h-[calc(100svh-3.5rem)] items-center justify-center p-6"}>
          <Catch key={key(entry)}><React.Suspense fallback={null}><View /></React.Suspense></Catch>
        </main>
      </div>
    </div>
  )
}
