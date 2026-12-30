import { useState } from 'react'

const clean = [
  { id: '101', date: '2026-03-01', amount: '1200' },
  { id: '102', date: '2026-03-02', amount: '860' },
  { id: '103', date: '2026-03-04', amount: '2140' },
]
const faults = {
  duplicate: 'Duplicate a row',
  date: 'Break a date',
  missing: 'Remove a value',
  schema: 'Rename a column',
}

function validate(rows) {
  const seen = new Set()
  return rows.map((row) => {
    let issue = ''
    if (seen.has(row.id)) issue = 'duplicate id'
    else if (!row.amount) issue = 'missing amount'
    else if (Number.isNaN(Date.parse(row.date))) issue = 'invalid date'
    seen.add(row.id)
    return { ...row, issue }
  })
}

export default function PipelineDemo() {
  const [on, setOn] = useState({ date: true })
  const toggle = (key) => setOn({ ...on, [key]: !on[key] })

  const raw = clean.map((r) => ({ ...r }))
  if (on.date) raw[1].date = '2026-13-45'
  if (on.missing) raw[2].amount = ''
  if (on.duplicate) raw.push({ ...clean[0] })
  const rows = validate(raw)
  const rejected = rows.filter((r) => r.issue).length

  return (
    <>
      <div className="flex flex-wrap gap-2">
        {Object.entries(faults).map(([key, label]) => (
          <button key={key} type="button" className="tool-btn" aria-pressed={!!on[key]} onClick={() => toggle(key)}>
            {label}
          </button>
        ))}
      </div>
      <div className="mt-5 min-h-[11.5rem]">
        <table className="w-full text-left text-sm tabular-nums">
          <thead className="text-muted">
            <tr>
              <th className="pb-2 font-medium">id</th>
              <th className="pb-2 font-medium">date</th>
              <th className={`pb-2 font-medium ${on.schema ? 'text-marketing' : ''}`}>{on.schema ? 'amt' : 'amount'}</th>
              <th className="pb-2 font-medium">check</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
              <tr key={i} className="border-t border-line">
                <td className="py-2">{row.id}</td>
                <td>{row.date}</td>
                <td>{row.amount || '–'}</td>
                <td className={row.issue ? 'font-medium text-marketing' : 'text-data'}>{row.issue || 'passed'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-4 text-sm" aria-live="polite">
        <strong>{rows.length - rejected} loaded, {rejected} rejected.</strong>{' '}
        <span className="text-muted">{on.schema ? 'Column "amt" was recognised as "amount".' : 'All columns match the schema.'}</span>
      </p>
    </>
  )
}
