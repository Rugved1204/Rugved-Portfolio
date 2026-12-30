import { ArrowUpRight } from 'lucide-react'
import { achievements, certificatesFolder, certifications, courses, education, languages, virtualInternships } from '../data/profile.js'
import { matches, useLens } from '../hooks/useLens.jsx'

const Group = ({ title, children }) => (
  <div>
    <h3 className="text-xl font-bold">{title}</h3>
    <ul className="mt-4 divide-y divide-line border-t border-line">{children}</ul>
  </div>
)

function Credentials({ items }) {
  const { lens } = useLens()
  return [...items]
    .sort((a, b) => matches(b, lens) - matches(a, lens))
    .map((c) => (
      <li key={c.name} className="flex items-baseline justify-between gap-4 py-3.5">
        {c.href ? (
          <a href={c.href} target="_blank" rel="noreferrer" className="link">{c.name} <ArrowUpRight className="h-4 w-4 shrink-0" /></a>
        ) : (
          <span className="font-medium">{c.name}</span>
        )}
        <span className="shrink-0 text-sm text-muted">{c.issuer}</span>
      </li>
    ))
}

export default function Background() {
  return (
    <section id="background" className="section">
      <div className="container-x">
        <h2 className="section-title">Background</h2>
        <div className="mt-10 grid gap-x-14 gap-y-12 md:grid-cols-2">
          <Group title="Certifications">
            <Credentials items={certifications} />
          </Group>
          <Group title="Virtual internships">
            <Credentials items={virtualInternships} />
          </Group>
          <Group title="Courses">
            <Credentials items={courses} />
            <li className="py-3.5">
              <a href={certificatesFolder} target="_blank" rel="noreferrer" className="link">See all certificates <ArrowUpRight className="h-4 w-4" /></a>
            </li>
          </Group>
          <Group title="Education">
            {education.map((e) => (
              <li key={e.degree} className="flex items-baseline justify-between gap-4 py-3.5">
                <span>
                  <span className="font-medium">{e.degree}</span>
                  <span className="block text-sm text-muted">{e.school}, {e.period}</span>
                </span>
                <span className="shrink-0 text-sm font-medium">{e.score}</span>
              </li>
            ))}
          </Group>
          <Group title="Recognition and research">
            {achievements.map((a) => (
              <li key={a.title} className="py-3.5">
                <span className="font-medium">{a.title}</span>
                <span className="block text-sm text-muted">{a.text}</span>
              </li>
            ))}
          </Group>
          <Group title="Languages">
            <li className="py-3.5">{languages}</li>
          </Group>
        </div>
      </div>
    </section>
  )
}
