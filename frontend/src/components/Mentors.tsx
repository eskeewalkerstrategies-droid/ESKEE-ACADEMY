import { site } from '../content/site'

function initials(name: string) {
  return name
    .split(' ')
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? '')
    .join('')
}

export function Mentors() {
  return (
    <section className="section on-paper" id="mentors">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Mentors</span>
          <h2 className="h2">
            Learn from people who <span className="accent">do this for a living.</span>
          </h2>
          <p className="lead">Every mentor runs campaigns, edits content or builds strategy for real clients every week.</p>
        </div>
        <div className="people">
          {site.mentors.map((m, i) => (
            <div className="person" key={`${m.name}-${i}`}>
              <div className="person__photo">
                {m.photo ? <img src={m.photo} alt={m.name} loading="lazy" /> : <span className="person__initials">{initials(m.name)}</span>}
                <span className="tag tag--lime">{m.years}</span>
              </div>
              <div className="person__body">
                <h3 className="person__name">{m.name}</h3>
                <div className="person__role">{m.role}</div>
                <p className="person__bio">{m.bio}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
