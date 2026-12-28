// In your project the shadcn CLI puts every component in components/goodui. Here the same imports point at the source
// in ../registry, so a screen in src/screens can be copied into your app as it is. Written from ../registry.json.
import { readFileSync, writeFileSync } from "node:fs"

const { items } = JSON.parse(readFileSync(new URL("../registry.json", import.meta.url), "utf8"))
const paths = {}
for (const item of items)
  for (const f of item.files ?? []) if (f.target) paths["@/" + f.target.replace(/\.tsx?$/, "")] = ["../" + f.path]
Object.assign(paths, { "@/registry/*": ["../registry/*"], "@/components/slotgrid/*": ["../components/slotgrid/*"], "@/*": ["./src/*"] })
writeFileSync(new URL("tsconfig.paths.json", import.meta.url), JSON.stringify({ compilerOptions: { paths } }, null, 2) + "\n")
