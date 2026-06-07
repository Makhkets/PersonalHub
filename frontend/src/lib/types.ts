export type ID = string

export interface Note {
  id: ID
  title: string
  excerpt: string
  body: string
  tags: string[]
  folder: string
  pinned: boolean
  favorite: boolean
  createdAt: number
  updatedAt: number
  trashed?: boolean
}

export interface JournalEntry {
  id: ID
  date: string // YYYY-MM-DD
  title: string
  body: string
  tags: string[]
  words: number
}

export interface Snippet {
  id: ID
  title: string
  language: string
  code: string
  description?: string
  updatedAt: number
}

export interface Secret {
  id: ID
  name: string
  username: string
  password: string
  url?: string
  category: string
  strength: 'weak' | 'medium' | 'strong'
  updatedAt: number
}

export interface FileItem {
  id: ID
  name: string
  type: 'image' | 'pdf' | 'doc' | 'video' | 'archive' | 'other'
  size: number // bytes
  folder: string
  updatedAt: number
  preview?: string
}

export interface KanbanTask {
  id: ID
  title: string
  description?: string
  tag?: string
  column: 'inbox' | 'todo' | 'progress' | 'waiting' | 'done'
  due?: string
  project: string
}

export interface Reminder {
  id: ID
  title: string
  due: string
  done: boolean
  list: string
  recurring?: string
}

export interface SharedLink {
  id: ID
  title: string
  url: string
  views: number
  hasPassword: boolean
  expires?: string
  createdAt: number
}

export interface Backup {
  id: ID
  label: string
  date: number
  size: number
  items: number
  kind: 'auto' | 'manual'
}

export interface KBArticle {
  id: ID
  title: string
  category: string
  links: ID[]
  excerpt: string
}
