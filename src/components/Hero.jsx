import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowDown, ArrowRight, BadgeCheck, CheckCircle2, Download, GraduationCap, MapPin } from 'lucide-react'
import { profile, socials } from '../data/profile.js'
import { GithubIcon, LeetcodeIcon, LinkedinIcon } from './icons.jsx'

const ease = [0.22, 1, 0.36, 1]

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
}

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease } },
}

function RoleRotator() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % profile.roles.length), 2600)
    return () => clearInterval(id)
  }, [])

  return (
    <span className="relative inline-flex h-[1.3em] overflow-hidden align-bottom">
      <AnimatePresence mode="wait">
        <motion.span
          key={profile.roles[index]}
          initial={{ y: '100%', opacity: 0 }}
          animate={{ y: '0%', opacity: 1 }}
          exit={{ y: '-100%', opacity: 0 }}
          transition={{ duration: 0.45, ease }}
          className="gradient-text whitespace-nowrap font-semibold"
        >
          {profile.roles[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}

const pipelineSteps = [
  { stage: 'extract', detail: 'raw CSV → staging' },
  { stage: 'transform', detail: 'clean, cast, dedupe' },
  { stage: 'validate', detail: 'SQL quality gates' },
  { stage: 'load', detail: 'staging → curated' },
]

const checks = [
  'missing values',
  'duplicates',
  'invalid dates',
  'data types',
  'referential integrity',
  'row reconciliation',
]

// Decorative card that mirrors the stages of the featured pipeline project.
function PipelineCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40, rotateX: 8 }}
      animate={{ opacity: 1, y: 0, rotateX: 0 }}
      transition={{ duration: 1, ease, delay: 0.35 }}
      className="relative mx-auto w-full max-w-md [perspective:1200px] lg:max-w-none"
      aria-hidden="true"
    >
      <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-indigo-500/30 via-violet-500/20 to-cyan-400/30 blur-2xl" />
      <div className="relative overflow-hidden rounded-2xl border border-zinc-200 bg-white/90 shadow-2xl shadow-indigo-500/10 backdrop-blur-xl dark:border-white/10 dark:bg-ink-900/90">
        <div className="flex items-center gap-2 border-b border-zinc-200 px-4 py-3 dark:border-white/10">
          <span className="h-3 w-3 rounded-full bg-rose-400" />
          <span className="h-3 w-3 rounded-full bg-amber-400" />
          <span className="h-3 w-3 rounded-full bg-emerald-400" />
          <span className="ml-3 font-mono text-xs text-zinc-500">pipeline_run.log</span>
        </div>

        <div className="space-y-5 p-5 font-mono text-[12.5px] leading-relaxed sm:p-6">
          <div className="space-y-2.5">
            {pipelineSteps.map((step, i) => (
              <motion.div
                key={step.stage}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.8 + i * 0.25, duration: 0.5, ease }}
                className="flex items-center gap-3"
              >
                <span className="text-indigo-500 dark:text-indigo-400">▸</span>
                <span className="w-20 font-medium text-zinc-900 dark:text-white">{step.stage}</span>
                <span className="flex-1 truncate text-zinc-500 dark:text-zinc-400">{step.detail}</span>
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 1 + i * 0.25, type: 'spring', stiffness: 400, damping: 18 }}
                  className="rounded bg-emerald-500/10 px-1.5 py-0.5 text-[11px] font-medium text-emerald-600 dark:text-emerald-400"
                >
                  OK
                </motion.span>
              </motion.div>
            ))}
          </div>

          <div className="rounded-xl border border-zinc-200 bg-zinc-50 p-4 dark:border-white/10 dark:bg-white/[0.03]">
            <p className="mb-3 text-[11px] uppercase tracking-widest text-zinc-500">data quality checks</p>
            <div className="grid grid-cols-2 gap-x-3 gap-y-2">
              {checks.map((check, i) => (
                <motion.div
                  key={check}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.9 + i * 0.12 }}
                  className="flex items-center gap-1.5 text-zinc-700 dark:text-zinc-300"
                >
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-500" />
                  <span className="truncate">{check}</span>
                </motion.div>
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.8 }}
            className="flex items-center gap-2 text-zinc-500 dark:text-zinc-400"
          >
            <span className="text-amber-500">⚠</span>
            schema drift detected → resilient parsing →{' '}
            <span className="text-emerald-600 dark:text-emerald-400">resolved</span>
            <span className="ml-0.5 inline-block h-4 w-2 animate-pulse bg-indigo-500" />
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2, duration: 0.6, ease }}
        className="absolute -left-3 -top-5 hidden items-center gap-2 rounded-2xl border border-zinc-200 bg-white px-3.5 py-2.5 shadow-xl dark:border-white/10 dark:bg-ink-800 sm:flex"
      >
        <BadgeCheck className="h-5 w-5 text-sky-500" />
        <div className="leading-tight">
          <p className="text-[11px] text-zinc-500">Microsoft Certified</p>
          <p className="text-sm font-semibold text-zinc-900 dark:text-white">DP-600</p>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.4, duration: 0.6, ease }}
        className="absolute -bottom-5 -right-3 hidden items-center gap-2 rounded-2xl border border-zinc-200 bg-white px-3.5 py-2.5 shadow-xl dark:border-white/10 dark:bg-ink-800 sm:flex"
      >
        <GraduationCap className="h-5 w-5 text-violet-500" />
        <div className="leading-tight">
          <p className="text-[11px] text-zinc-500">B.E. Computer Engg.</p>
          <p className="text-sm font-semibold text-zinc-900 dark:text-white">9.10 CGPA</p>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pb-16 pt-28 sm:pt-36 lg:pb-24">
      {/* Background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="bg-grid mask-radial absolute inset-0" />
        <div className="absolute -top-32 left-1/2 h-[28rem] w-[28rem] -translate-x-1/2 animate-blob rounded-full bg-indigo-500/20 blur-3xl dark:bg-indigo-500/25 sm:left-1/4" />
        <div className="absolute right-0 top-24 h-80 w-80 animate-blob rounded-full bg-cyan-400/20 blur-3xl [animation-delay:-6s] dark:bg-cyan-400/15" />
        <div className="absolute bottom-0 left-10 h-72 w-72 animate-blob rounded-full bg-violet-500/15 blur-3xl [animation-delay:-12s]" />
      </div>

      <div className="container-x grid items-center gap-16 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.div variants={item}>
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-medium text-emerald-700 dark:text-emerald-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              Available for full-time roles · Open to relocation
            </span>
          </motion.div>

          <motion.h1
            variants={item}
            className="mt-6 text-4xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl"
          >
            Hi, I&apos;m <span className="gradient-text">Rugved</span>.
            <br />
            <span className="text-zinc-400 dark:text-zinc-500">I make data</span> trustworthy.
          </motion.h1>

          <motion.p variants={item} className="mt-6 text-lg text-zinc-700 dark:text-zinc-300 sm:text-xl">
            Data Engineer building <RoleRotator />
          </motion.p>

          <motion.p
            variants={item}
            className="mt-5 max-w-xl text-base leading-relaxed text-zinc-600 dark:text-zinc-400"
          >
            Computer Engineering graduate and Microsoft Certified Fabric Analytics Engineer. I work across Python,
            SQL, Power BI and the cloud, from raw files to clean, validated, curated tables.
          </motion.p>

          <motion.div variants={item} className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#projects" className="btn-primary group">
              View my work
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a href={profile.resumeUrl} download className="btn-ghost">
              <Download className="h-4 w-4" />
              Download resume
            </a>
          </motion.div>

          <motion.div variants={item} className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
            <div className="flex items-center gap-2">
              <a href={socials.linkedin} target="_blank" rel="noreferrer" className="icon-btn" aria-label="LinkedIn profile">
                <LinkedinIcon className="h-[18px] w-[18px]" />
              </a>
              <a href={socials.github} target="_blank" rel="noreferrer" className="icon-btn" aria-label="GitHub profile">
                <GithubIcon className="h-[18px] w-[18px]" />
              </a>
              <a href={socials.leetcode} target="_blank" rel="noreferrer" className="icon-btn" aria-label="LeetCode profile">
                <LeetcodeIcon className="h-[18px] w-[18px]" />
              </a>
            </div>
            <span className="flex items-center gap-1.5 text-sm text-zinc-500 dark:text-zinc-400">
              <MapPin className="h-4 w-4" />
              {profile.location}
            </span>
          </motion.div>
        </motion.div>

        <PipelineCard />
      </div>

      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-xs text-zinc-400 lg:flex"
        aria-label="Scroll to About"
      >
        <span className="font-mono uppercase tracking-widest">scroll</span>
        <ArrowDown className="h-4 w-4 animate-bounce" />
      </motion.a>
    </section>
  )
}
