import { site } from '../content/site'
import { Icon } from './Icon'

export function LearnByDoing() {
  const { learn } = site
  return (
    <section className="section on-paper" id="why">
      <div className="container">
        <div className="split">
          <div className="split__img">
            <img src={learn.image} alt={learn.imageAlt} loading="lazy" />
            <div className="float">
              <div className="float__icon">
                <Icon name={learn.float.icon} />
              </div>
              <div>
                <strong>{learn.float.strong}</strong>
                {learn.float.text}
              </div>
            </div>
          </div>
          <div>
            <span className="eyebrow">Why Eskee Walker Academy</span>
            <h2 className="h2" style={{ marginBottom: 16 }}>
              Built by a working studio, <span className="accent">not a coaching centre.</span>
            </h2>
            <p className="lead" style={{ marginBottom: 32 }}>
              The academy grew out of EskeeWalker Strategies, a brand and marketing studio. These are the courses we wished existed when we were hiring.
            </p>
            <ul className="checklist">
              {learn.points.map((p) => (
                <li key={p.title}>
                  <span className="checklist__icon">
                    <Icon name="check" />
                  </span>
                  <div>
                    <strong>{p.title}</strong>
                    <p>{p.body}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
