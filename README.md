# SimpleFront Studio — Static Site

Standalone Vite + React + Tailwind v4 build of the SimpleFront Studio site.
Designed to be hosted on **GitHub Pages** (or any static host).

## Local development

```bash
npm install
npm run dev          # http://localhost:5173
npm run build        # outputs to dist/
npm run preview      # preview the production build
```

## Editing

- Pages live in `src/pages/` (`HomePage.tsx`, `ServicesPage.tsx`, `ContactPage.tsx`).
- Shared UI in `src/components/`.
- Design tokens / Tailwind theme in `src/styles.css`.
- Images in `src/assets/`.

Routing uses **HashRouter** (`/#/services`, `/#/contact`) so it works under
any GitHub Pages URL without configuring a base path.

## Deploy to GitHub Pages

A GitHub Actions workflow (`.github/workflows/deploy.yml`) builds and
publishes on every push to `main`. Steps in the next section.
