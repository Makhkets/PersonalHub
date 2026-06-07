import type { FastifyInstance } from 'fastify'
import { registerCrud } from './crud.js'

export async function entityRoutes(app: FastifyInstance) {
  registerCrud(app, {
    path: '/api/notes', model: 'note', orderBy: [{ pinned: 'desc' }, { updatedAt: 'desc' }],
    writable: ['title', 'excerpt', 'body', 'tags', 'folder', 'pinned', 'favorite', 'trashed'],
    defaults: { title: 'Untitled note', body: '# Untitled note\n\n', folder: 'Personal' },
  })

  registerCrud(app, {
    path: '/api/journal', model: 'journalEntry', orderBy: { date: 'desc' },
    writable: ['date', 'title', 'body', 'tags', 'words'],
    defaults: { title: 'New entry', date: new Date().toISOString().slice(0, 10) },
  })

  registerCrud(app, {
    path: '/api/snippets', model: 'snippet', orderBy: { updatedAt: 'desc' },
    writable: ['title', 'language', 'code', 'description'],
    defaults: { title: 'untitled.ts', language: 'TypeScript', code: '// new snippet\n' },
  })

  registerCrud(app, {
    path: '/api/secrets', model: 'secret', orderBy: { updatedAt: 'desc' },
    writable: ['name', 'username', 'password', 'url', 'category', 'strength'],
    defaults: { name: 'New secret', strength: 'medium' },
  })

  registerCrud(app, {
    path: '/api/files', model: 'fileItem', orderBy: { updatedAt: 'desc' },
    writable: ['name', 'type', 'size', 'folder'],
    defaults: { name: 'Untitled', type: 'other' },
  })

  registerCrud(app, {
    path: '/api/kanban', model: 'kanbanTask', orderBy: [{ position: 'asc' }],
    writable: ['title', 'description', 'tag', 'column', 'due', 'project', 'position'],
    defaults: { title: 'New task', column: 'inbox' },
  })

  registerCrud(app, {
    path: '/api/reminders', model: 'reminder', orderBy: { createdAt: 'asc' },
    writable: ['title', 'due', 'done', 'list', 'recurring'],
    defaults: { title: 'New reminder', list: 'Personal' },
  })

  registerCrud(app, {
    path: '/api/shared-links', model: 'sharedLink', orderBy: { createdAt: 'desc' },
    writable: ['title', 'url', 'views', 'hasPassword', 'expires'],
    defaults: { title: 'New link', url: 'hub.link/new' },
  })

  registerCrud(app, {
    path: '/api/backups', model: 'backup', orderBy: { date: 'desc' },
    writable: ['label', 'size', 'items', 'kind'],
    defaults: { label: 'Manual Backup', kind: 'manual' },
  })

  registerCrud(app, {
    path: '/api/kb', model: 'kBArticle',
    writable: ['title', 'category', 'excerpt', 'links'],
    defaults: { title: 'New article', category: 'Engineering' },
  })
}
