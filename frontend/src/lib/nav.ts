import {
  LayoutDashboard, BookOpen, Network, StickyNote, Code2, KeyRound,
  Folder, Trello, Calendar, BellRing, Star, Link2, Archive, Trash2,
  Settings as SettingsIcon, type LucideIcon,
} from 'lucide-react'

export interface NavItem {
  label: string
  path: string
  icon: LucideIcon
  shortcut?: string
}

export interface NavGroup {
  label?: string
  items: NavItem[]
}

export const navGroups: NavGroup[] = [
  {
    label: 'Main',
    items: [
      { label: 'Dashboard', path: '/', icon: LayoutDashboard, shortcut: '⌘1' },
      { label: 'Journal', path: '/journal', icon: BookOpen, shortcut: '⌘2' },
      { label: 'Knowledge Base', path: '/knowledge', icon: Network, shortcut: '⌘3' },
    ],
  },
  {
    label: 'Content',
    items: [
      { label: 'Notes', path: '/notes', icon: StickyNote, shortcut: '⌘4' },
      { label: 'Snippets', path: '/snippets', icon: Code2, shortcut: '⌘5' },
      { label: 'Secrets', path: '/secrets', icon: KeyRound, shortcut: '⌘6' },
      { label: 'Files', path: '/files', icon: Folder, shortcut: '⌘7' },
    ],
  },
  {
    label: 'Planning',
    items: [
      { label: 'Kanban', path: '/kanban', icon: Trello, shortcut: '⌘8' },
      { label: 'Calendar', path: '/calendar', icon: Calendar, shortcut: '⌘9' },
      { label: 'Reminders', path: '/reminders', icon: BellRing, shortcut: '⌘0' },
    ],
  },
  {
    label: 'Links',
    items: [
      { label: 'Favorites', path: '/favorites', icon: Star },
      { label: 'Shared Links', path: '/shared', icon: Link2 },
    ],
  },
  {
    label: 'System',
    items: [
      { label: 'Backups', path: '/backups', icon: Archive },
      { label: 'Trash', path: '/trash', icon: Trash2 },
      { label: 'Settings', path: '/settings', icon: SettingsIcon },
    ],
  },
]
