import { motion } from 'framer-motion'
import { ArrowUpRight, CheckCircle2, Clock } from 'lucide-react'
import { certifications } from '../data/profile.js'
import { staggerChild, staggerParent } from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'

export default function Certifications() {
  return (
    <section id="certifications" className="section">
      <div className="container-x">
        <SectionHeading
          index="05"
          eyebrow="Certifications"
          title="Verified credentials"
          subtitle="Industry certifications across the Microsoft, Oracle and Google Cloud ecosystems."
        />

        <motion.div
          variants={staggerParent}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
          className="grid gap-5 md:grid-cols-3"
        >
          {certifications.map((cert) => {
            const done = cert.status === 'Completed'
            const Wrapper = cert.href ? motion.a : motion.article
            const linkProps = cert.href ? { href: cert.href, target: '_blank', rel: 'noreferrer' } : {}
            return (
              <Wrapper
                key={cert.name}
                variants={staggerChild}
                {...linkProps}
                className="card card-hover group relative flex flex-col overflow-hidden p-6"
              >
                <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${cert.color}`} />
                <div className="flex items-start justify-between gap-4">
                  <span
                    className={`grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br ${cert.color} font-display text-sm font-bold text-white shadow-lg`}
                  >
                    {cert.mark}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                      done
                        ? 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                        : 'bg-amber-500/10 text-amber-700 dark:text-amber-300'
                    }`}
                  >
                    {done ? <CheckCircle2 className="h-3.5 w-3.5" /> : <Clock className="h-3.5 w-3.5" />}
                    {cert.status}
                  </span>
                </div>
                <p className="mt-5 font-mono text-xs uppercase tracking-wider text-zinc-500">{cert.issuer}</p>
                <h3 className="mt-1.5 text-lg font-semibold leading-snug">{cert.name}</h3>
                <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{cert.description}</p>
                {cert.href && (
                  <span className="mt-auto inline-flex items-center gap-1 pt-5 text-sm font-semibold text-indigo-600 dark:text-indigo-400">
                    View profile
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                )}
              </Wrapper>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
