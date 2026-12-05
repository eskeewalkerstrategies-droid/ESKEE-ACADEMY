import { useEffect, useState } from 'react'
import { site } from '../content/site'
import { Brand } from './Brand'
import { Icon } from './Icon'

export function Nav() {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`nav${scrolled ? ' nav--scrolled' : ''}`} id="top">
      <div className="container nav__inner">
        <Brand />
        <nav className="nav__links" aria-label="Primary">
          {site.nav.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
        </nav>
        <div className="nav__cta">
          <a className="btn btn--ghost-paper btn--sm" href={site.phoneHref}>
            <Icon name="phone" />
            Call us
          </a>
          <a className="btn btn--dark btn--sm" href="#enroll">
            Book free call
          </a>
        </div>
      </div>
    </header>
  )
}
