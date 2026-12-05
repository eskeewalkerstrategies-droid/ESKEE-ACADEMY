import { useEffect, useState } from 'react'
import { site } from '../content/site'
import { Icon } from './Icon'

/** Bottom bar that appears once the visitor scrolls past the hero. */
export function StickyBar() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      const enroll = document.getElementById('enroll')
      const pastHero = window.scrollY > window.innerHeight * 0.8
      const atEnroll = enroll ? enroll.getBoundingClientRect().top < window.innerHeight * 0.6 : false
      setShow(pastHero && !atEnroll)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const number = (import.meta.env.VITE_WHATSAPP_NUMBER as string | undefined) || site.phone.replace(/\D/g, '')
  const waHref = `https://wa.me/${number}?text=${encodeURIComponent('Hi, I want to know more about Eskee Walker Academy courses.')}`

  return (
    <div className={`sticky-bar${show ? ' sticky-bar--show' : ''}`} aria-hidden={!show}>
      <div className="sticky-bar__inner">
        <div className="sticky-bar__text">
          <strong>{site.cta.stickyStrong}</strong>
          <span>{site.cta.stickyText}</span>
        </div>
        <div className="sticky-bar__actions">
          <a className="btn btn--ghost-dark" href={waHref} target="_blank" rel="noreferrer" tabIndex={show ? 0 : -1}>
            <Icon name="whatsapp" />
            WhatsApp
          </a>
          <a className="btn btn--primary" href="#enroll" tabIndex={show ? 0 : -1}>
            Book free call
          </a>
        </div>
      </div>
    </div>
  )
}
