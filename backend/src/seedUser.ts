import { prisma } from './prisma.js'

const d = 86_400_000
const h = 3_600_000

// Seeds a freshly registered user with realistic starter content.
export async function seedUserData(userId: string) {
  const now = Date.now()

  await prisma.note.createMany({
    data: [
      { userId, title: 'Architecture Decisions Q2', folder: 'Work', pinned: true, favorite: true, tags: ['architecture', 'backend'], excerpt: 'Comprehensive review of all architecture decisions made during Q2 2025 including microservices and the move to a modular monolith.', body: '# Architecture Decisions Q2\n\nWe reviewed the current microservices architecture and identified several areas for improvement. The team agreed on moving to a modular monolith approach for the core services.\n\n## Key Decisions\n\n- Consolidate user-service and auth-service into a single identity module\n- Introduce an event-driven layer for cross-module communication\n- Adopt PostgreSQL for all new modules, retire MongoDB\n\n## Implementation Plan\n\nThe migration will happen in three phases over the next two quarters.\n\n```sql\nCREATE TABLE users (\n  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),\n  email VARCHAR(255) UNIQUE NOT NULL,\n  created_at TIMESTAMPTZ DEFAULT NOW()\n);\n```' },
      { userId, title: 'Design System v2', folder: 'Projects', favorite: true, tags: ['design', 'ui'], excerpt: 'Updated component library with new tokens, dark mode colors, and accessibility improvements across the board.', body: '# Design System v2\n\nA refreshed component library focused on consistency and accessibility.\n\n## New Tokens\n\n- Color scales redefined with OKLCH\n- 4px spacing grid enforced\n- Motion tokens for consistent transitions\n\nThe goal is **zero one-off styles** by Q3.' },
      { userId, title: 'API Integration Patterns', folder: 'Work', tags: ['api', 'patterns'], excerpt: 'Best practices for REST and GraphQL API integrations with error handling, caching, and retry logic.', body: '# API Integration Patterns\n\nBattle-tested patterns for resilient integrations.\n\n## Retry with backoff\n\nAlways use exponential backoff with jitter. Cap retries at 5 and surface a clear error to the user after that.\n\n## Caching\n\nCache idempotent GET responses with a stale-while-revalidate strategy.' },
      { userId, title: 'Sprint Retro Notes', folder: 'Work', tags: ['agile'], excerpt: 'Team retrospective outcomes, action items, and improvements for the next sprint cycle.', body: '# Sprint Retro — Week 14\n\n## What went well\n- Shipped the dashboard redesign ahead of schedule\n- Pairing sessions reduced review time\n\n## What to improve\n- Flaky CI tests slowed merges\n- Need clearer acceptance criteria\n\n## Action items\n- [ ] Fix flaky tests by Friday\n- [ ] Add AC template to issue form' },
      { userId, title: 'Q3 OKR Planning', folder: 'Projects', tags: ['planning', 'goals'], excerpt: 'Objectives and key results for Q3 2025 with measurable outcomes and team assignments.', body: '# Q3 OKR Planning\n\n## Objective 1 — Delight power users\n- KR1: Ship keyboard-first command palette\n- KR2: Reduce note open time to < 50ms\n- KR3: NPS > 60' },
      { userId, title: 'Reading List 2025', folder: 'Personal', tags: ['personal', 'reading'], excerpt: 'Books and long-form articles worth revisiting this year on systems design and craft.', body: '# Reading List 2025\n\n- *A Philosophy of Software Design* — Ousterhout\n- *Designing Data-Intensive Applications* — Kleppmann\n- *Shape Up* — Basecamp' },
      { userId, title: 'Meeting Notes — Product Review', folder: 'Work', tags: ['product', 'meeting', 'roadmap', 'review', 'priority'], excerpt: 'Notes from the product review covering roadmap priorities and stakeholder feedback.', body: '# Product Review\n\nStakeholders aligned on prioritizing the editor experience. Graph view moved to Q4.' },
    ],
  })

  await prisma.journalEntry.createMany({
    data: [
      { userId, date: '2025-06-04', title: 'Architecture Review', words: 248, tags: ['architecture', 'backend', 'planning'], body: 'We reviewed the current microservices architecture and identified several areas for improvement. The team agreed on moving to a modular monolith approach for the core services.\n\n## Key Decisions\n\n- Consolidate user-service and auth-service into a single identity module\n- Introduce an event-driven layer for cross-module communication\n- Adopt PostgreSQL for all new modules, retire MongoDB\n\n## Implementation Plan\n\nThe migration will happen in three phases over the next two quarters. Below is the proposed database schema for the new identity module:\n\n```sql\nCREATE TABLE users (\n  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),\n  email VARCHAR(255) UNIQUE NOT NULL,\n  created_at TIMESTAMPTZ DEFAULT NOW(),\n  updated_at TIMESTAMPTZ DEFAULT NOW()\n);\n\n-- Index for faster lookups\nCREATE INDEX idx_users_email ON users(email);\n```' },
      { userId, date: '2025-06-03', title: 'Daily Standup Notes', words: 124, tags: ['standup'], body: 'Quick sync with the team. Blocked on the API contract for the notifications service. Unblocking by EOD.' },
      { userId, date: '2025-06-02', title: 'Sprint Planning Notes', words: 512, tags: ['planning', 'sprint', 'scope', 'editor', 'palette'], body: 'Planned the next two weeks. Scoped the editor work and the command palette. Pulled in graph view as a stretch goal.' },
      { userId, date: '2025-06-01', title: 'Weekend Reflection', words: 89, tags: [], body: 'A calm weekend. Read two chapters of DDIA and went for a long walk. Feeling recharged for the week.' },
      { userId, date: '2025-05-28', title: 'Product Review Notes', words: 342, tags: ['product'], body: 'Reviewed the quarter with leadership. Strong alignment on the editor-first direction.' },
    ],
  })

  await prisma.snippet.createMany({
    data: [
      { userId, title: 'debounce.js', language: 'JavaScript', description: 'Creates a debounced function', code: "/**\n * Creates a debounced function\n */\nfunction debounce(fn, delay) {\n  let timeout;\n  return function (...args) {\n    clearTimeout(timeout);\n    timeout = setTimeout(() => fn(...args), delay);\n  };\n}" },
      { userId, title: 'useLocalStorage.ts', language: 'TypeScript', code: "import { useState } from 'react';\n\nfunction useLocalStorage<T>(key: string, initial: T) {\n  const [value, setValue] = useState<T>(() => {\n    const stored = localStorage.getItem(key);\n    return stored ? JSON.parse(stored) : initial;\n  });\n  const set = (v: T) => {\n    localStorage.setItem(key, JSON.stringify(v));\n    setValue(v);\n  };\n  return [value, set] as const;\n}" },
      { userId, title: 'quicksort.py', language: 'Python', code: "def quicksort(arr):\n    if len(arr) <= 1:\n        return arr\n    pivot = arr[len(arr) // 2]\n    left = [x for x in arr if x < pivot]\n    mid = [x for x in arr if x == pivot]\n    right = [x for x in arr if x > pivot]\n    return quicksort(left) + mid + quicksort(right)" },
      { userId, title: 'deploy.sh', language: 'Shell', code: "#!/usr/bin/env bash\nset -euo pipefail\n\necho \"Building...\"\nnpm run build\n\necho \"Deploying to production...\"\nrsync -avz ./dist/ server:/var/www/app/\necho \"Done\"" },
      { userId, title: 'recent_users.sql', language: 'SQL', code: "SELECT u.id, u.email, COUNT(s.id) AS sessions\nFROM users u\nLEFT JOIN sessions s ON s.user_id = u.id\nWHERE u.created_at > NOW() - INTERVAL '30 days'\nGROUP BY u.id\nORDER BY sessions DESC\nLIMIT 20;" },
    ],
  })

  await prisma.secret.createMany({
    data: [
      { userId, name: 'AWS Production Credentials', username: 'ops@personalhub.app', password: 'aK9$mZ2!pQ7vWx4L', url: 'console.aws.amazon.com', category: 'Cloud', strength: 'strong' },
      { userId, name: 'GitHub Personal Token', username: 'rakhim', password: 'ghp_R4nd0mT0k3nXyz', url: 'github.com', category: 'Development', strength: 'strong' },
      { userId, name: 'Database Root', username: 'postgres', password: 'pg_4dm1n_2025', url: 'db.internal', category: 'Database', strength: 'medium' },
      { userId, name: 'Stripe API Key', username: 'billing', password: 'sk_live_51HxN...', url: 'dashboard.stripe.com', category: 'Payments', strength: 'strong' },
      { userId, name: 'Email SMTP', username: 'no-reply@personalhub.app', password: 'smtp1234', url: 'smtp.postmark.com', category: 'Email', strength: 'weak' },
    ],
  })

  await prisma.fileItem.createMany({
    data: [
      { userId, name: 'Proposal-Q3-v2.pdf', type: 'pdf', size: 2_400_000, folder: 'Documents' },
      { userId, name: 'dashboard-mockup.png', type: 'image', size: 3_100_000, folder: 'Design' },
      { userId, name: 'meeting-notes.md', type: 'doc', size: 24_000, folder: 'Documents' },
      { userId, name: 'product-demo.mp4', type: 'video', size: 48_000_000, folder: 'Media' },
      { userId, name: 'brand-assets.zip', type: 'archive', size: 12_400_000, folder: 'Design' },
      { userId, name: 'hero-banner.jpg', type: 'image', size: 1_800_000, folder: 'Design' },
      { userId, name: 'roadmap.pdf', type: 'pdf', size: 980_000, folder: 'Documents' },
      { userId, name: 'logo-variants.png', type: 'image', size: 640_000, folder: 'Design' },
    ],
  })

  await prisma.kanbanTask.createMany({
    data: [
      { userId, title: 'Research competitor analytics', tag: 'research', column: 'inbox', due: 'Jun 10', position: 0 },
      { userId, title: 'User interview transcripts', description: 'Compile findings from 5 user sessions', column: 'inbox', due: 'Jun 12', position: 1 },
      { userId, title: 'Design home page hero', tag: 'design', column: 'todo', due: 'Jun 8', position: 0 },
      { userId, title: 'Set up CI/CD pipeline', description: 'GitHub Actions + Vercel', column: 'todo', due: 'Jun 9', position: 1 },
      { userId, title: 'Build dashboard widgets', tag: 'frontend', column: 'progress', due: 'Today', position: 0 },
      { userId, title: 'API integration layer', tag: 'backend', column: 'progress', due: 'Jun 11', position: 1 },
      { userId, title: 'Design review feedback', description: 'Waiting for stakeholder review', column: 'waiting', due: 'Jun 15', position: 0 },
      { userId, title: 'Project setup', column: 'done', position: 0 },
      { userId, title: 'Initial wireframes', column: 'done', position: 1 },
    ],
  })

  await prisma.reminder.createMany({
    data: [
      { userId, title: 'Review PR #42', due: 'Today at 3:00 PM', list: 'Work' },
      { userId, title: 'Write Q2 report', due: 'Tomorrow at 10:00 AM', list: 'Work' },
      { userId, title: 'Design system review', due: 'Wed, Jun 10 at 2:00 PM', list: 'Work' },
      { userId, title: 'Weekly backup', due: 'Every Sunday', list: 'Personal', recurring: 'Weekly' },
      { userId, title: 'Call the dentist', due: 'Jun 12', done: true, list: 'Personal' },
    ],
  })

  await prisma.sharedLink.createMany({
    data: [
      { userId, title: 'Q2 Architecture Doc', url: 'hub.link/a8f2', views: 142, hasPassword: true, expires: 'Jun 30' },
      { userId, title: 'Design System v2', url: 'hub.link/d3k9', views: 89, expires: 'Jul 15' },
      { userId, title: 'Onboarding Guide', url: 'hub.link/x7m1', views: 318 },
      { userId, title: 'Internal API Spec', url: 'hub.link/p2q5', views: 27, hasPassword: true, expires: 'Expired' },
    ],
  })

  await prisma.backup.createMany({
    data: [
      { userId, label: 'Automatic Backup', date: new Date(now - 2 * h), size: 248_000_000, items: 1247, kind: 'auto' },
      { userId, label: 'Before v2 Migration', date: new Date(now - 1 * d), size: 241_000_000, items: 1198, kind: 'manual' },
      { userId, label: 'Automatic Backup', date: new Date(now - 2 * d), size: 239_000_000, items: 1180, kind: 'auto' },
      { userId, label: 'Weekly Snapshot', date: new Date(now - 7 * d), size: 230_000_000, items: 1102, kind: 'auto' },
      { userId, label: 'Month-end Archive', date: new Date(now - 30 * d), size: 198_000_000, items: 940, kind: 'manual' },
    ],
  })

  // KB articles need stable ids for cross-links; create then patch links by title.
  const kbDefs = [
    { key: 'kb1', title: 'System Architecture', category: 'Engineering', excerpt: 'High-level overview of how the system fits together.', links: ['kb2', 'kb3', 'kb5'] },
    { key: 'kb2', title: 'Database Migration Strategy', category: 'Engineering', excerpt: 'Phased approach to migrating data stores.', links: ['kb1', 'kb3'] },
    { key: 'kb3', title: 'Q3 Technical Roadmap', category: 'Planning', excerpt: 'Engineering priorities for the next quarter.', links: ['kb1', 'kb4'] },
    { key: 'kb4', title: 'Sprint Planning Notes', category: 'Planning', excerpt: 'How we plan and scope each sprint.', links: ['kb3', 'kb6'] },
    { key: 'kb5', title: 'Identity Module Design', category: 'Engineering', excerpt: 'Consolidated auth and user services.', links: ['kb1', 'kb2'] },
    { key: 'kb6', title: 'Q2 Roadmap Review', category: 'Planning', excerpt: 'Retrospective on last quarter goals.', links: ['kb4', 'kb3'] },
    { key: 'kb7', title: 'Event-Driven Architecture', category: 'Engineering', excerpt: 'Cross-module communication patterns.', links: ['kb1', 'kb5'] },
    { key: 'kb8', title: 'Design Tokens Reference', category: 'Design', excerpt: 'Single source of truth for visual style.', links: ['kb9'] },
    { key: 'kb9', title: 'Component Library', category: 'Design', excerpt: 'Reusable UI building blocks.', links: ['kb8'] },
  ]
  const keyToId: Record<string, string> = {}
  for (const def of kbDefs) {
    const created = await prisma.kBArticle.create({ data: { userId, title: def.title, category: def.category, excerpt: def.excerpt, links: [] } })
    keyToId[def.key] = created.id
  }
  for (const def of kbDefs) {
    await prisma.kBArticle.update({ where: { id: keyToId[def.key] }, data: { links: def.links.map((k) => keyToId[k]).filter(Boolean) } })
  }
}
