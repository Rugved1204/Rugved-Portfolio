import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { projects, socials } from '../data/profile.js'
import { matches, useLens } from '../hooks/useLens.jsx'
import ProjectVisual from './ProjectVisual.jsx'
import LensPicker from './LensPicker.jsx'

function Project({ project, wide }) {
  return (
    <motion.article
      layout="position"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className={`group relative ${wide ? 'grid items-center gap-6 md:col-span-2 md:grid-cols-2 md:gap-12' : ''}`}
    >
      <ProjectVisual project={project} />
      <div className={wide ? '' : 'mt-5'}>
        <h3 className={`font-bold ${wide ? 'text-3xl leading-tight sm:text-4xl' : 'text-2xl'}`}>{project.title}</h3>
        <p className="mt-3 max-w-xl leading-relaxed text-muted">{project.description}</p>
        <p className="mt-4 text-sm font-medium">{project.tech.join(', ')}</p>
        {project.href && (
          <a href={project.href} target="_blank" rel="noreferrer" className="link mt-4 after:absolute after:inset-0" aria-label={`${project.title} on GitHub`}>
            View code <ArrowUpRight className="h-4 w-4" />
          </a>
        )}
      </div>
    </motion.article>
  )
}

export default function Projects() {
  const { lens } = useLens()
  const visible = projects.filter((p) => matches(p, lens))
  return (
    <section id="projects" className="section">
      <div className="container-x">
        <div className="flex flex-wrap items-center justify-between gap-5">
          <h2 className="section-title">Projects</h2>
          <LensPicker />
        </div>
        <div className="mt-10 grid gap-x-12 gap-y-14 md:grid-cols-2">
          <AnimatePresence mode="popLayout" initial={false}>
            {visible.map((p, i) => <Project key={p.title} project={p} wide={i === 0 && visible.length % 2 === 1} />)}
          </AnimatePresence>
        </div>
        <a href={socials.github} target="_blank" rel="noreferrer" className="link mt-12">
          More on GitHub <ArrowUpRight className="h-4 w-4" />
        </a>
      </div>
    </section>
  )
}
