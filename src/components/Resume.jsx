import { Download, Eye, FileText } from 'lucide-react'
import { profile } from '../data/profile.js'
import Reveal from './Reveal.jsx'

export default function Resume() {
  return (
    <section id="resume" className="section !py-16 sm:!py-20" aria-label="Resume">
      <div className="container-x">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-600 via-violet-600 to-cyan-500 p-[1px] shadow-glow">
            <div className="relative overflow-hidden rounded-[calc(1.5rem-1px)] bg-zinc-950 px-6 py-12 sm:px-12 sm:py-14">
              <div aria-hidden="true" className="bg-grid absolute inset-0 opacity-30" />
              <div aria-hidden="true" className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-indigo-500/40 blur-3xl" />
              <div aria-hidden="true" className="absolute -bottom-24 left-1/3 h-64 w-64 rounded-full bg-cyan-400/25 blur-3xl" />

              <div className="relative flex flex-col items-start gap-8 lg:flex-row lg:items-center lg:justify-between">
                <div className="flex items-start gap-5">
                  <span className="hidden h-14 w-14 shrink-0 place-items-center rounded-2xl border border-white/15 bg-white/10 text-white backdrop-blur sm:grid">
                    <FileText className="h-7 w-7" />
                  </span>
                  <div>
                    <p className="font-mono text-xs uppercase tracking-[0.2em] text-indigo-300">Resume</p>
                    <h2 className="mt-2 text-3xl font-bold !text-white sm:text-4xl">Prefer the one-pager?</h2>
                    <p className="mt-3 max-w-lg text-zinc-300">
                      Everything above in a recruiter-friendly PDF: education, experience, projects and certifications.
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-3">
                  <a
                    href={profile.resumeUrl}
                    download
                    className="btn bg-white text-zinc-900 shadow-lg hover:bg-indigo-50"
                  >
                    <Download className="h-4 w-4" />
                    Download PDF
                  </a>
                  <a
                    href={profile.resumeUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn border border-white/25 text-white hover:bg-white/10"
                  >
                    <Eye className="h-4 w-4" />
                    View online
                  </a>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
