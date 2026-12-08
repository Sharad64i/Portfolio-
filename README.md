# Sharad Krishna Singh — Portfolio

TypeScript and Vite portfolio published at [sharad64i.github.io/Portfolio-](https://sharad64i.github.io/Portfolio-/).

## Development

```sh
npm ci
npm run dev
npm run build
```

## GitHub Pages deployment

Pushes to `main` run the GitHub Actions workflow in `.github/workflows/deploy-pages.yml`. It type-checks and builds the site with the `/Portfolio-/` base path, then publishes `dist/` to GitHub Pages.

The separate interactive resume remains at `/resume/`; the downloadable PDF is in `public/resume.pdf`.

## Source files

- `index.html` — portfolio sections and layout
- `src/main.ts` — routing, interactions, and resume downloads
- `src/data.ts` — project, experience, and skills content
- `src/style.css` — responsive styling
- `public/assets/` — portfolio artwork
