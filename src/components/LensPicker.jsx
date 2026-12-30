import { lenses } from '../data/profile.js'
import { useLens } from '../hooks/useLens.jsx'

export default function LensPicker({ all = true, current }) {
  const { lens, setLens } = useLens()
  const active = current ?? lens
  const options = [...(all ? [[null, 'Everything']] : []), ...Object.entries(lenses).map(([key, { label }]) => [key, label])]
  return (
    <div role="group" aria-label="Choose which work to show" className="flex flex-wrap gap-2">
      {options.map(([key, label]) => (
        <button key={label} type="button" className="tool-btn" aria-pressed={active === key} onClick={() => setLens(key)}>
          {label}
        </button>
      ))}
    </div>
  )
}
