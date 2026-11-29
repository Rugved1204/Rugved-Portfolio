import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, Copy, Mail, MapPin, Phone, Send } from 'lucide-react'
import { profile, socials } from '../data/profile.js'
import { GithubIcon, LeetcodeIcon, LinkedinIcon } from './icons.jsx'
import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'

function CopyEmail() {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {}
  }
  return (
    <button type="button" onClick={copy} className="icon-btn !h-9 !w-9" aria-label="Copy email address">
      <AnimatePresence mode="wait" initial={false}>
        <motion.span key={copied ? 'done' : 'copy'} initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.5, opacity: 0 }}>
          {copied ? <Check className="h-4 w-4 text-emerald-500" /> : <Copy className="h-4 w-4" />}
        </motion.span>
      </AnimatePresence>
      <span className="sr-only" aria-live="polite">
        {copied ? 'Email copied' : ''}
      </span>
    </button>
  )
}

const channels = [
  { icon: Mail, label: 'Email', value: profile.email, href: `mailto:${profile.email}`, copy: true },
  { icon: Phone, label: 'Phone', value: profile.phone, href: profile.phoneHref },
  { icon: MapPin, label: 'Location', value: `${profile.location} · open to relocation` },
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  const update = (field) => (event) => setForm((f) => ({ ...f, [field]: event.target.value }))

  // No backend: the form composes an email in the visitor's mail app.
  const submit = (event) => {
    event.preventDefault()
    const subject = encodeURIComponent(`Portfolio enquiry from ${form.name}`)
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`)
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
    setSent(true)
  }

  return (
    <section id="contact" className="section">
      <div className="container-x">
        <SectionHeading
          index="07"
          eyebrow="Contact"
          title={
            <>
              Let&apos;s build something <span className="gradient-text">reliable</span>
            </>
          }
          subtitle="Hiring for a data engineering, analytics or full-stack role? I'm available immediately and happy to talk."
        />

        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal className="flex flex-col gap-4">
            {channels.map(({ icon: Icon, label, value, href, copy }) => (
              <div key={label} className="card flex items-center gap-4 p-5">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-indigo-500 to-cyan-400 text-white">
                  <Icon className="h-5 w-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-medium uppercase tracking-wider text-zinc-500">{label}</p>
                  {href ? (
                    <a href={href} className="block truncate font-medium text-zinc-900 hover:text-indigo-600 dark:text-white dark:hover:text-indigo-400">
                      {value}
                    </a>
                  ) : (
                    <p className="truncate font-medium text-zinc-900 dark:text-white">{value}</p>
                  )}
                </div>
                {copy && <CopyEmail />}
              </div>
            ))}

            <div className="card p-5">
              <p className="text-xs font-medium uppercase tracking-wider text-zinc-500">Elsewhere</p>
              <div className="mt-3 flex flex-wrap gap-2">
                <a href={socials.linkedin} target="_blank" rel="noreferrer" className="btn-ghost !px-4 !py-2">
                  <LinkedinIcon className="h-4 w-4" /> LinkedIn
                </a>
                <a href={socials.github} target="_blank" rel="noreferrer" className="btn-ghost !px-4 !py-2">
                  <GithubIcon className="h-4 w-4" /> GitHub
                </a>
                <a href={socials.leetcode} target="_blank" rel="noreferrer" className="btn-ghost !px-4 !py-2">
                  <LeetcodeIcon className="h-4 w-4" /> LeetCode
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <form onSubmit={submit} className="card space-y-5 p-6 sm:p-8">
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-2 block text-sm font-medium text-zinc-800 dark:text-zinc-200">Name</span>
                  <input required autoComplete="name" value={form.name} onChange={update('name')} className="input" placeholder="Your name" />
                </label>
                <label className="block">
                  <span className="mb-2 block text-sm font-medium text-zinc-800 dark:text-zinc-200">Email</span>
                  <input
                    required
                    type="email"
                    autoComplete="email"
                    value={form.email}
                    onChange={update('email')}
                    className="input"
                    placeholder="you@company.com"
                  />
                </label>
              </div>
              <label className="block">
                <span className="mb-2 block text-sm font-medium text-zinc-800 dark:text-zinc-200">Message</span>
                <textarea
                  required
                  rows={5}
                  value={form.message}
                  onChange={update('message')}
                  className="input resize-none"
                  placeholder="Tell me about the role or project…"
                />
              </label>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs text-zinc-500">
                  {sent ? 'Your email app should have opened with the message ready.' : 'Opens your email app with the message filled in.'}
                </p>
                <button type="submit" className="btn-primary group">
                  Send message
                  <Send className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </button>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
