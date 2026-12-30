import { useState } from 'react'

const seed = [
  { id: 1, title: '2 BHK, Wagholi', rent: 18000 },
  { id: 2, title: 'Studio, Viman Nagar', rent: 15000 },
]
const extras = ['1 BHK, Kharadi', '3 BHK, Baner', 'Row house, Lohegaon']

export default function ApiDemo() {
  const [items, setItems] = useState(seed)
  const [nextId, setNextId] = useState(3)
  const [reply, setReply] = useState({ call: 'GET /listings', status: '200 OK', body: seed })

  const get = () => setReply({ call: 'GET /listings', status: '200 OK', body: items })
  const post = () => {
    const item = { id: nextId, title: extras[nextId % extras.length], rent: 12000 + nextId * 1500 }
    setItems([...items, item])
    setNextId(nextId + 1)
    setReply({ call: 'POST /listings', status: '201 Created', body: item })
  }
  const remove = () => {
    const last = items.at(-1)
    if (!last) return setReply({ call: 'DELETE /listings/1', status: '404 Not Found', body: { error: 'No listings left' } })
    setItems(items.slice(0, -1))
    setReply({ call: `DELETE /listings/${last.id}`, status: '200 OK', body: { deleted: last.id } })
  }

  const rows = Array.isArray(reply.body) ? reply.body : [reply.body]
  const text = rows.map((r) => JSON.stringify(r, null, 1).replace(/\n\s*/g, ' ')).join('\n')

  return (
    <>
      <div className="flex flex-wrap gap-2">
        <button type="button" className="tool-btn" onClick={get}>List all</button>
        <button type="button" className="tool-btn" onClick={post}>Add a listing</button>
        <button type="button" className="tool-btn" onClick={remove}>Delete the last</button>
      </div>
      <div className="mt-5 flex flex-wrap justify-between gap-2 font-mono text-sm" aria-live="polite">
        <span className="font-semibold">{reply.call}</span>
        <span className={reply.status.startsWith('4') ? 'text-marketing' : 'text-data'}>{reply.status}</span>
      </div>
      <pre className="mt-2 h-40 overflow-auto whitespace-pre-wrap rounded-lg bg-paper p-4 font-mono text-[13px] leading-relaxed">
        {text || '[]'}
      </pre>
      <p className="mt-4 text-sm text-muted">{items.length} listings stored. This runs in your browser, no server involved.</p>
    </>
  )
}
