import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { achievements } from '../data/profile.js'
import { iconMap } from './icons.jsx'
import { staggerChild, staggerParent } from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'

export default function Achievements() {
  return (
    <section id="achievements" className="section bg-white/50 dark:bg-white/[0.015]">
      <div className="container-x">
        <SectionHeading
          index="06"
          eyebrow="Achievements"
          title="Beyond the coursework"
          subtitle="Hackathons, research and recognition along the way."
        />

        <motion.ul
          variants={staggerParent}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {achievements.map((a) => {
            const Icon = iconMap[a.icon]
            const body = (
              <>
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-indigo-500/10 text-indigo-600 transition-all duration-300 group-hover:bg-gradient-to-br group-hover:from-indigo-500 group-hover:to-cyan-400 group-hover:text-white dark:text-indigo-400">
                  <Icon className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <h3 className="flex items-center gap-1 font-sans text-base font-semibold">
                    {a.title}
                    {a.href && (
                      <ArrowUpRight className="h-4 w-4 text-zinc-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-indigo-500" />
                    )}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{a.text}</p>
                </div>
              </>
            )
            return (
              <motion.li key={a.title} variants={staggerChild}>
                {a.href ? (
                  <a href={a.href} target="_blank" rel="noreferrer" className="card card-hover group flex h-full gap-4 p-5">
                    {body}
                  </a>
                ) : (
                  <div className="card card-hover group flex h-full gap-4 p-5">{body}</div>
                )}
              </motion.li>
            )
          })}
        </motion.ul>
      </div>
    </section>
  )
}
