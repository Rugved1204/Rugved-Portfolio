import { useEffect, useRef, useState } from 'react'
import { rounds } from '../data/challenge.js'
import { lenses } from '../data/profile.js'

const band = { software: 'bg-software text-surface', data: 'bg-data text-surface', marketing: 'bg-marketing text-surface' }
const shuffle = (list) =>
  list
    .map((v) => [Math.random(), v])
    .sort((a, b) => a[0] - b[0])
    .map(([, v]) => v)

const deal = () => {
  const picks = Object.keys(lenses).map((key) => shuffle(rounds.filter((r) => r.lens === key)).slice(0, 2))
  return [0, 1]
    .flatMap((i) => picks.map((p) => p[i]))
    .map((r) => {
      const right = r.options[r.answer]
      const options = r.code ? r.options : shuffle(r.options)
      return { ...r, options, answer: options.indexOf(right) }
    })
}

const readBest = () => {
  try {
    return JSON.parse(localStorage.getItem('challenge-best'))
  } catch {
    return null
  }
}

const verdict = (score) =>
  score === 6 ? 'You could do my job.' : score >= 4 ? 'You know your way around.' : 'Tricky, right? This is what I practise.'

export default function Challenge() {
  const [game, setGame] = useState(null)
  const [index, setIndex] = useState(0)
  const [picked, setPicked] = useState(null)
  const [score, setScore] = useState(0)
  const [ms, setMs] = useState(0)
  const [best, setBest] = useState(readBest)
  const nextRef = useRef(null)
  const promptRef = useRef(null)

  const round = game?.[index]
  const done = game && index === game.length
  const answered = picked !== null
  const seconds = Math.round(ms / 1000)

  useEffect(() => {
    if (!round || answered) return
    let last = performance.now()
    const id = setInterval(() => {
      const now = performance.now()
      setMs((m) => m + now - last)
      last = now
    }, 200)
    return () => clearInterval(id)
  }, [round, answered])

  useEffect(() => {
    if (answered) nextRef.current?.focus({ preventScroll: true })
    else if (game) promptRef.current?.focus({ preventScroll: true })
  }, [answered, index, game])

  const start = () => {
    setGame(deal())
    setIndex(0)
    setPicked(null)
    setScore(0)
    setMs(0)
  }

  const pick = (i) => {
    if (answered) return
    setPicked(i)
    if (i === round.answer) setScore(score + 1)
  }

  const next = () => {
    if (index + 1 === game.length && (!best || score > best.score || (score === best.score && seconds < best.seconds))) {
      const record = { score, seconds }
      setBest(record)
      try {
        localStorage.setItem('challenge-best', JSON.stringify(record))
      } catch {}
    }
    setPicked(null)
    setIndex(index + 1)
  }

  const optionStyle = (i) => {
    if (!answered) return 'bg-surface text-ink hover:translate-x-1.5'
    if (i === round.answer) return 'bg-surface text-ink font-semibold'
    return 'bg-surface/15'
  }

  return (
    <section id="challenge" className={`transition-colors duration-500 ${round ? band[round.lens] : 'bg-ink text-paper'}`}>
      <div className="container-x grid min-h-[36rem] content-center py-16 sm:py-20">
        {!game && (
          <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
            <div>
              <h2 className="text-4xl font-extrabold tracking-tight sm:text-6xl">Could you do my job?</h2>
              <p className="mt-5 text-lg leading-relaxed">Six quick questions, two from each side of my work. It takes about a minute.</p>
              <button type="button" onClick={start} className="btn mt-8 bg-paper text-ink hover:bg-paper/85">
                Start the challenge
              </button>
              {best && (
                <p className="mt-4 text-sm">
                  Your best: {best.score} of 6 in {best.seconds} seconds
                </p>
              )}
            </div>
            <ul className="space-y-2.5 font-display text-xl font-bold sm:text-2xl">
              <li className={`rounded-lg px-5 py-5 ${band.software}`}>Spot the bug</li>
              <li className={`rounded-lg px-5 py-5 ${band.data}`}>Catch the bad data</li>
              <li className={`rounded-lg px-5 py-5 ${band.marketing}`}>Pick the better page</li>
            </ul>
          </div>
        )}

        {round && (
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div>
              <p className="flex justify-between gap-4 font-medium tabular-nums">
                <span>
                  {lenses[round.lens].label}, {index + 1} of {game.length}
                </span>
                <span>{seconds}s</span>
              </p>
              <div className="mt-3 flex gap-1.5" aria-hidden="true">
                {game.map((r, i) => (
                  <span key={i} className={`h-1.5 flex-1 rounded-full bg-surface ${i < index + (answered ? 1 : 0) ? '' : 'opacity-30'}`} />
                ))}
              </div>
              <h2 ref={promptRef} tabIndex={-1} className="mt-7 text-2xl font-bold leading-snug outline-none sm:text-3xl">
                {round.prompt}
              </h2>
            </div>

            <div>
              <div className="space-y-2.5">
                {round.options.map((option, i) => (
                  <button
                    key={option}
                    type="button"
                    aria-disabled={answered}
                    onClick={() => pick(i)}
                    className={`flex min-h-14 w-full items-center justify-between gap-4 rounded-lg px-4 py-3 text-left transition focus-visible:outline-surface ${
                      round.code ? 'whitespace-pre-wrap break-words font-mono text-[13px] sm:text-[15px]' : 'text-base sm:text-lg'
                    } ${optionStyle(i)}`}
                  >
                    <span className="min-w-0">{option}</span>
                    {answered && i === round.answer && <span className="shrink-0 font-sans text-sm">Correct</span>}
                    {answered && i === picked && i !== round.answer && <span className="shrink-0 font-sans text-sm">Your pick</span>}
                  </button>
                ))}
              </div>
              <div className="mt-5 min-h-[7.5rem] sm:min-h-[5.5rem]" aria-live="polite">
                {answered && (
                  <div className="flex flex-col items-start justify-between gap-4 sm:flex-row">
                    <p className="leading-relaxed [font-variant-ligatures:none]">
                      <strong>{picked === round.answer ? 'Right.' : 'Not that one.'}</strong> {round.why}
                    </p>
                    <button
                      ref={nextRef}
                      type="button"
                      onClick={next}
                      className="btn shrink-0 bg-surface text-ink focus-visible:outline-surface"
                    >
                      {index + 1 === game.length ? 'See my score' : 'Next'}
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {done && (
          <div className="max-w-2xl">
            <h2 ref={promptRef} tabIndex={-1} className="text-4xl font-extrabold tracking-tight outline-none sm:text-6xl">
              {score} of {game.length} in {seconds} seconds
            </h2>
            <p className="mt-5 text-lg">
              {verdict(score)} {best && `Your best is ${best.score} of 6 in ${best.seconds} seconds.`}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#contact" className="btn bg-paper text-ink hover:bg-paper/85">
                Get in touch
              </a>
              <button type="button" onClick={start} className="btn border border-paper/40 hover:border-paper">
                Play again
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
