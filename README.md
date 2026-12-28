<h1 align="center">goodui</h1>

<p align="center">Free, MIT-licensed animated React components and app blocks for shadcn/ui.<br>You get the source, in your project. No runtime package.<br>React 19, Tailwind CSS v4, TypeScript.</p>

<p align="center">
  <a href="https://goodui.dev"><b>Live previews</b></a> &nbsp;·&nbsp;
  <a href="#install"><b>Install</b></a> &nbsp;·&nbsp;
  <a href="#whats-here"><b>What's here</b></a> &nbsp;·&nbsp;
  <a href="#run-the-examples"><b>Examples</b></a> &nbsp;·&nbsp;
  <a href="#icons"><b>Icons</b></a> &nbsp;·&nbsp;
  <a href="#templates"><b>Templates</b></a> &nbsp;·&nbsp;
  <a href="https://goodui.dev/pricing"><b>Pro</b></a>
</p>

<p align="center">
  <a href="./LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-111111?style=flat-square"></a>
  <img alt="132 components" src="https://img.shields.io/badge/components-132-111111?style=flat-square">
  <img alt="39 blocks" src="https://img.shields.io/badge/blocks-39-111111?style=flat-square">
</p>

<a href="https://goodui.dev/blocks/scheduling#resource-timeline"><img src=".github/assets/resource-timeline.gif" alt="Resource timeline block: a booking dragged along a staff schedule" width="100%"></a>

<p align="center"><sub>Resource timeline: drag, resize, conflicts, click to book. <a href="https://goodui.dev/blocks/scheduling#resource-timeline">Try it live</a>.</sub></p>

<p align="center">If goodui saves you time, a star helps other developers find it.</p>

## Showcase

Recorded from the live previews at [goodui.dev](https://goodui.dev). Everything shown here is free and in this repository.

<table>
<tr>
<td width="50%" valign="top"><a href="https://goodui.dev/components/numbers/number-flow"><img src=".github/assets/number-flow.gif" alt="Number flow: Digits roll to the new value." width="100%"></a><br><a href="https://goodui.dev/components/numbers/number-flow"><b>Number flow</b></a><br><sub>Digits roll to the new value.</sub></td>
<td width="50%" valign="top"><a href="https://goodui.dev/components/buttons/hold-to-confirm"><img src=".github/assets/hold-to-confirm.gif" alt="Hold to confirm: Press and hold for destructive actions." width="100%"></a><br><a href="https://goodui.dev/components/buttons/hold-to-confirm"><b>Hold to confirm</b></a><br><sub>Press and hold for destructive actions.</sub></td>
</tr>
<tr>
<td width="50%" valign="top"><a href="https://goodui.dev/components/charts/donut-chart"><img src=".github/assets/donut-chart.gif" alt="Donut chart: Segments and the total animate together." width="100%"></a><br><a href="https://goodui.dev/components/charts/donut-chart"><b>Donut chart</b></a><br><sub>Segments and the total animate together.</sub></td>
<td width="50%" valign="top"><a href="https://goodui.dev/components/navigation/tabs-indicator"><img src=".github/assets/tabs-indicator.gif" alt="Tabs indicator: An indicator that slides between tabs." width="100%"></a><br><a href="https://goodui.dev/components/navigation/tabs-indicator"><b>Tabs indicator</b></a><br><sub>An indicator that slides between tabs.</sub></td>
</tr>
<tr>
<td width="50%" valign="top"><a href="https://goodui.dev/components/backgrounds/aurora"><img src=".github/assets/aurora.gif" alt="Aurora: An ambient background for heroes." width="100%"></a><br><a href="https://goodui.dev/components/backgrounds/aurora"><b>Aurora</b></a><br><sub>An ambient background for heroes.</sub></td>
<td width="50%" valign="top"><b>132 components, 39 blocks</b><br><sub>See the <a href="https://goodui.dev/components">full gallery</a>.</sub></td>
</tr>
</table>

## Run the examples

Five finished screens, the 132 component demos and the 39 blocks run from this repository:

```bash
git clone https://github.com/emrahsinekli/goodui.git
cd goodui && npm install && npm run dev
```

Each screen is one file made only of free components, with the install command in its first lines. Copy it into your app and put your data in.

<table>
<tr>
<td width="50%" valign="top"><a href="examples/src/screens/dashboard.tsx"><img src=".github/assets/screens/dashboard.webp" alt="Dashboard: Figures that roll when the period changes, live orders, four kinds of chart." width="100%"></a><br><a href="examples/src/screens/dashboard.tsx"><b>Dashboard</b></a><br><sub>Figures that roll when the period changes, live orders, four kinds of chart.</sub></td>
<td width="50%" valign="top"><a href="examples/src/screens/assistant.tsx"><img src=".github/assets/screens/assistant.webp" alt="AI assistant: Reasoning, tool calls, a streamed answer and a plan with live steps." width="100%"></a><br><a href="examples/src/screens/assistant.tsx"><b>AI assistant</b></a><br><sub>Reasoning, tool calls, a streamed answer and a plan with live steps.</sub></td>
</tr>
<tr>
<td width="50%" valign="top"><a href="examples/src/screens/settings.tsx"><img src=".github/assets/screens/settings.webp" alt="Settings: Tabs, tags, switches, a range slider and hold to confirm." width="100%"></a><br><a href="examples/src/screens/settings.tsx"><b>Settings</b></a><br><sub>Tabs, tags, switches, a range slider and hold to confirm.</sub></td>
<td width="50%" valign="top"><a href="examples/src/screens/landing.tsx"><img src=".github/assets/screens/landing.webp" alt="Landing page: Text reveal, marquee, spotlight cards, prices and questions." width="100%"></a><br><a href="examples/src/screens/landing.tsx"><b>Landing page</b></a><br><sub>Text reveal, marquee, spotlight cards, prices and questions.</sub></td>
</tr>
</table>

The fifth is a [sign-in page](examples/src/screens/sign-in.tsx) with a one-time code. More in [examples/README.md](examples/README.md).

## Icons

123 icons on a 24 px grid, MIT licensed, in one file with no dependency, and each of them in ten styles: line, solid, duotone, bulk, colour, gradient, glass, block, neon and sticker. A style is one prop on the same icon, so there is no second set to keep in step. Every icon can draw itself stroke by stroke and has its own small motion (a bell rings, an arrow steps, a heart beats), in CSS only, and its style joins in: a block is pressed, a neon tube flickers on. The names match lucide-react. There is a React Native file too, with the same ten styles.

<a href="https://goodui.dev/icons"><img src=".github/assets/icon-styles.png" alt="Twelve of the free goodui icons in the ten styles" width="100%"></a>

```bash
npx shadcn@latest add https://goodui.dev/r/icons.json          # React
npx shadcn@latest add https://goodui.dev/native/r/icons.json   # React Native
```

```tsx
import { BellIcon, CheckIcon, HeartIcon } from "@/components/goodui/goodui-icons"

<button><CheckIcon draw /> Save</button>
<button><BellIcon animate /> Alerts</button>
<HeartIcon variant="solid" />
<HeartIcon variant="glass" hue="pink" />
<CheckIcon weight="bold" />
```

`draw` and `animate` play when the button is hovered or focused. Both also take `"hover"` and `"mount"`, and `animate` takes `"loop"`. `variant` picks the style, `hue` one of ten colour families for the colour styles (every icon has a default that suits it), and `weight` one of four line weights, thin to bold.

<a href="https://goodui.dev/icons"><img src=".github/assets/icons.png" alt="The 123 free goodui icons" width="100%"></a>

This is the Core pack. Nine more packs with 444 icons (developer and AI, money and shops, messages and media, maps and weather, editors, health and bookings, office and learning, food and home, games and sport) come with [goodui Pro](https://goodui.dev/pricing). [Search all 567](https://goodui.dev/icons).

### Colour icons

Pop is a second set on the same grid: flat, filled icons built from layers that move on their own. The clapper swings inside the bell, the flame flickers under the rocket, the dots in the chat bubble hop one after another. 16 are free and MIT licensed.

<a href="https://goodui.dev/icons"><img src=".github/assets/color-icons.png" alt="The 16 free goodui colour icons" width="100%"></a>

```bash
npx shadcn@latest add https://goodui.dev/r/color-icons.json
```

```tsx
import { BellColorIcon, RocketColorIcon } from "@/components/goodui/goodui-color-icons"

<RocketColorIcon size="xl" animate="loop" />
<button><BellColorIcon animate /> Alerts</button>
```

`size` takes `xs`, `sm`, `md`, `lg`, `xl`, `2xl` or a number of pixels. `variant="mono"` draws the same icon in the colour of the text. 32 more colour icons come with [goodui Pro](https://goodui.dev/pricing).

## Install

You need a React project with Tailwind CSS 4 and [shadcn/ui](https://ui.shadcn.com/docs/installation) set up. Then add anything by URL:

```bash
npx shadcn@latest add https://goodui.dev/r/number-flow.json
npx shadcn@latest add https://goodui.dev/r/resource-timeline.json
```

Or register the namespace once in `components.json`:

```json
{
  "registries": {
    "@goodui": "https://goodui.dev/r/{name}.json"
  }
}
```

```bash
npx shadcn@latest add @goodui/hold-to-confirm
```

Components land in `components/goodui/`, and their dependencies come along. The source is yours to edit.

## With an AI agent

Claude Code, Cursor, Codex and others can search and install goodui by themselves:

- **MCP server:** `https://goodui.dev/api/mcp` (Streamable HTTP). In Claude Code: `claude mcp add --transport http goodui https://goodui.dev/api/mcp`
- **Skill:** `npx skills add emrahsinekli/goodui-skill` sets a design direction, installs components, then checks the page in a real browser
- **Plain text:** [llms.txt](https://goodui.dev/llms.txt) lists every item, and each component page has a Markdown version
- **In this repository:** [AGENTS.md](AGENTS.md)

## Questions

**Is it free for commercial work?** Yes. Everything in this repository is MIT licensed. Change it and ship it in client work.

**Does it replace shadcn/ui?** No, it sits on top. It reads the same CSS variables and installs with the same CLI, next to the components you already have.

**Does it work without Next.js?** Yes. The examples here are a Vite app. Any React 19 project with Tailwind CSS v4 works.

**Which animation library does it use?** [Motion](https://motion.dev) where a spring or a layout change needs it, CSS everywhere else. Motion is reduced for people who asked for that.

**How does it compare with other libraries?** [Twelve shadcn/ui libraries side by side](https://goodui.dev/shadcn-component-libraries), with prices and sources.

## Guides

What to use for one job, with the good free options from other projects too:

[Timeline](https://goodui.dev/shadcn/timeline) · [File tree](https://goodui.dev/shadcn/file-tree) · [Time picker](https://goodui.dev/shadcn/time-picker) · [Sidebar](https://goodui.dev/shadcn/sidebar) · [Command palette](https://goodui.dev/shadcn/command-palette) · [Multi-select](https://goodui.dev/shadcn/multi-select) · [Login page](https://goodui.dev/shadcn/login-page) · [Pricing page](https://goodui.dev/shadcn/pricing-page) · [World map](https://goodui.dev/shadcn/world-map) · [AI agent dashboard](https://goodui.dev/shadcn/ai-agent-dashboard) · [Dashboard](https://goodui.dev/shadcn/dashboard) · [Data table](https://goodui.dev/shadcn/data-table) · [Charts](https://goodui.dev/shadcn/charts) · [AI chat](https://goodui.dev/shadcn/ai-chat) · [Calendar](https://goodui.dev/shadcn/calendar) · [Forms](https://goodui.dev/shadcn/forms) · [Kanban](https://goodui.dev/shadcn/kanban) · [File upload](https://goodui.dev/shadcn/file-upload) · [Editor](https://goodui.dev/shadcn/editor) · [Node editor](https://goodui.dev/shadcn/node-editor)

## What's here

### Blocks (39)

| Category | Blocks |
| --- | --- |
| Scheduling & Booking | [Week scheduler](https://goodui.dev/blocks/scheduling#scheduler-week), [Resource timeline](https://goodui.dev/blocks/scheduling#resource-timeline), [Slot picker](https://goodui.dev/blocks/scheduling#slot-picker), [Today's schedule](https://goodui.dev/blocks/scheduling#today-schedule), [Day agenda](https://goodui.dev/blocks/scheduling#day-agenda), [Waitlist manager](https://goodui.dev/blocks/scheduling#waitlist-manager) |
| Dashboards & Stats | [KPI cards](https://goodui.dev/blocks/dashboard#kpi-cards), [Activity heatmap](https://goodui.dev/blocks/dashboard#activity-heatmap) |
| Forms & Settings | [Notification settings](https://goodui.dev/blocks/settings#notification-settings), [Profile settings](https://goodui.dev/blocks/settings#profile-settings), [Localization settings](https://goodui.dev/blocks/settings#localization-settings) |
| App Shell & Navigation | [Page header actions](https://goodui.dev/blocks/app-shell#page-header-actions) |
| Tables & Lists | [Contacts directory](https://goodui.dev/blocks/tables#contacts-directory), [Approvals queue](https://goodui.dev/blocks/tables#approvals-queue), [Schema browser](https://goodui.dev/blocks/tables#schema-browser), [Export center](https://goodui.dev/blocks/tables#export-center) |
| Onboarding & Empty States | [Setup checklist](https://goodui.dev/blocks/onboarding#setup-checklist), [Empty states](https://goodui.dev/blocks/onboarding#empty-states), [Import progress](https://goodui.dev/blocks/onboarding#import-progress) |
| Billing | [Usage meters](https://goodui.dev/blocks/billing#usage-meters), [Usage alerts](https://goodui.dev/blocks/billing#usage-alerts) |
| Authentication | [Split sign-in](https://goodui.dev/blocks/auth#sign-in-split), [OTP verification](https://goodui.dev/blocks/auth#otp-verify), [Password reset](https://goodui.dev/blocks/auth#password-reset), [Magic link sent](https://goodui.dev/blocks/auth#magic-link-sent) |
| Notifications & Activity | [Activity feed](https://goodui.dev/blocks/notifications#activity-feed), [What's new](https://goodui.dev/blocks/notifications#whats-new) |
| AI Chat | [Prompt composer](https://goodui.dev/blocks/ai#prompt-composer), [Prompt library](https://goodui.dev/blocks/ai#prompt-library), [Fine-tune job list](https://goodui.dev/blocks/ai#fine-tune-jobs) |
| Service Business | [Client profile](https://goodui.dev/blocks/booking#client-profile), [Gift card issue](https://goodui.dev/blocks/booking#gift-card-issue), [Consent form with signature](https://goodui.dev/blocks/booking#consent-form) |
| Marketing Site | [Hero with product shot](https://goodui.dev/blocks/marketing#hero-product-shot), [Logo cloud marquee](https://goodui.dev/blocks/marketing#logo-cloud-marquee), [FAQ accordion](https://goodui.dev/blocks/marketing#faq-accordion), [Stats band with counting numbers](https://goodui.dev/blocks/marketing#stats-band), [Newsletter signup](https://goodui.dev/blocks/marketing#newsletter-signup) |
| Commerce | [Order tracking](https://goodui.dev/blocks/commerce#order-tracking) |

### Components (132)

Each link opens a usage guide.

<details><summary><b>numbers</b> (8)</summary>

[Number flow](docs/numbers/number-flow.md) · [Counter up](docs/numbers/counter-up.md) · [Usage meter](docs/numbers/meter.md) · [Progress](docs/numbers/progress.md) · [Circular progress](docs/numbers/circular-progress.md) · [Sparkline draw](docs/numbers/sparkline-draw.md) · [Delta badge](docs/numbers/delta-badge.md) · [Cell flash](docs/numbers/cell-flash.md)

</details>
<details><summary><b>buttons</b> (10)</summary>

[Shimmer button](docs/buttons/shimmer-button.md) · [Ripple button](docs/buttons/ripple-button.md) · [Rainbow button](docs/buttons/rainbow-button.md) · [Border beam button](docs/buttons/border-beam-button.md) · [Magnetic button](docs/buttons/magnetic-button.md) · [Stateful button](docs/buttons/stateful-button.md) · [Copy button](docs/buttons/copy-button.md) · [Hold to confirm](docs/buttons/hold-to-confirm.md) · [Liquid glass button](docs/buttons/liquid-glass-button.md) · [Theme toggle](docs/buttons/theme-toggle.md)

</details>
<details><summary><b>navigation</b> (6)</summary>

[Tabs indicator](docs/navigation/tabs-indicator.md) · [Segmented control](docs/navigation/segmented-control.md) · [Stepper](docs/navigation/stepper.md) · [Dock](docs/navigation/dock.md) · [Bottom navigation](docs/navigation/bottom-nav.md) · [Command palette morph](docs/navigation/command-palette-morph.md)

</details>
<details><summary><b>overlays</b> (5)</summary>

[Morphing dialog](docs/overlays/morphing-dialog.md) · [Spring drawer](docs/overlays/drawer-spring.md) · [Popover morph](docs/overlays/popover-morph.md) · [Animated tooltip](docs/overlays/tooltip-animated.md) · [Stagger dropdown](docs/overlays/dropdown-stagger.md)

</details>
<details><summary><b>lists</b> (6)</summary>

[Accordion height](docs/lists/accordion-height.md) · [List reorder](docs/lists/list-reorder.md) · [Table row presence](docs/lists/table-row-presence.md) · [Animated list](docs/lists/animated-list.md) · [Tree expand](docs/lists/tree-expand.md) · [Expandable row list](docs/lists/expandable-row-list.md)

</details>
<details><summary><b>inputs</b> (10)</summary>

[Tag input](docs/inputs/tag-input.md) · [OTP input](docs/inputs/otp-input.md) · [Floating label input](docs/inputs/floating-label-input.md) · [Vanish input](docs/inputs/vanish-input.md) · [Input shake](docs/inputs/input-shake.md) · [Spring switch](docs/inputs/switch-spring.md) · [Drawn checkbox](docs/inputs/checkbox-draw.md) · [Slider with tooltip](docs/inputs/slider-tooltip.md) · [Expanding search](docs/inputs/search-expand.md) · [File drop zone](docs/inputs/file-drop-pulse.md)

</details>
<details><summary><b>text</b> (9)</summary>

[Text reveal](docs/text/text-reveal.md) · [Typewriter](docs/text/typewriter.md) · [Word rotate](docs/text/word-rotate.md) · [Shiny text](docs/text/shiny-text.md) · [Gradient text](docs/text/gradient-text.md) · [Scramble text](docs/text/scramble-text.md) · [Highlighter](docs/text/highlighter.md) · [Text morph](docs/text/text-morph.md) · [Scroll velocity](docs/text/scroll-velocity.md)

</details>
<details><summary><b>cards</b> (6)</summary>

[Spotlight card](docs/cards/spotlight-card.md) · [Tilt card](docs/cards/tilt-card.md) · [Border beam](docs/cards/border-beam.md) · [Glow border](docs/cards/glow-border.md) · [Progressive blur](docs/cards/progressive-blur.md) · [Expandable card](docs/cards/expandable-card.md)

</details>
<details><summary><b>backgrounds</b> (5)</summary>

[Dot grid](docs/backgrounds/dot-grid.md) · [Flickering grid](docs/backgrounds/flickering-grid.md) · [Aurora](docs/backgrounds/aurora.md) · [Particles](docs/backgrounds/particles.md) · [Marquee](docs/backgrounds/marquee.md)

</details>
<details><summary><b>feedback</b> (7)</summary>

[Toast stack](docs/feedback/toast-stack.md) · [Notification badge](docs/feedback/notification-badge.md) · [Skeleton auto](docs/feedback/skeleton-auto.md) · [Spinners](docs/feedback/spinners.md) · [Multi-step loader](docs/feedback/multi-step-loader.md) · [Confetti](docs/feedback/confetti.md) · [Success check](docs/feedback/success-check.md)

</details>
<details><summary><b>core</b> (30)</summary>

[Button](docs/core/button.md) · [Badge](docs/core/badge.md) · [Card](docs/core/card.md) · [Input](docs/core/input.md) · [Avatar](docs/core/avatar.md) · [Alert](docs/core/alert.md) · [Tabs](docs/core/tabs.md) · [Switch](docs/core/switch.md) · [Checkbox & Radio](docs/core/checkbox.md) · [Separator](docs/core/separator.md) · [Breadcrumb](docs/core/breadcrumb.md) · [Pagination](docs/core/pagination.md) · [Heading](docs/core/heading.md) · [Text](docs/core/text.md) · [Link](docs/core/link.md) · [Kbd](docs/core/kbd.md) · [Stat Card](docs/core/stat-card.md) · [Select](docs/core/select.md) · [Dialog & Sheet](docs/core/dialog.md) · [Tooltip](docs/core/tooltip.md) · [Popover](docs/core/popover.md) · [Dropdown Menu](docs/core/dropdown-menu.md) · [Combobox](docs/core/combobox.md) · [Date Picker](docs/core/date-picker.md) · [Multi-step Form](docs/core/multi-step-form.md) · [Number Input](docs/core/number-input.md) · [Rating](docs/core/rating.md) · [Toggle Group](docs/core/toggle-group.md) · [Table](docs/core/table.md) · [Data Grid](docs/core/data-grid.md)

</details>
<details><summary><b>ai</b> (16)</summary>

[Chat message](docs/ai/chat-message.md) · [Streaming text](docs/ai/streaming-text.md) · [Tool call](docs/ai/tool-call.md) · [Reasoning block](docs/ai/reasoning-block.md) · [Model picker](docs/ai/model-picker.md) · [Chat composer](docs/ai/chat-composer.md) · [Citations](docs/ai/citations.md) · [Agent plan](docs/ai/agent-plan.md) · [Token meter](docs/ai/token-meter.md) · [Voice orb](docs/ai/voice-orb.md) · [Diff view](docs/ai/diff-view.md) · [Code block](docs/ai/code-block.md) · [Suggestion chips](docs/ai/suggestion-chips.md) · [Thread list](docs/ai/thread-list.md) · [Eval score](docs/ai/eval-score.md) · [Typing indicator](docs/ai/typing-indicator.md)

</details>
<details><summary><b>charts</b> (14)</summary>

[Area chart](docs/charts/area-chart.md) · [Line chart](docs/charts/line-chart.md) · [Bar chart](docs/charts/bar-chart.md) · [Donut chart](docs/charts/donut-chart.md) · [Radial progress](docs/charts/radial-progress.md) · [Heatmap](docs/charts/heatmap.md) · [Funnel chart](docs/charts/funnel-chart.md) · [Gauge](docs/charts/gauge.md) · [Bump chart](docs/charts/bump-chart.md) · [Treemap](docs/charts/treemap.md) · [Timeline chart](docs/charts/timeline-chart.md) · [Waterfall chart](docs/charts/waterfall-chart.md) · [KPI trend](docs/charts/kpi-trend.md) · [Chart legend](docs/charts/chart-legend.md)

</details>

Also included: the scheduler engine (`components/slotgrid`), shared motion tokens, optional UI sounds, and 19 language packs for component labels.

## Templates

Finished pages you start from instead of a blank file: four complete Next.js sites with a [live preview](https://goodui.dev/templates), 65 landing pages and dashboards across 14 design kits, and 10 React Native app templates. Each kit has its own page model, navigation, type and motion. They ship as Next.js and Tailwind source with [goodui Pro](https://goodui.dev/pricing).

<table>
<tr>
<td width="50%" valign="top"><a href="https://goodui.dev/kits/index/coding-agent"><img src=".github/assets/templates/index-coding-agent.jpg" alt="Fixup: Index kit. A git log that is the page: accept a hunk and the page changes." width="100%"></a><br><a href="https://goodui.dev/kits/index/coding-agent"><b>Fixup</b></a><br><sub>Index kit. A git log that is the page: accept a hunk and the page changes.</sub></td>
<td width="50%" valign="top"><a href="https://goodui.dev/kits/atlas/visibility"><img src=".github/assets/templates/atlas-visibility.jpg" alt="Landfall: Atlas kit. A nautical chart where answer engines are islands." width="100%"></a><br><a href="https://goodui.dev/kits/atlas/visibility"><b>Landfall</b></a><br><sub>Atlas kit. A nautical chart where answer engines are islands.</sub></td>
</tr>
<tr>
<td width="50%" valign="top"><a href="https://goodui.dev/kits/strata/appsec"><img src=".github/assets/templates/strata-appsec.jpg" alt="Lightproof: Strata kit. One request falls through five layers of film." width="100%"></a><br><a href="https://goodui.dev/kits/strata/appsec"><b>Lightproof</b></a><br><sub>Strata kit. One request falls through five layers of film.</sub></td>
<td width="50%" valign="top"><a href="https://goodui.dev/kits/marginalia/contract"><img src=".github/assets/templates/marginalia-contract.jpg" alt="Whereas: Marginalia kit. A contract with an AI collaborator in the margin." width="100%"></a><br><a href="https://goodui.dev/kits/marginalia/contract"><b>Whereas</b></a><br><sub>Marginalia kit. A contract with an AI collaborator in the margin.</sub></td>
</tr>
<tr>
<td width="50%" valign="top"><a href="https://goodui.dev/kits/one-window/approvals"><img src=".github/assets/templates/one-window-approvals.jpg" alt="Countersign: One Window kit. One product window stays pinned while you scroll." width="100%"></a><br><a href="https://goodui.dev/kits/one-window/approvals"><b>Countersign</b></a><br><sub>One Window kit. One product window stays pinned while you scroll.</sub></td>
<td width="50%" valign="top"><a href="https://goodui.dev/kits/lumen/finance"><img src=".github/assets/templates/lumen-finance.jpg" alt="Noonmark: Lumen kit. A sundial whose shadow falls on the year you stop working." width="100%"></a><br><a href="https://goodui.dev/kits/lumen/finance"><b>Noonmark</b></a><br><sub>Lumen kit. A sundial whose shadow falls on the year you stop working.</sub></td>
</tr>
</table>

<p align="center"><a href="https://goodui.dev/kits"><b>See all 65 pages, with recordings</b></a></p>

## Pro

This repository holds the free part of goodui. [goodui Pro](https://goodui.dev/pricing) adds **270 Pro components**, 111 more blocks, the templates above and the React Native screens and apps. None of that is in this repository: Pro installs with the same shadcn CLI and a license key.

### Muster

70 parts made of the same small dots: nine full pages (four of them dashboards), charts, a table, a board, form controls, dialogs, navigation and 69 icons. In the shop dashboard every dot is one order, and choosing "Country" makes the orders walk into countries. The colours, the shape of the dots and the speed are set in one place. [See it live](https://goodui.dev/muster).

<table>
<tr>
<td width="50%" valign="top"><a href="https://goodui.dev/components/pro/muster-dashboard"><img src=".github/assets/muster/dashboard.webp" alt="Shop dashboard: Every dot is an order." width="100%"></a><br><a href="https://goodui.dev/components/pro/muster-dashboard"><b>Shop dashboard</b></a><br><sub>Every dot is an order.</sub></td>
<td width="50%" valign="top"><a href="https://goodui.dev/components/pro/muster-agents-dashboard"><img src=".github/assets/muster/agents-dashboard.webp" alt="AI agents dashboard: Every dot is a task. One that is stuck walks out and asks you." width="100%"></a><br><a href="https://goodui.dev/components/pro/muster-agents-dashboard"><b>AI agents dashboard</b></a><br><sub>Every dot is a task. One that is stuck walks out and asks you.</sub></td>
</tr>
<tr>
<td width="50%" valign="top"><a href="https://goodui.dev/components/pro/muster-saas-dashboard"><img src=".github/assets/muster/saas-dashboard.webp" alt="SaaS dashboard: Revenue, funnel, plans and renewals." width="100%"></a><br><a href="https://goodui.dev/components/pro/muster-saas-dashboard"><b>SaaS dashboard</b></a><br><sub>Revenue, funnel, plans and renewals.</sub></td>
<td width="50%" valign="top"><a href="https://goodui.dev/components/pro/muster-landing"><img src=".github/assets/muster/landing.webp" alt="Landing page: The dots answer the next question as you scroll." width="100%"></a><br><a href="https://goodui.dev/components/pro/muster-landing"><b>Landing page</b></a><br><sub>The dots answer the next question as you scroll.</sub></td>
</tr>
<tr>
<td width="50%" valign="top"><a href="https://goodui.dev/components/pro/muster-analytics-dashboard"><img src=".github/assets/muster/analytics-dashboard.webp" alt="Web analytics: Visitors, a world map, pages and paths." width="100%"></a><br><a href="https://goodui.dev/components/pro/muster-analytics-dashboard"><b>Web analytics</b></a><br><sub>Visitors, a world map, pages and paths.</sub></td>
<td width="50%" valign="top"><a href="https://goodui.dev/components/pro/muster-flow"><img src=".github/assets/muster/flow.webp" alt="Flow: Every dot is a visitor on the way." width="100%"></a><br><a href="https://goodui.dev/components/pro/muster-flow"><b>Flow</b></a><br><sub>Every dot is a visitor on the way.</sub></td>
</tr>
<tr>
<td width="50%" valign="top"><a href="https://goodui.dev/components/pro/muster-map"><img src=".github/assets/muster/map.webp" alt="World map: One file, no map service." width="100%"></a><br><a href="https://goodui.dev/components/pro/muster-map"><b>World map</b></a><br><sub>One file, no map service.</sub></td>
<td width="50%" valign="top"><a href="https://goodui.dev/components/pro/muster-pricing"><img src=".github/assets/muster/pricing.webp" alt="Pricing page: Your team walks to the plan that holds it." width="100%"></a><br><a href="https://goodui.dev/components/pro/muster-pricing"><b>Pricing page</b></a><br><sub>Your team walks to the plan that holds it.</sub></td>
</tr>
</table>

### Single pieces

<table>
<tr>
<td width="50%" valign="top"><a href="https://goodui.dev/components/pro/lanyard-badge"><img src=".github/assets/pro/lanyard-badge.gif" alt="Lanyard badge: An ID badge on a strap with rope physics. Drag it, throw it, turn it over." width="100%"></a><br><a href="https://goodui.dev/components/pro/lanyard-badge"><b>Lanyard badge</b></a><br><sub>An ID badge on a strap with rope physics. Drag it, throw it, turn it over.</sub></td>
<td width="50%" valign="top"><a href="https://goodui.dev/components/pro/scroll-stack"><img src=".github/assets/pro/scroll-stack.gif" alt="Scroll stack: Cards that pin and pile up as you scroll." width="100%"></a><br><a href="https://goodui.dev/components/pro/scroll-stack"><b>Scroll stack</b></a><br><sub>Cards that pin and pile up as you scroll.</sub></td>
</tr>
<tr>
<td width="50%" valign="top"><a href="https://goodui.dev/components/pro/glitch-text"><img src=".github/assets/pro/glitch-text.gif" alt="Glitch text: Text that tears like a bad signal, in pure CSS." width="100%"></a><br><a href="https://goodui.dev/components/pro/glitch-text"><b>Glitch text</b></a><br><sub>Text that tears like a bad signal, in pure CSS.</sub></td>
<td width="50%" valign="top"><a href="https://goodui.dev/components/pro/image-trail"><img src=".github/assets/pro/image-trail.gif" alt="Image trail: Pictures pop in behind the pointer, drift on and fade." width="100%"></a><br><a href="https://goodui.dev/components/pro/image-trail"><b>Image trail</b></a><br><sub>Pictures pop in behind the pointer, drift on and fade.</sub></td>
</tr>
<tr>
<td width="50%" valign="top"><a href="https://goodui.dev/components/pro/flip-card"><img src=".github/assets/pro/flip-card.gif" alt="Flip card: A two-sided card that turns on a spring." width="100%"></a><br><a href="https://goodui.dev/components/pro/flip-card"><b>Flip card</b></a><br><sub>A two-sided card that turns on a spring.</sub></td>
<td width="50%" valign="top"><a href="https://goodui.dev/components/pro/curved-marquee"><img src=".github/assets/pro/curved-marquee.gif" alt="Curved marquee: Text running along a curve that you can drag and throw." width="100%"></a><br><a href="https://goodui.dev/components/pro/curved-marquee"><b>Curved marquee</b></a><br><sub>Text running along a curve that you can drag and throw.</sub></td>
</tr>
</table>

<table>
<tr>
<td width="50%" valign="top"><a href="https://goodui.dev/components/pro/holo-card"><img src=".github/assets/pro/holo-card.gif" alt="Holo card: Foil that follows the pointer and the light." width="100%"></a><br><a href="https://goodui.dev/components/pro/holo-card"><b>Holo card</b></a><br><sub>Foil that follows the pointer and the light.</sub></td>
<td width="50%" valign="top"><a href="https://goodui.dev/components/pro/device-showcase-3d"><img src=".github/assets/pro/device-showcase-3d.gif" alt="3D device showcase: Your UI on a laptop and phone in real 3D." width="100%"></a><br><a href="https://goodui.dev/components/pro/device-showcase-3d"><b>3D device showcase</b></a><br><sub>Your UI on a laptop and phone in real 3D.</sub></td>
</tr>
<tr>
<td width="50%" valign="top"><a href="https://goodui.dev/components/pro/particle-morph-text"><img src=".github/assets/pro/particle-morph-text.gif" alt="Particle morph text: Words dissolve into particles and reform." width="100%"></a><br><a href="https://goodui.dev/components/pro/particle-morph-text"><b>Particle morph text</b></a><br><sub>Words dissolve into particles and reform.</sub></td>
<td width="50%" valign="top"><a href="https://goodui.dev/components/pro/card-deck-swipe"><img src=".github/assets/pro/card-deck-swipe.gif" alt="Card deck swipe: A physics card stack you fling away." width="100%"></a><br><a href="https://goodui.dev/components/pro/card-deck-swipe"><b>Card deck swipe</b></a><br><sub>A physics card stack you fling away.</sub></td>
</tr>
<tr>
<td width="50%" valign="top"><a href="https://goodui.dev/components/pro/page-flip-book"><img src=".github/assets/pro/page-flip-book.gif" alt="Page flip book: Real page curl, drag or click to turn." width="100%"></a><br><a href="https://goodui.dev/components/pro/page-flip-book"><b>Page flip book</b></a><br><sub>Real page curl, drag or click to turn.</sub></td>
<td width="50%" valign="top"><a href="https://goodui.dev/components/pro/lens-glass"><img src=".github/assets/pro/lens-glass.gif" alt="Lens glass: A refracting glass lens over any content." width="100%"></a><br><a href="https://goodui.dev/components/pro/lens-glass"><b>Lens glass</b></a><br><sub>A refracting glass lens over any content.</sub></td>
</tr>
</table>

<p align="center"><a href="https://goodui.dev/components/pro"><b>See all Pro components</b></a> &nbsp;·&nbsp; <a href="https://goodui.dev/pricing"><b>Pricing</b></a> (one payment, lifetime updates, 14-day refund)</p>

Everything here stays free and MIT licensed.

## Repository layout

```
registry/components/   component source (icons in registry/components/icons)
registry/blocks/       block source
components/slotgrid/   scheduler engine
lib/                   motion, sounds and locale helpers
docs/                  usage guides
examples/              Vite app: finished screens and every demo
AGENTS.md              notes for coding agents
registry.json          shadcn registry manifest
```

## License

[MIT](./LICENSE)
