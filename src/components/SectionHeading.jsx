import Reveal from './Reveal.jsx'

export default function SectionHeading({ index, eyebrow, title, subtitle, align = 'left' }) {
  const centered = align === 'center'
  return (
    <Reveal className={`mb-12 sm:mb-16 ${centered ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}`}>
      <p className="eyebrow">
        <span className="text-zinc-400 dark:text-zinc-500">{index} /</span> {eyebrow}
      </p>
      <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">{title}</h2>
      {subtitle && (
        <p className="mt-4 text-base leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-lg">{subtitle}</p>
      )}
    </Reveal>
  )
}
