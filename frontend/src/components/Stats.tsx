import { site } from '../content/site'

export function Stats() {
  return (
    <section className="section--tight" aria-label="Academy at a glance">
      <div className="container">
        <div className="stats">
          {site.stats.map((s) => (
            <div className="stat" key={s.label}>
              <div className="stat__value">{s.value}</div>
              <div className="stat__label">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
