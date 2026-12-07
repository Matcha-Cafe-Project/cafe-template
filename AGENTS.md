# Project conventions

This is a Vite, React, TypeScript and Tailwind CSS v4 app.
Every push to main runs `.github/workflows/deploy.yml`, which builds it and publishes it on GitHub Pages under `/<repo-name>/`.
Never edit anything in `.github/`.

## Structure

- Screens live in `src/pages`, one file per screen.
  Register each one in `src/app.tsx` and add it to `links` in `src/components/layout.tsx` if it belongs in the nav.
- Shared components go in `src/components`, and the UI kit is in `src/components/ui` (Button, Card, Input, Dialog, Tabs).
  Reuse and extend the kit instead of styling one-off elements, and merge classes with `cn` from `src/lib/cn.ts`.
- Helpers go in `src/lib`.
  For data that should survive a reload, use `useStoredState` from `src/lib/use-stored-state.ts`.
- File names are kebab-case.

## Rules

- Routing is hash-based (`HashRouter`), because GitHub Pages can't serve other paths.
  Navigate with `Link`, `NavLink` and `useNavigate` from `react-router`.
- Keep `base: "./"` in `vite.config.ts`.
- Give the project its own name in `index.html` (`<title>` and the description), in the header in `src/components/layout.tsx`, and in `README.md`.
  Replace the example home page with the real app.
- Give it its own look by changing `--color-accent` and `--color-accent-foreground` in `src/index.css`, and keep both light and dark mode working.
- Add packages with `npm install <package>`, so `package-lock.json` stays in sync.
- There is no backend.
  Anything people save lives in their own browser, and public APIs that allow browser requests are fine.

## Before you finish

- `npm run build` must pass with no type errors.
- `npx oxlint` must be clean.
