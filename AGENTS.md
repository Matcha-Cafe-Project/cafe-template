# Project conventions

This is a Vite, React, TypeScript and Tailwind CSS v4 app, with components from UI SDK (`@ui-sdk/react`).
Every push to main runs `.github/workflows/deploy.yml`, which builds it and publishes it on GitHub Pages under `/<repo-name>/`.
Never edit anything in `.github/`.

## Structure

- Screens live in `src/pages`, one file per screen.
  Register each one in `src/app.tsx` and add it to `links` in `src/components/layout.tsx` if it belongs in the nav.
- Shared components go in `src/components`. Merge classes with `cn` from `src/lib/cn.ts`.
- Helpers go in `src/lib`.
  For data that should survive a reload, use `useStoredState` from `src/lib/use-stored-state.ts`.
- File names are kebab-case.

## Components

- Use UI SDK for anything interactive: buttons, fields, dialogs, menus, selects, tabs, toasts, sliders, date pickers and so on.
  Before using UI SDK, read `node_modules/@ui-sdk/react/docs/llms.txt`, then the page for each component you use in `node_modules/@ui-sdk/react/docs/components/`.
- Import each component from its own entry, like `import { Button } from "@ui-sdk/react/button"`. There is no root import.
- Its default look comes from `@ui-sdk/core/web.css` (imported in `src/index.css`). Use `data-variant="solid"` for the main action and `data-variant="destructive"` for dangerous ones.
- Icons come from `lucide-react`.
- For layout, use Tailwind with the theme colors: `bg-background`, `text-foreground`, `bg-muted`, `text-muted-foreground`, `border-border`, `bg-primary`, `text-primary-foreground`, `text-destructive`.
  `src/components/card.tsx` is a plain surface for grouping content.

## Rules

- Routing is hash-based (`HashRouter`), because GitHub Pages can't serve other paths.
  Navigate with `Link`, `NavLink` and `useNavigate` from `react-router`.
- Keep `base: "./"` in `vite.config.ts`.
- Give the project its own name in `index.html` (`<title>` and the description), in the header in `src/components/layout.tsx`, and in `README.md`.
  Replace the example home page with the real app.
- Give it its own look in `src/index.css` by setting `--ui-primary` and `--ui-primary-foreground`, and `--ui-radius` if it fits.
  Use `light-dark(<light>, <dark>)` for colors, so both light and dark mode keep working.
- Add packages with `npm install <package>`, so `package-lock.json` stays in sync.
- There is no backend.
  Anything people save lives in their own browser, and public APIs that allow browser requests are fine.

## Before you finish

- `npm run build` must pass with no type errors.
- `npx oxlint` must be clean.
