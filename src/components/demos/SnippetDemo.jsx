import { useState } from 'react'

function Meter({ length, min, max }) {
  const good = length >= min && length <= max
  const note = good ? 'good length' : length < min ? 'a bit short' : 'may be cut off'
  return <span className={`text-sm tabular-nums ${good ? 'text-data' : 'text-marketing'}`}>{length} characters, {note}</span>
}

const cut = (text, max) => (text.length > max ? `${text.slice(0, max).trimEnd()} …` : text)

export default function SnippetDemo() {
  const [title, setTitle] = useState('Rugved Gaikwad | Software, Data and SEO')
  const [desc, setDesc] = useState(
    'Computer engineer in Pune who builds web apps, works with data in Python and SQL, and helps websites get found in search.',
  )

  return (
    <>
      <div className="min-h-[8.5rem] rounded-lg bg-paper p-4" aria-label="Search result preview">
        <p className="text-sm text-muted">rugved-gaikwad-portfolio.vercel.app</p>
        <p className="mt-1 break-words text-lg font-medium leading-snug text-software">{cut(title, 60) || 'Your title'}</p>
        <p className="mt-1 break-words text-sm leading-relaxed text-muted">{cut(desc, 155) || 'Your description'}</p>
      </div>
      <label className="mt-4 block">
        <span className="flex flex-wrap justify-between gap-x-3 text-sm font-medium">Page title <Meter length={title.length} min={30} max={60} /></span>
        <input className="field mt-1.5" value={title} onChange={(e) => setTitle(e.target.value)} />
      </label>
      <label className="mt-3 block">
        <span className="flex flex-wrap justify-between gap-x-3 text-sm font-medium">Description <Meter length={desc.length} min={70} max={155} /></span>
        <textarea rows={4} className="field mt-1.5 resize-none" value={desc} onChange={(e) => setDesc(e.target.value)} />
      </label>
    </>
  )
}
