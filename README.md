# siftoshka.github.io

Native bento-style portfolio of **Azad Mamiyev** — built with [Astro](https://astro.build) and [Tailwind CSS v4](https://tailwindcss.com). No Notion, no Super, no iframes.

## Architecture

```
src/
├── content/      # Data layer — single source of truth (profile, projects, experience, …)
├── components/
│   ├── bento/    # Presentation — one component per tile, typed props only
│   ├── icons/    # Inline SVG icon set (zero dependencies)
│   └── seo/      # Meta tags + JSON-LD Person schema
├── layouts/      # Composition — BaseLayout (head, theme boot, header/footer)
├── pages/        # index.astro places tiles on the bento grid
└── styles/       # global.css — Tailwind import + design tokens (@theme)
```

**To update content, edit the files in `src/content/` — never the markup.**

## Commands

| Command           | Action                                  |
| ----------------- | --------------------------------------- |
| `npm install`     | Install dependencies                    |
| `npm run dev`     | Dev server at `http://localhost:4321`   |
| `npm run build`   | Production build to `dist/`             |
| `npm run preview` | Preview the production build locally    |
| `npm run check`   | Type-check Astro/TS files               |

## Deployment

Pushes to `master` are built and deployed to GitHub Pages by
[`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) (`withastro/action`).

> One-time setup: repository **Settings → Pages → Source: GitHub Actions**.
