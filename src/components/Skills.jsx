import { motion } from 'framer-motion'
import { marquee, skillGroups } from '../data/profile.js'
import { iconMap } from './icons.jsx'
import { staggerChild, staggerParent } from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'

function Marquee() {
  const items = [...marquee, ...marquee]
  return (
    <div className="mask-fade-x relative mt-14 overflow-hidden py-2" aria-hidden="true">
      <div className="flex w-max animate-marquee gap-3 hover:[animation-play-state:paused]">
        {items.map((name, i) => (
          <span
            key={`${name}-${i}`}
            className="whitespace-nowrap rounded-full border border-zinc-200 bg-white px-5 py-2 font-display text-sm font-medium text-zinc-700 dark:border-white/10 dark:bg-white/[0.03] dark:text-zinc-300"
          >
            {name}
          </span>
        ))}
      </div>
    </div>
  )
}

export default function Skills() {
  return (
    <section id="skills" className="section bg-white/50 dark:bg-white/[0.015]">
      <div className="container-x">
        <SectionHeading
          index="02"
          eyebrow="Skills"
          title="The toolkit"
          subtitle="Strongest in Python, SQL and the Microsoft data stack, with solid footing in cloud, systems and web development."
        />

        <motion.div
          variants={staggerParent}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {skillGroups.map((group) => {
            const Icon = iconMap[group.icon]
            return (
              <motion.article
                key={group.id}
                variants={staggerChild}
                className="card card-hover group relative overflow-hidden p-6"
              >
                <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-indigo-500/10 blur-2xl transition-opacity duration-500 group-hover:opacity-100 dark:bg-indigo-500/20 sm:opacity-0" />
                <div className="relative flex items-center gap-3">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-indigo-500 to-cyan-400 text-white shadow-lg shadow-indigo-500/25 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="text-lg font-semibold">{group.title}</h3>
                </div>
                <ul className="relative mt-5 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <li key={skill} className="chip group-hover:border-indigo-200 dark:group-hover:border-indigo-400/20">
                      {skill}
                    </li>
                  ))}
                </ul>
              </motion.article>
            )
          })}
        </motion.div>
      </div>

      <Marquee />
    </section>
  )
}
