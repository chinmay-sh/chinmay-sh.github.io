# Chinmay Sharma — Portfolio

Live at **https://chinmay-sh.github.io**

React + Vite + Tailwind v4, built on [shadcn/ui](https://ui.shadcn.com) with animated components from
[React Bits](https://reactbits.dev) and [Kokonut UI](https://kokonutui.com).

- Content lives in `src/data.ts`; the page is `src/App.tsx`.
- GitHub activity (telemetry section) comes from `src/github-activity.json`, refreshed by `scripts/github-activity.mjs` before every build; the deploy workflow also runs daily.
- Registry components are copied into `src/components` (React Bits), `src/components/kokonutui`, and `src/components/ui` (shadcn), so you can edit them freely.
- Add more with the shadcn CLI, e.g. `npx shadcn@latest add @react-bits/Aurora-TS-TW` or `npx shadcn@latest add @kokonutui/glitch-text` (registries are set in `components.json`).

## Develop

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # outputs dist/
```

## Deploy

Pushing to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes `dist/` to GitHub Pages.
See [DEPLOYMENT.md](DEPLOYMENT.md) for the one-time setup.
