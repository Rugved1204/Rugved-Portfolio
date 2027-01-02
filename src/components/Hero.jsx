import { AnimatePresence, motion } from 'framer-motion'
import { Download } from 'lucide-react'
import { defaultIntro, facts, lenses, profile } from '../data/profile.js'
import { useLens } from '../hooks/useLens.jsx'
import LensPicker from './LensPicker.jsx'
import ApiDemo from './demos/ApiDemo.jsx'
import PipelineDemo from './demos/PipelineDemo.jsx'
import SnippetDemo from './demos/SnippetDemo.jsx'

const demos = {
  software: { title: 'Try a property listings API', Demo: ApiDemo },
  data: { title: 'Try to break this data pipeline', Demo: PipelineDemo },
  marketing: { title: 'Write a better search result', Demo: SnippetDemo },
}
const colour = { software: 'text-software', data: 'text-data', marketing: 'text-marketing' }

export default function Hero() {
  const { lens, setLens } = useLens()
  const shown = lens ?? 'software'
  const { title, Demo } = demos[shown]

  return (
    <section id="top" className="pt-28 sm:pt-32">
      <div className="container-x grid gap-12 pb-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        <div>
          <div className="flex items-center gap-4">
            {profile.photo && <img src={profile.photo} alt={profile.name} className="h-14 w-14 rounded-full object-cover" />}
            <p className="text-lg font-semibold">{profile.name}, {profile.title}</p>
          </div>

          <h1 className="mt-5 text-[2.6rem] font-extrabold leading-[1.05] tracking-tight sm:text-6xl lg:text-[3.5rem] xl:text-[4.25rem]">
            {Object.entries(lenses).map(([key, { line, label }]) => (
              <button
                key={key}
                type="button"
                aria-pressed={lens === key}
                title={`Show my ${label.toLowerCase()} side`}
                onClick={() => setLens(lens === key ? null : key)}
                className={`block text-left transition-colors duration-300 ${
                  !lens || lens === key ? colour[key] : 'text-ink/45 hover:text-ink/70'
                }`}
              >
                {line}{' '}
              </button>
            ))}
          </h1>

          <p className="mt-5 text-sm text-muted">
            {lens ? (
              <>
                Showing my {lenses[lens].label.toLowerCase()} side.{' '}
                <button type="button" className="link" onClick={() => setLens(null)}>Show everything</button>
              </>
            ) : (
              'Tap a line to see that side of my work.'
            )}
          </p>

          <p className="mt-6 max-w-xl text-lg leading-relaxed min-h-[7.5rem] sm:min-h-[5.5rem]">{lens ? lenses[lens].intro : defaultIntro}</p>

          <div className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-4">
            <a href="#projects" className="btn-primary">See my projects</a>
            <a href={profile.resumeUrl} download className="btn-ghost"><Download className="h-4 w-4" /> Resume</a>
            <a href="#challenge" className="link sm:ml-2">Play a 1-minute challenge</a>
          </div>
        </div>

        <div className="self-start rounded-2xl border border-line bg-surface p-5 sm:p-7 lg:min-h-[27.5rem]">
          <LensPicker all={false} current={shown} />
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={shown} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.18 }}>
              <h2 className="mb-5 mt-6 text-xl font-bold">{title}</h2>
              <Demo />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <div className="border-t border-line">
        <dl className="container-x grid grid-cols-2 gap-x-6 gap-y-8 py-10 lg:grid-cols-4">
          {facts.map((f) => (
            <div key={f.label} className="flex flex-col-reverse justify-end">
              <dt className="mt-1 max-w-[13rem] text-sm text-muted">{f.label}</dt>
              <dd className="font-display text-3xl font-bold">{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
