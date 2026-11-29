import { useEffect, useRef, useState } from 'react'
import { animate, motion, useInView } from 'framer-motion'
import { stats } from '../data/profile.js'
import { staggerChild, staggerParent } from './Reveal.jsx'

function Counter({ value, decimals = 0, suffix = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })
  const [display, setDisplay] = useState((0).toFixed(decimals))

  useEffect(() => {
    if (!inView) return
    const controls = animate(0, value, {
      duration: 1.6,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => setDisplay(latest.toFixed(decimals)),
    })
    return () => controls.stop()
  }, [inView, value, decimals])

  return (
    <span ref={ref} className="tabular-nums">
      {display}
      {suffix}
    </span>
  )
}

export default function Stats() {
  return (
    <section aria-label="Highlights" className="relative pb-8">
      <motion.div
        variants={staggerParent}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-60px' }}
        className="container-x grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4"
      >
        {stats.map((stat) => (
          <motion.div key={stat.label} variants={staggerChild} className="card card-hover p-5 sm:p-6">
            <p className="font-display text-3xl font-bold text-zinc-900 dark:text-white sm:text-4xl">
              <Counter value={stat.value} decimals={stat.decimals} suffix={stat.suffix} />
            </p>
            <p className="mt-1.5 text-sm text-zinc-500 dark:text-zinc-400">{stat.label}</p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}
