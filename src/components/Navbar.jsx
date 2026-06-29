import { useEffect, useState } from 'react'
import { profile, navLinks } from '../data'
import Magnetic from './Magnetic'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40)
      const h = document.documentElement
      const max = h.scrollHeight - h.clientHeight
      setProgress(max > 0 ? (h.scrollTop || window.scrollY) / max : 0)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
  }, [open])

  return (
    <>
      <div className="scroll-progress">
        <span style={{ transform: `scaleX(${progress})` }} />
      </div>

      <header className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
        <a href="#hero" className="nav__brand" aria-label={`${profile.shortName} — Home`}>
          <span className="nav__mark">{profile.mark}</span>
          <span className="nav__divider" aria-hidden="true" />
          <span className="nav__brand-text">
            <span className="nav__name">{profile.shortName}</span>
            <span className="nav__role">{profile.brandRole}</span>
          </span>
        </a>

        <nav className="nav__links" aria-label="Primary">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
        </nav>

        <Magnetic className="nav__cta-wrap" strength={0.4}>
          <a href="#contact" className="btn btn--ghost nav__cta">
            Let's talk
          </a>
        </Magnetic>

        <button
          className={`nav__burger ${open ? 'is-open' : ''}`}
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          <span />
          <span />
        </button>
      </header>

      <div className={`mobile-menu ${open ? 'is-open' : ''}`}>
        {navLinks.map((l, i) => (
          <a
            key={l.href}
            href={l.href}
            onClick={() => setOpen(false)}
            style={{ transitionDelay: `${0.08 + i * 0.05}s` }}
          >
            <span className="mobile-menu__no">0{i + 1}</span>
            {l.label}
          </a>
        ))}
      </div>
    </>
  )
}
