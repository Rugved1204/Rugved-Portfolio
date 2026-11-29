import { useCallback, useEffect, useState } from 'react'

function readTheme() {
  return document.documentElement.classList.contains('dark') ? 'dark' : 'light'
}

// index.html applies the saved/system theme before paint; this hook keeps it in sync afterwards.
export function useTheme() {
  const [theme, setTheme] = useState(readTheme)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    document.documentElement.style.colorScheme = theme
  }, [theme])

  // Follow the OS setting until the visitor makes an explicit choice.
  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)')
    const onChange = (event) => {
      let saved = null
      try {
        saved = localStorage.getItem('theme')
      } catch {}
      if (!saved) setTheme(event.matches ? 'dark' : 'light')
    }
    media.addEventListener('change', onChange)
    return () => media.removeEventListener('change', onChange)
  }, [])

  const toggle = useCallback(() => {
    setTheme((current) => {
      const next = current === 'dark' ? 'light' : 'dark'
      try {
        localStorage.setItem('theme', next)
      } catch {}
      return next
    })
  }, [])

  return { theme, toggle }
}
