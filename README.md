# Sharad Krishna Singh — Portfolio

React, TypeScript, and Vite portfolio with an interactive resume page.

## Run locally

```bash
npm install
npm run dev
npm run typecheck
npm run build
npm run build:pages
npm run preview
```

The main portfolio runs at `/`. The standalone interactive resume is served at `/resume/`, and the PDF remains available at `/resume.pdf`.

## Deploy

The `Deploy to GitHub Pages` workflow builds the portfolio and publishes `dist/` to:

`https://sharad64i.github.io/Portfolio-/`

For first-time setup, open the repository's **Settings → Pages** and set **Build and deployment → Source** to **GitHub Actions**. Subsequent pushes to `main` deploy automatically.
