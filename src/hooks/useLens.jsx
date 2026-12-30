import { createContext, useContext, useEffect, useState } from 'react'
import { lenses } from '../data/profile.js'

const LensContext = createContext()

const fromUrl = () => {
  const role = new URLSearchParams(window.location.search).get('role')
  return Object.hasOwn(lenses, role ?? '') ? role : null
}

export function LensProvider({ children }) {
  const [lens, setLens] = useState(fromUrl)

  useEffect(() => {
    document.documentElement.dataset.lens = lens ?? 'all'
    try {
      const url = new URL(window.location.href)
      lens ? url.searchParams.set('role', lens) : url.searchParams.delete('role')
      window.history.replaceState(null, '', url)
    } catch {}
  }, [lens])

  return <LensContext.Provider value={{ lens, setLens }}>{children}</LensContext.Provider>
}

export const useLens = () => useContext(LensContext)

export const matches = (item, lens) => !lens || item.lens.includes(lens)
