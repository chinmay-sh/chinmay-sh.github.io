# Deploying to GitHub Pages

This is a user site repo (`chinmay-sh.github.io`), so it serves at the root: https://chinmay-sh.github.io/

The site is now a Vite build, so GitHub Pages must serve the **built** output, not the repo files.

## One-time setup

1. Open https://github.com/chinmay-sh/chinmay-sh.github.io/settings/pages
2. Under **Build and deployment → Source**, choose **GitHub Actions** (not "Deploy from a branch").

## Every deploy

```bash
git push origin main
```

The **Deploy to GitHub Pages** workflow (`.github/workflows/deploy.yml`) runs `npm ci && npm run build` and publishes `dist/`.
Watch it under the repo's **Actions** tab; it usually finishes in about a minute. You can also re-run it by hand there (`workflow_dispatch`).

## Custom domain (optional)

Add a `public/CNAME` file containing the domain (e.g. `chinmay.sh`), point DNS at GitHub Pages, then set the domain under Settings → Pages.
