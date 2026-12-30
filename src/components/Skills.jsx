import { lenses, skills } from '../data/profile.js'
import { useLens } from '../hooks/useLens.jsx'

const colour = { software: 'text-software', data: 'text-data', marketing: 'text-marketing' }

export default function Skills() {
  const { lens } = useLens()
  return (
    <section id="skills" className="section">
      <div className="container-x">
        <h2 className="section-title">Skills</h2>
        <div className="mt-10 grid gap-10 md:grid-cols-3">
          {Object.entries(skills).map(([key, list]) => (
            <div key={key} className={`transition-opacity duration-300 ${!lens || lens === key ? '' : 'opacity-75'}`}>
              <h3 className={`text-2xl font-bold ${colour[key]}`}>{lenses[key].label}</h3>
              <ul className="mt-4 columns-2 gap-6 leading-8">
                {list.map((s) => <li key={s} className="break-inside-avoid">{s}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
