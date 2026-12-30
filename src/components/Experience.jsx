import { useEffect, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { experience } from '../data/profile.js'
import { matches, useLens } from '../hooks/useLens.jsx'

function Job({ job }) {
  const { lens } = useLens()
  const relevant = matches(job, lens)
  const [open, setOpen] = useState(relevant)
  useEffect(() => setOpen(relevant), [relevant, lens])

  return (
    <li className="grid gap-x-10 gap-y-2 py-8 first:pt-0 md:grid-cols-[11rem_1fr]">
      <p className="text-sm text-muted md:pt-1.5">{job.period}</p>
      <div>
        <h3 className="text-xl font-bold">{job.role}</h3>
        <p className={`font-medium ${relevant ? 'text-accent' : 'text-muted'}`}>{job.company}</p>
        {!relevant && (
          <button type="button" className="link mt-3 text-sm" aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? 'Hide details' : 'Show details'}
          </button>
        )}
        {open && (
          <>
            <ul className="mt-4 max-w-2xl list-disc space-y-2 pl-5 leading-relaxed marker:text-accent">
              {job.points.map((p) => <li key={p}>{p}</li>)}
            </ul>
            {job.links && (
              <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
                {job.links.map((l) => (
                  <a key={l.label} href={l.href} target="_blank" rel="noreferrer" className="link">
                    {l.label} <ArrowUpRight className="h-4 w-4" />
                  </a>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </li>
  )
}

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container-x">
        <h2 className="section-title">Experience</h2>
        <ol className="mt-10 divide-y divide-line">
          {experience.map((job) => <Job key={job.role} job={job} />)}
        </ol>
      </div>
    </section>
  )
}
