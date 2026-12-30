import { profile } from '../data/profile.js'

export default function Footer() {
  return (
    <footer className="border-t border-line py-8 text-sm text-muted">
      <div className="container-x flex flex-wrap justify-between gap-3">
        <p>© {new Date().getFullYear()} {profile.name}, {profile.location}</p>
        <a href="#top" className="hover:text-ink">Back to top</a>
      </div>
    </footer>
  )
}
