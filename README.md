# clevenor.com

Marketing site for **Clevenor** — Trust Cloud for platforms.

Live: https://kubegraf.github.io/clevenor.com/

## Stack

- React 19 + TypeScript
- Vite 6
- Tailwind CSS 4 (via `@tailwindcss/vite`)

## Develop

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

Output goes to `dist/`. Vite is configured with `base: "/clevenor.com/"`.

## Deploy

Push to `main` triggers `.github/workflows/deploy.yml`, which publishes to
GitHub Pages.

## Editing content

Section components live in `src/components/`. Brand tokens (palette, fonts)
are in `src/index.css` under `@theme`.
