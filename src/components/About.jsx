import { motion } from 'framer-motion'
import { Briefcase, GraduationCap, Languages, MapPin, Plane } from 'lucide-react'
import { education, languages, profile } from '../data/profile.js'
import Reveal, { staggerChild, staggerParent } from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'

const facts = [
  { icon: MapPin, label: 'Based in', value: profile.location },
  { icon: Briefcase, label: 'Availability', value: 'Immediate, full-time' },
  { icon: Plane, label: 'Relocation', value: 'Open, flexible arrangements' },
  {
    icon: Languages,
    label: 'Languages',
    value: languages.map((l) => `${l.name} (${l.level})`).join(', '),
  },
]

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container-x">
        <SectionHeading
          index="01"
          eyebrow="About"
          title={
            <>
              Data you can <span className="gradient-text">depend on</span>
            </>
          }
        />

        <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
          <div>
            <Reveal>
              <p className="text-lg leading-relaxed text-zinc-700 dark:text-zinc-300">{profile.summary}</p>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-5 leading-relaxed text-zinc-600 dark:text-zinc-400">
                My most recent build is an end-to-end ELT platform that catches bad data before it reaches a report,
                and recovers when the source schema changes. Before that I worked as a data science intern, and I
                have also shipped a MERN web app, so I&apos;m comfortable on both sides of the data. I&apos;m also
                a Smart India Hackathon finalist with two published research papers.
              </p>
            </Reveal>

            <motion.dl
              variants={staggerParent}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: '-60px' }}
              className="mt-10 grid gap-3 sm:grid-cols-2"
            >
              {facts.map(({ icon: Icon, label, value }) => (
                <motion.div key={label} variants={staggerChild} className="card flex gap-4 p-4">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <dt className="text-xs font-medium uppercase tracking-wider text-zinc-500">{label}</dt>
                    <dd className="mt-0.5 text-sm font-medium text-zinc-900 dark:text-zinc-100">{value}</dd>
                  </div>
                </motion.div>
              ))}
            </motion.dl>
          </div>

          <Reveal delay={0.15} className="card p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <GraduationCap className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
              <h3 className="text-lg font-semibold">Education</h3>
            </div>
            <ol className="relative mt-6 space-y-8 border-l border-zinc-200 pl-6 dark:border-white/10">
              {education.map((entry, i) => (
                <li key={entry.degree} className="relative">
                  <span
                    className={`absolute -left-[31px] top-1 h-3.5 w-3.5 rounded-full border-2 border-zinc-50 dark:border-ink-900 ${
                      i === 0 ? 'bg-gradient-to-br from-indigo-500 to-cyan-400' : 'bg-zinc-300 dark:bg-zinc-600'
                    }`}
                  />
                  <p className="font-mono text-xs text-zinc-500">{entry.period}</p>
                  <h4 className="mt-1 font-sans text-base font-semibold">{entry.degree}</h4>
                  <p className="mt-0.5 text-sm text-zinc-600 dark:text-zinc-400">{entry.school}</p>
                  <span className="chip mt-2 !border-indigo-500/20 !bg-indigo-500/10 !text-indigo-700 dark:!text-indigo-300">
                    {entry.score}
                  </span>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
