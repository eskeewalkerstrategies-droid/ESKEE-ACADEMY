import { site } from '../content/site'
import { Icon } from './Icon'

export function Audience() {
  return (
    <section className="section on-paper" id="who">
      <div className="container">
        <div className="section-head section-head--center">
          <span className="eyebrow">Who it is for</span>
          <h2 className="h2">
            Built for people who want <span className="accent">results,</span> not certificates.
          </h2>
        </div>
        <div className="audience">
          {site.audience.map((a) => (
            <div className="audience__card" key={a.title}>
              <div className="audience__icon">
                <Icon name={a.icon} />
              </div>
              <h3 className="h3">{a.title}</h3>
              <p>{a.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
