# Personal Hub

A premium, keyboard-first personal knowledge management app — Journal, Knowledge Base,
Notes, Snippets, Secrets, Files, Kanban, Calendar, Reminders, Favorites, Shared Links,
Backups and more. Built to match a Paper design with an Obsidian × Linear × Apple aesthetic.

## Architecture

```
dashboard/
├── frontend/   Vite + React 18 + TypeScript + Tailwind + Framer Motion  (nginx in prod)
├── backend/    Fastify + Prisma + JWT auth                              (Node 22)
├── docker-compose.yml   postgres + backend + frontend
```

- **Frontend** — three-column SPA, talks to the backend over `/api`. Optimistic updates,
  smooth page transitions and staggered card entrances via Framer Motion.
- **Backend** — Fastify REST API, JWT auth (register/login), Prisma ORM. A new account is
  automatically seeded with starter content for every section.
- **Database** — PostgreSQL 16, persisted in a Docker volume.

## Run with Docker (recommended)

Everything builds and starts together:

```bash
docker compose up --build
```

- App:     http://localhost:8080  (nginx serves the SPA and proxies `/api` → backend)
- API:     http://localhost:4000/api/health
- Postgres: localhost:5432  (`hub` / `hubpassword` / `personalhub`)

Open the app, click **Sign up**, and your workspace is seeded automatically.

Override the JWT secret in production: `JWT_SECRET=... docker compose up --build`.

## Run locally (without Docker)

You need a local PostgreSQL (or run just the db: `docker compose up db`).

```bash
# Backend
cd backend
cp .env.example .env          # adjust DATABASE_URL if needed
npm install
npx prisma db push            # create tables
npm run dev                   # http://localhost:4000

# Frontend (new terminal)
cd frontend
npm install
npm run dev                   # http://localhost:5173 (proxies /api → :4000)
```

## Design system

Extracted directly from the Paper file:

| Role        | Value |
|-------------|-------|
| Canvas      | `#0A0A0B` |
| Panels      | `#161618` (translucent + 20px blur) |
| Accent      | `#5B8A7A` (sage/teal) |
| Borders     | `#FFFFFF` @ ~6% |
| Text        | primary `#E8E8EA`, secondary `#8B8B8E`, faint `#5A5A5F` |
| Fonts       | Inter (UI), JetBrains Mono (code) |

## Features

- **Three-column layout** — sidebar (280px, grouped nav + shortcuts), main content, context panel.
- **Command palette & search** — `⌘/Ctrl + K` (search), `⌘/Ctrl + Shift + P` (commands),
  full keyboard navigation (↑ ↓ ↵ Esc).
- **Section shortcuts** — `⌘/Ctrl + 1…0` jump between sections.
- **Journal** — date timeline, markdown editor, GitHub-style activity heatmap, metadata panel.
- **Notes** — masonry grid / list views, pin, favorite, tags, folders; markdown ↔ preview editor.
- **Snippets** — VSCode-style code cards with language badges and copy buttons.
- **Secrets** — 1Password-style vault with reveal/copy and strength indicators.
- **Files** — Finder-style grid/list with typed thumbnails and drop zone.
- **Kanban** — 5 columns with native drag-and-drop between them.
- **Calendar** — Apple-style month grid with colored events.
- **Knowledge graph** — animated force-directed canvas with glowing nodes and travelling particles.
- **Reminders, Favorites, Shared Links, Backups (Time Machine timeline), Trash, Settings.**
- **Themes** — dark (default), light, system — switchable from Settings, persisted.
