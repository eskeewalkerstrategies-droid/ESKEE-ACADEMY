import { site } from '../content/site'

export function Brand() {
  return (
    <a className="brand" href="#top" aria-label={`${site.name} home`}>
      <img src="/logo.png" alt="" width={55} height={32} />
      <span className="brand__word">
        {site.name}
        <small>by EskeeWalker Strategies</small>
      </span>
    </a>
  )
}
