import {
  Award,
  Brain,
  Building2,
  Cloud,
  Code2,
  Database,
  FileText,
  MessageSquareText,
  Server,
  Star,
  Trophy,
  Workflow,
} from 'lucide-react'

// Maps the string keys used in profile.js to icon components.
export const iconMap = {
  award: Award,
  brain: Brain,
  building: Building2,
  cloud: Cloud,
  code: Code2,
  database: Database,
  message: MessageSquareText,
  paper: FileText,
  server: Server,
  star: Star,
  trophy: Trophy,
  workflow: Workflow,
}

// Brand marks are drawn inline so they don't depend on an icon library's brand set.
export function GithubIcon({ className = 'h-5 w-5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 .5C5.65.5.5 5.65.5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.53-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.26 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  )
}

export function LinkedinIcon({ className = 'h-5 w-5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
    </svg>
  )
}

export function LeetcodeIcon({ className = 'h-5 w-5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M13.48 0a1.37 1.37 0 0 0-.96.44L7.12 6.22l-2.6 2.78A5.6 5.6 0 0 0 3 12.4c-.03.42 0 .85.08 1.27.18 1 .64 1.95 1.36 2.7l4.33 4.36c1.95 1.97 5.16 1.99 7.13.04l2.61-2.58a1.38 1.38 0 1 0-1.94-1.96l-2.61 2.58a2.3 2.3 0 0 1-3.23-.02l-4.32-4.37a2.5 2.5 0 0 1-.68-1.66c0-.45.1-.9.31-1.3.1-.19.24-.38.4-.55l4.3-4.6 4.12 4.18-.01.01-.02.02L13 12.4l-.02.03c-.03.04-.05.08-.08.12a1.36 1.36 0 0 0 .2 1.73 1.38 1.38 0 0 0 1.94 0l1.7-1.67a1.37 1.37 0 0 0 .08-1.84L14.4 8.25 14.38 8.2a1.6 1.6 0 0 0-.13-.14l-2.5-2.56 2.73-2.93A1.37 1.37 0 0 0 13.48 0Zm-1.12 10.85a1.38 1.38 0 1 0 0 2.76h7.86a1.38 1.38 0 1 0 0-2.76h-7.86Z" />
    </svg>
  )
}
