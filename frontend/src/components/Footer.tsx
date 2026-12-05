import { site } from '../content/site'
import { Brand } from './Brand'

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <Brand />
        <p>{site.footer.legal}</p>
        <nav className="footer__links" aria-label="Legal">
          {site.footer.links.map((l) => (
            <a key={l.label} href={l.href}>
              {l.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  )
}
