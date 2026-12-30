const Pipeline = () => (
  <>
    {[0, 1, 2, 3, 4].map((i) => (
      <g key={i}>
        <rect x={24} y={44 + i * 32} width={i === 1 ? 70 : 112} height="16" rx="3" opacity={i === 1 || i === 3 ? 0.4 : 0.75} />
        {i !== 1 && i !== 3 && <rect x="264" y={76 + ((i / 2) * 32)} width="112" height="16" rx="3" />}
      </g>
    ))}
    <rect x="180" y="28" width="40" height="184" rx="6" opacity="0.25" />
    <path d="m191 118 7 8 12-14" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
  </>
)

const Listings = () => (
  <>
    {[0, 1, 2].map((i) => (
      <g key={i} transform={`translate(${32 + i * 116} 48)`}>
        <rect width="104" height="144" rx="8" opacity={i === 1 ? 1 : 0.35} />
        <g className={i === 1 ? 'text-software' : ''} fill="currentColor">
          <path d="M52 24 84 50v34H20V50Z" />
          <rect x="16" y="102" width="56" height="8" rx="2" />
          <rect x="16" y="118" width="36" height="8" rx="2" opacity="0.6" />
        </g>
      </g>
    ))}
  </>
)

const Phone = () => (
  <>
    <rect x="136" y="22" width="128" height="240" rx="18" />
    <g className="text-software" fill="currentColor">
      <rect x="152" y="46" width="52" height="10" rx="3" />
      {[0, 1, 2, 3].map((i) => (
        <g key={i} transform={`translate(152 ${72 + i * 38})`}>
          <rect width="96" height="28" rx="6" opacity="0.14" />
          <rect x="10" y="10" width="38" height="8" rx="2" opacity="0.7" />
          {i === 2 ? <circle cx="82" cy="14" r="5.5" fill="none" stroke="currentColor" strokeWidth="2.5" /> : <circle cx="82" cy="14" r="7" />}
        </g>
      ))}
    </g>
  </>
)

const mood = [30, 52, 18, -24, -46, -14, 26, 60, 44, -30, 14, 48]
const Sentiment = () => (
  <>
    {mood.map((v, i) => (
      <rect key={i} x={32 + i * 28.5} y={v > 0 ? 118 - v : 124} width="20" height={Math.abs(v)} rx="3" opacity={v > 0 ? 1 : 0.45} />
    ))}
    <rect x="28" y="119.5" width="346" height="3" rx="1.5" />
  </>
)

const caps = ['#d64550', '#f2b632', '#7a4fb5', '#3fa66b', '#4aa3df', '#8a94a3']
const Tubes = () => (
  <>
    {caps.map((c, i) => (
      <g key={c} transform={`translate(${46 + i * 54} 44)`}>
        <path d="M4 24h30v106a15 15 0 0 1-30 0Z" opacity="0.35" />
        <path d={`M4 ${66 + ((i * 17) % 40)}h30V130a15 15 0 0 1-30 0Z`} opacity="0.85" />
        <rect width="38" height="28" rx="5" fill={c} stroke="currentColor" strokeWidth="2" />
      </g>
    ))}
  </>
)

const Gallery = () => (
  <>
    {Array.from({ length: 27 }, (_, i) => (
      <rect key={i} x={29 + (i % 9) * 38.5} y={48 + Math.floor(i / 9) * 50} width="32" height="42" rx="4" opacity={[1, 0.4, 0.7, 0.25, 0.85][(i * 7) % 5]} />
    ))}
  </>
)

const Lines = () => (
  <>
    <rect x="70" y="58" width="260" height="34" rx="6" className="fill-software" />
    <rect x="70" y="104" width="180" height="34" rx="6" className="fill-data" />
    <rect x="70" y="150" width="222" height="34" rx="6" className="fill-marketing" />
  </>
)

const visuals = {
  pipeline: ['bg-data text-surface', Pipeline],
  listings: ['bg-software text-surface', Listings],
  phone: ['bg-software text-surface', Phone],
  sentiment: ['bg-data text-surface', Sentiment],
  tubes: ['bg-software text-surface', Tubes],
  gallery: ['bg-marketing text-surface', Gallery],
  lines: ['border border-line bg-surface text-ink', Lines],
}

export default function ProjectVisual({ project }) {
  if (project.image)
    return <img src={project.image} alt={`${project.title} screenshot`} loading="lazy" className="aspect-[5/3] w-full rounded-xl object-cover object-top" />
  const [tone, Art] = visuals[project.visual]
  return (
    <div className={`aspect-[5/3] overflow-hidden rounded-xl ${tone}`}>
      <svg viewBox="0 0 400 240" fill="currentColor" className="h-full w-full transition-transform duration-500 group-hover:scale-105" aria-hidden="true">
        <Art />
      </svg>
    </div>
  )
}
