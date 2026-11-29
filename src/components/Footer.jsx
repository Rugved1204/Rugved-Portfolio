import { navLinks, profile, socials } from '../data/profile.js'
import { GithubIcon, LeetcodeIcon, LinkedinIcon } from './icons.jsx'

export default function Footer() {
  return (
    <footer className="border-t border-zinc-200 py-10 dark:border-white/[0.06]">
      <div className="container-x flex flex-col items-center justify-between gap-6 text-sm md:flex-row">
        <div className="flex items-center gap-3">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-indigo-500 to-cyan-400 font-display text-xs font-bold text-white">
            RG
          </span>
          <p className="text-zinc-500">
            © {new Date().getFullYear()} {profile.name}. Built with React &amp; Tailwind CSS.
          </p>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap justify-center gap-x-5 gap-y-2">
          {navLinks.map((link) => (
            <a key={link.id} href={`#${link.id}`} className="text-zinc-500 transition-colors hover:text-zinc-900 dark:hover:text-white">
              {link.label}
            </a>
          ))}
        </nav>
        <div className="flex gap-2">
          <a href={socials.linkedin} target="_blank" rel="noreferrer" className="icon-btn !h-9 !w-9" aria-label="LinkedIn">
            <LinkedinIcon className="h-4 w-4" />
          </a>
          <a href={socials.github} target="_blank" rel="noreferrer" className="icon-btn !h-9 !w-9" aria-label="GitHub">
            <GithubIcon className="h-4 w-4" />
          </a>
          <a href={socials.leetcode} target="_blank" rel="noreferrer" className="icon-btn !h-9 !w-9" aria-label="LeetCode">
            <LeetcodeIcon className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  )
}
