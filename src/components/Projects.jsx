import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Sparkles } from 'lucide-react'
import { projects, socials } from '../data/profile.js'
import { GithubIcon, iconMap } from './icons.jsx'
import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'

const filters = ['All', ...new Set(projects.map((p) => p.category))]

function ProjectVisual({ project }) {
  const Icon = iconMap[project.icon]
  return (
    <div className={`relative h-44 overflow-hidden bg-gradient-to-br ${project.accent} sm:h-52`}>
      <div className="bg-grid absolute inset-0 opacity-40 mix-blend-overlay" />
      {/* Abstract flow lines echoing a pipeline */}
      <svg className="absolute inset-0 h-full w-full opacity-40" viewBox="0 0 400 200" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 150 C 80 150, 120 60, 200 60 S 320 140, 400 90" fill="none" stroke="white" strokeWidth="1.5" />
        <path d="M0 175 C 90 175, 140 100, 220 100 S 330 170, 400 130" fill="none" stroke="white" strokeWidth="1" strokeDasharray="4 6" />
        <circle cx="200" cy="60" r="4" fill="white" />
        <circle cx="220" cy="100" r="3" fill="white" />
      </svg>
      <div className="absolute inset-0 grid place-items-center">
        <span className="grid h-16 w-16 place-items-center rounded-2xl border border-white/30 bg-white/15 text-white shadow-2xl backdrop-blur-md transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6">
          <Icon className="h-8 w-8" />
        </span>
      </div>
      <span className="absolute left-4 top-4 rounded-full bg-black/25 px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-wider text-white backdrop-blur">
        {project.category}
      </span>
      {project.featured && (
        <span className="absolute right-4 top-4 inline-flex items-center gap-1 rounded-full bg-white px-3 py-1 text-[11px] font-semibold text-zinc-900">
          <Sparkles className="h-3 w-3" /> Featured
        </span>
      )}
    </div>
  )
}

function ProjectCard({ project }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className={`card card-hover group flex flex-col overflow-hidden ${project.featured ? 'lg:col-span-2 lg:flex-row' : ''}`}
    >
      <div className={project.featured ? 'lg:w-[42%] lg:shrink-0 lg:[&>div]:h-full' : ''}>
        <ProjectVisual project={project} />
      </div>

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <h3 className="text-xl font-semibold leading-snug sm:text-2xl">{project.title}</h3>
        <p className="mt-3 leading-relaxed text-zinc-600 dark:text-zinc-400">{project.description}</p>

        <ul className="mt-5 space-y-2.5">
          {project.points.map((point) => (
            <li key={point} className="flex gap-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-indigo-500" />
              {point}
            </li>
          ))}
        </ul>

        <div className="mt-auto pt-6">
          <ul className="flex flex-wrap gap-2" aria-label="Tech stack">
            {project.tech.map((t) => (
              <li key={t} className="chip font-mono !text-[11px]">
                {t}
              </li>
            ))}
          </ul>
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-zinc-900 transition-colors hover:text-indigo-600 dark:text-white dark:hover:text-indigo-400"
            aria-label={`View ${project.title} source code on GitHub`}
          >
            <GithubIcon className="h-4 w-4" />
            View source
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </div>
      </div>
    </motion.article>
  )
}

export default function Projects() {
  const [filter, setFilter] = useState('All')
  const visible = filter === 'All' ? projects : projects.filter((p) => p.category === filter)

  return (
    <section id="projects" className="section bg-white/50 dark:bg-white/[0.015]">
      <div className="container-x">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            index="04"
            eyebrow="Projects"
            title="Selected work"
            subtitle="From warehouse-style ELT with quality gates to NLP and full-stack apps."
          />
          <Reveal className="mb-12 sm:mb-16">
            <div role="group" aria-label="Filter projects" className="inline-flex flex-wrap gap-1 rounded-full border border-zinc-200 bg-white/70 p-1 dark:border-white/10 dark:bg-white/[0.03]">
              {filters.map((f) => (
                <button
                  key={f}
                  type="button"
                  aria-pressed={filter === f}
                  onClick={() => setFilter(f)}
                  className="relative rounded-full px-4 py-1.5 text-sm font-medium"
                >
                  {filter === f && (
                    <motion.span
                      layoutId="project-filter"
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-indigo-500 to-cyan-500"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span
                    className={`relative z-10 transition-colors ${
                      filter === f ? 'text-white' : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white'
                    }`}
                  >
                    {f}
                  </span>
                </button>
              ))}
            </div>
          </Reveal>
        </div>

        <motion.div layout className="grid gap-6 lg:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {visible.map((project) => (
              <ProjectCard key={project.title} project={project} />
            ))}
          </AnimatePresence>
        </motion.div>

        <Reveal className="mt-12 text-center">
          <a href={socials.github} target="_blank" rel="noreferrer" className="btn-ghost">
            <GithubIcon className="h-4 w-4" />
            More on GitHub
          </a>
        </Reveal>
      </div>
    </section>
  )
}
