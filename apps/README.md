# Apps

Each folder in `apps/` is an independent web app. Every app is built into `dist/<name>/` and is served at `https://mkerney.github.io/<name>/`.

`apps/backup/` is the earlier multi-project site. It is frozen for reference and is served at `/backup/`.

## Add a new app

1. Copy the pattern from `apps/backup/`:
   - `index.html`, `src/`, `vite.config.ts`, `tsconfig.json`, `tsconfig.app.json`, `tsconfig.node.json`
2. In the new `vite.config.ts` set:
   ```ts
   export default defineConfig({
     base: '/<name>/',
     build: {
       outDir: path.resolve(__dirname, '../../dist/<name>'),
       emptyOutDir: false,
     },
   });
   ```
   If the app uses React Router, pass `basename` to the router:
   ```ts
   createBrowserRouter(routes, { basename: import.meta.env.BASE_URL.replace(/\/$/, '') })
   ```
3. Add one entry to `src/data/projects.ts` so the app shows on the portfolio.
4. Add the build step to `scripts/build-all.mjs`:
   ```js
   step('Build <name> -> dist/<name>/', 'npm', ['run', '--silent', 'build:<name>']);
   ```
   and a `"build:<name>"` script in `package.json`.

Deep links work because `public/404.html` is copied to the root of the deployment. It sends `/backup/...` to the archive app. For a new app, add its path to that file in the same way.

## Check locally

```bash
npm run dev          # portfolio at http://127.0.0.1:5173
npm run dev:backup   # archive app at http://127.0.0.1:5173/backup (proxied)
npm run build        # builds both into dist/
npm run preview      # serves dist/
```
