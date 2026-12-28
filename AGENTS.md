# goodui for coding agents

goodui is a set of React components for shadcn/ui (React 19, Tailwind CSS v4, TypeScript). The source is copied into the user's project; there is no runtime package.

## Install

Any free item by name: `npx shadcn@latest add https://goodui.dev/r/<name>.json`. With `"@goodui": "https://goodui.dev/r/{name}.json"` under `registries` in components.json: `npx shadcn@latest add @goodui/<name>`. The files land in `components/goodui/`.

## Find the right one

- Every item with a one-line description: https://goodui.dev/llms.txt
- The guide of one component, with props, usage and when not to use it: `docs/<group>/<name>.md` here, or `https://goodui.dev/components/<group>/<name>.md`
- MCP server, to search and read from the editor: https://goodui.dev/api/mcp
- Full screens to start from: `examples/src/screens/`

## Rules that save time

- Read the "When not to use" list in the guide before you pick a component.
- Components read shadcn's colour variables. Change the theme in the CSS variables, not in the component.
- Text for screen readers and built-in buttons is in the `labels` prop.
- Motion stops for people who asked for reduced motion. Do not add your own switch for it.
- Pro items answer with a licence error without a key. The names marked "(Pro)" in llms.txt are Pro.
- An effect must not return a promise: write `useEffect(() => { el.scrollIntoView() }, [])` with braces. In current Chrome `scrollIntoView` returns one, and React would call it as a cleanup.
