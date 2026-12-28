import { readFileSync } from "node:fs"
import { fileURLToPath } from "node:url"
import tailwindcss from "@tailwindcss/vite"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"

const at = (p: string) => fileURLToPath(new URL(p, import.meta.url))
const { paths } = JSON.parse(readFileSync(at("tsconfig.paths.json"), "utf8")).compilerOptions as { paths: Record<string, [string]> }

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: Object.entries(paths).map(([from, [to]]) =>
      from.endsWith("*") ? { find: new RegExp("^" + from.slice(0, -1)), replacement: at(to.slice(0, -1)) } : { find: new RegExp("^" + from + "$"), replacement: at(to) },
    ),
  },
  server: { fs: { allow: [".."] } },
})
