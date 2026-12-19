# Tracker

A keyboard-first, Linear-style issue tracker built on its own small component system. A portfolio project: the data is fake, the UI is the point.

> **Status:** in progress. Design tokens are done, and the components, data layer and issue list are next. See the roadmap below.

## Features

- Issue list with `j` / `k` to move, `Enter` to open and `/` to search
- `Cmd+K` command palette (create issue, toggle theme, go to components)
- Create and edit dialog with status and priority dropdowns
- Optimistic updates with rollback and a toast on failure
- Virtualized list of 1,000+ issues with no layout shift
- Loading, empty and error states
- Light and dark themes driven by CSS-variable tokens
- `/components` page showing every component in every state
- Accessible by default: visible focus rings, keyboard-only path, reduced-motion support

## Stack

- **Frontend:** Vite, React, strict TypeScript
- **UI:** Radix primitives, CSS variables (no CSS framework)
- **Data:** TanStack Query on a fake localStorage API (400ms delay, 1-in-5 random failures)
- **List:** @tanstack/react-virtual
- **Palette:** cmdk
- **Deploy:** Vercel

## Getting started

You need Node.js and [pnpm](https://pnpm.io).

```bash
pnpm install
pnpm dev
```

Open the URL Vite prints (usually [http://localhost:5173](http://localhost:5173)).

## Scripts

| Command | What it does |
|---|---|
| `pnpm dev` | Vite dev server |
| `pnpm build` | Type-check (`tsc`) and production build |
| `pnpm preview` | Serve the production build |
| `pnpm lint` | Lint |

## Project structure

```
src/tokens.css   design tokens: spacing, radius, type, colors, motion, shadow
src/theme.ts     theme toggle (sets data-theme on <html>, saved in localStorage)
src/api.ts       fake API: list, create, update
src/components/  button, input, badge, dialog, select, toast
src/            routes: issue list and /components
```

## Design decisions

- **Tokens only.** Components use CSS variables, never hard-coded px or hex values. Dark mode overrides the color and shadow tokens under `[data-theme="dark"]`, so no component changes.
- **`:focus-visible`, not `:focus`.** Keyboard users get a ring, mouse clicks don't. No `outline: none` without a replacement.
- **Optimistic updates.** The UI changes immediately and rolls back with a toast if the fake server rejects the change.
- **Virtualized list.** Only visible rows render. The cost is that browser find-in-page can't see off-screen rows, so search is built into the app.

## Roadmap

- [x] Setup
- [ ] Tokens (values and base styles done, theme script in progress)
- [ ] Components and `/components` page
- [ ] Data layer
- [ ] Issue list
- [ ] Dialog and palette
- [ ] Accessibility and performance pass (axe, Lighthouse)
- [ ] Deploy, add a demo GIF and live link
