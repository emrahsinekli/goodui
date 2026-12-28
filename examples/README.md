# Examples

Everything free in goodui, running: 5 finished screens, 132 component demos and 39 blocks.

```bash
git clone https://github.com/emrahsinekli/goodui.git
cd goodui
npm install
npm run dev
```

## Screens

Each screen is one file made only of free components. The first lines of the file hold the command that adds what it needs, so you can copy the file into your own shadcn/ui project as it is.

| Screen | File | What it shows |
| --- | --- | --- |
| Dashboard | [dashboard.tsx](src/screens/dashboard.tsx) | Figures that roll when the period changes, live orders, area, funnel and donut charts |
| AI assistant | [assistant.tsx](src/screens/assistant.tsx) | Reasoning, two tool calls, a streamed answer, a plan with live steps and a token meter |
| Sign in | [sign-in.tsx](src/screens/sign-in.tsx) | Waiting and refused states, then a one-time code |
| Settings | [settings.tsx](src/screens/settings.tsx) | Tabs, tags, switches, a range slider, a toast and hold to confirm |
| Landing page | [landing.tsx](src/screens/landing.tsx) | Text reveal, rotating words, marquee, spotlight cards, prices and questions |

The data is invented and the backends are stand-ins: look for `signIn`, `checkCode` and `REPLY` and put your own there.

## One component

The demo of a component stands next to its source: `registry/components/numbers/number-flow.tsx` and `number-flow-demo.tsx`. In your project the CLI puts components in `components/goodui`; here [paths.mjs](paths.mjs) points the same imports at `../registry`.
