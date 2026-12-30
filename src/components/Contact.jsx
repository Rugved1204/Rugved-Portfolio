import { useState } from 'react'
import { profile, socials } from '../data/profile.js'

function CopyEmail() {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {}
  }
  return <button type="button" onClick={copy} className="tool-btn" aria-live="polite">{copied ? 'Copied' : 'Copy'}</button>
}

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  const update = (field) => (event) => setForm((f) => ({ ...f, [field]: event.target.value }))

  const submit = (event) => {
    event.preventDefault()
    const subject = encodeURIComponent(`Portfolio enquiry from ${form.name}`)
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`)
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
    setSent(true)
  }

  return (
    <section id="contact" className="section">
      <div className="container-x grid gap-12 lg:grid-cols-2 lg:gap-20">
        <div>
          <h2 className="section-title">Get in touch</h2>
          <p className="mt-4 max-w-md text-lg leading-relaxed text-muted">
            I'm open to software, data and digital marketing roles, in Pune or elsewhere.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href={`mailto:${profile.email}`} className="link text-lg">{profile.email}</a>
            <CopyEmail />
          </div>
          <a href={profile.phoneHref} className="mt-3 inline-block text-lg hover:text-accent">{profile.phone}</a>
          <div className="mt-8 flex flex-wrap gap-6">
            <a href={socials.linkedin} target="_blank" rel="noreferrer" className="link">LinkedIn</a>
            <a href={socials.github} target="_blank" rel="noreferrer" className="link">GitHub</a>
            <a href={socials.leetcode} target="_blank" rel="noreferrer" className="link">LeetCode</a>
          </div>
        </div>
        <form onSubmit={submit} className="space-y-4">
          <label className="block font-medium">Name
            <input required autoComplete="name" value={form.name} onChange={update('name')} className="field mt-1.5 font-normal" />
          </label>
          <label className="block font-medium">Email
            <input required type="email" autoComplete="email" value={form.email} onChange={update('email')} className="field mt-1.5 font-normal" />
          </label>
          <label className="block font-medium">Message
            <textarea required rows={5} value={form.message} onChange={update('message')} className="field mt-1.5 resize-none font-normal" />
          </label>
          <button type="submit" className="btn-primary">Write the email</button>
          <p className="text-sm text-muted" aria-live="polite">
            {sent ? 'Your email app should have opened with the message ready.' : 'This opens your email app with the message filled in.'}
          </p>
        </form>
      </div>
    </section>
  )
}
