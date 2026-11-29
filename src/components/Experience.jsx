import { motion } from 'framer-motion'
import { ArrowUpRight, Briefcase, Calendar, MapPin } from 'lucide-react'
import { experience } from '../data/profile.js'
import SectionHeading from './SectionHeading.jsx'

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container-x">
        <SectionHeading
          index="03"
          eyebrow="Experience"
          title="Where I've worked"
          subtitle="Hands-on analysis for real clients, plus systems and infrastructure training."
        />

        <ol className="relative space-y-8 before:absolute before:left-[19px] before:top-2 before:h-[calc(100%-1rem)] before:w-px before:bg-gradient-to-b before:from-indigo-500 before:via-violet-500/40 before:to-transparent sm:before:left-[23px]">
          {experience.map((job, i) => (
            <motion.li
              key={job.role}
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: i * 0.1 }}
              className="relative pl-14 sm:pl-16"
            >
              <span className="absolute left-0 top-0 grid h-10 w-10 place-items-center rounded-full border border-indigo-500/30 bg-zinc-50 text-indigo-600 shadow-glow dark:bg-ink-950 dark:text-indigo-400 sm:h-12 sm:w-12">
                <Briefcase className="h-[18px] w-[18px]" />
              </span>

              <article className="card card-hover p-6 sm:p-8">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <h3 className="text-xl font-semibold sm:text-2xl">{job.role}</h3>
                    <p className="mt-1 font-medium text-indigo-600 dark:text-indigo-400">{job.company}</p>
                  </div>
                  <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-zinc-500 dark:text-zinc-400 sm:flex-col sm:items-end">
                    <span className="flex items-center gap-1.5 font-mono text-xs">
                      <Calendar className="h-3.5 w-3.5" />
                      {job.period}
                    </span>
                    {job.location && (
                      <span className="flex items-center gap-1.5 text-xs">
                        <MapPin className="h-3.5 w-3.5" />
                        {job.location}
                      </span>
                    )}
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {job.highlights.map((h) => (
                    <span
                      key={h}
                      className="chip !border-emerald-500/25 !bg-emerald-500/10 !text-emerald-700 dark:!text-emerald-300"
                    >
                      {h}
                    </span>
                  ))}
                </div>

                <ul className="mt-5 space-y-3">
                  {job.points.map((point) => (
                    <li key={point} className="flex gap-3 text-[15px] leading-relaxed text-zinc-600 dark:text-zinc-400">
                      <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-br from-indigo-500 to-cyan-400" />
                      {point}
                    </li>
                  ))}
                </ul>

                {job.link && (
                  <a
                    href={job.link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-zinc-900 hover:text-indigo-600 dark:text-white dark:hover:text-indigo-400"
                  >
                    {job.link.label}
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                )}
              </article>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  )
}
