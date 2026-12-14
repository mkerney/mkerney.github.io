# mkerney.github.io

Personal portfolio for Mohan Kerney, hosted as a GitHub Pages user site.

- `https://mkerney.github.io/` — the portfolio (this repo, `src/`)
- `https://mkerney.github.io/backup/` — the earlier multi-project site (`apps/backup/`)
- `https://mkerney.github.io/<name>/` — any other app in `apps/<name>/`

## Tech stack

- React 19 + TypeScript
- Vite 7
- Tailwind CSS 3
- Framer Motion
- GitHub Pages (deploys to the `gh-pages` branch)

## Commands

| Command | What it does |
| --- | --- |
| `npm install` | Install dependencies (Node 20+) |
| `npm run dev` | Portfolio at http://127.0.0.1:5173 |
| `npm run dev:backup` | Archive app at http://127.0.0.1:5173/backup (proxied) |
| `npm run build` | Build the portfolio **and** every app into `dist/` |
| `npm run preview` | Serve the built `dist/` folder |
| `npm run lint` | Run ESLint |
| `npm run deploy` | Build and publish `dist/` to `gh-pages` |

## Layout

```
src/                 # new portfolio (one page)
  data/profile.ts    # name, bio, links, skills
  data/projects.ts   # apps shown on the page
  components/        # Header, Hero, About, Work, Contact, Footer
apps/
  backup/            # earlier site, served at /backup/
scripts/build-all.mjs        # builds site, then apps, then sitemap
public/404.html              # GitHub Pages fallback for deep links
public/service-worker.js     # removes the old site's service worker
dist/                # build output (not committed)
```

## Add a web app

See [apps/README.md](apps/README.md). Short version:

1. Put the app in `apps/<name>/`, set `base: '/<name>/'` and
   `build.outDir` to `dist/<name>` with `emptyOutDir: false`.
2. Add a `build:<name>` script and a step in `scripts/build-all.mjs`.
3. Add one entry to `src/data/projects.ts`.

## GitHub Pages settings

Source: branch `gh-pages`, folder `/ (root)`. The repo name `mkerney.github.io`
means the site is served from the domain root, so `base` is `/`.
