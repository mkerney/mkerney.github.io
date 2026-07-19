# Multi-Project GitHub Pages Portfolio

A modern, responsive portfolio built with React, Vite, and TypeScript. Multiple independent projects are served from different URL paths on a single GitHub Pages deployment.

**Live site:** [https://mkerney.github.io](https://mkerney.github.io)

## Routes

| Path | Project |
|------|---------|
| `/` | Portfolio landing page |
| `/cars` | Cars catalog |
| `/schools` | Schools directory |
| `/inventory` | Inventory manager |
| `/dashboard` | Analytics dashboard |

## Tech Stack

- React 19 + TypeScript
- Vite 7
- React Router 7
- Tailwind CSS 3
- Framer Motion
- Lucide React
- PWA support via `vite-plugin-pwa`

## Getting Started

### Prerequisites

- Node.js 20+
- npm 10+

### Install

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

### Build

```bash
npm run build
```

### Preview production build

```bash
npm run preview
```

### Deploy to GitHub Pages

```bash
npm run deploy
```

This builds the app and publishes the `dist` folder to the `gh-pages` branch.

**GitHub Pages settings:** Set the source to the `gh-pages` branch (root). For a user site repo like `mkerney.github.io`, the Vite `base` path is `/`.

## Project Structure

```
src/
├── projects/          # Independent project modules
│   ├── cars/
│   ├── schools/
│   ├── inventory/
│   ├── dashboard/
│   └── registry.ts    # Auto-discovers projects
├── shared/            # Shared design system
│   ├── components/
│   ├── layouts/
│   ├── hooks/
│   ├── utils/
│   └── styles/
├── pages/             # Global pages (Home, NotFound)
└── router/            # React Router configuration
```

## Adding a New Project

1. Create a folder inside `src/projects/` (e.g. `src/projects/my-app/`).
2. Export a `projectConfig` object from `index.ts`.
3. Export `routes` and optional `navLinks` from `routes.tsx`.

The app automatically:

- Registers routes at `/my-app`
- Adds the project to the homepage
- Includes it in navigation and search

### Example

```typescript
// src/projects/my-app/index.ts
import type { ProjectConfig } from '@/types/project';
import { Rocket } from 'lucide-react';
import screenshot from './assets/screenshot.svg';

export const projectConfig: ProjectConfig = {
  id: 'my-app',
  title: 'My App',
  description: 'A new project.',
  route: '/my-app',
  icon: Rocket,
  image: screenshot,
  tags: ['demo'],
  technologies: ['React'],
  featured: false,
  lastUpdated: '2026-07-19',
  loadRoutes: () => import('./routes'),
};
```

```tsx
// src/projects/my-app/routes.tsx
import { lazy } from 'react';

const MyAppHome = lazy(() =>
  import('./pages/MyAppHome').then((m) => ({ default: m.MyAppHome })),
);

export const navLinks = [{ label: 'Overview', to: '/my-app' }];

export const routes = [{ index: true, element: <MyAppHome /> }];
```

No manual router edits required.

## Features

- Automatic project registration via `import.meta.glob`
- Light / dark / system theme with persisted preference
- Global search and command palette (`⌘K` / `Ctrl+K`)
- Breadcrumb navigation
- Lazy loading and code splitting per project
- SEO metadata and Open Graph tags
- Sitemap generation on build
- PWA offline caching
- GitHub Pages SPA routing with 404 fallback
- WCAG AA accessibility patterns

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server |
| `npm run build` | Type-check, build, generate sitemap |
| `npm run preview` | Preview production build |
| `npm run deploy` | Build and deploy to GitHub Pages |
| `npm run lint` | Run ESLint |
| `npm run format` | Format with Prettier |

## License

MIT
