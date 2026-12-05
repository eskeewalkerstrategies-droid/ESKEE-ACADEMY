import { site } from '../content/site'
import { Icon } from './Icon'

type Props = { onChoose: (id: string) => void }

/** Drawn lime network graphic for the AI course card (no stock image needed). */
function NetworkArt() {
  const nodes = [
    [12, 30], [30, 18], [48, 34], [66, 16], [84, 28], [22, 62], [44, 74], [62, 58], [80, 72], [94, 50],
  ]
  const links = [[0, 1], [1, 2], [2, 3], [3, 4], [0, 5], [5, 6], [6, 7], [7, 8], [2, 7], [4, 9], [8, 9], [1, 5], [3, 7]]
  return (
    <svg viewBox="0 0 100 56" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="100" height="56" fill="#1a1a16" />
      <defs>
        <radialGradient id="g" cx="70%" cy="30%" r="60%">
          <stop offset="0" stopColor="#a9c63f" stopOpacity="0.35" />
          <stop offset="1" stopColor="#a9c63f" stopOpacity="0" />
        </radialGradient>
        <pattern id="dots" width="4" height="4" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r="0.25" fill="#ffffff" opacity="0.12" />
        </pattern>
      </defs>
      <rect width="100" height="56" fill="url(#dots)" />
      <rect width="100" height="56" fill="url(#g)" />
      {links.map(([a, b]) => (
        <line key={`${a}-${b}`} x1={nodes[a][0]} y1={nodes[a][1] * 0.7} x2={nodes[b][0]} y2={nodes[b][1] * 0.7} stroke="#a9c63f" strokeWidth="0.35" opacity="0.7" />
      ))}
      {nodes.map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y * 0.7} r={i % 3 === 0 ? 2.6 : 1.7} fill={i % 3 === 0 ? '#a9c63f' : '#c4d863'} />
          <circle cx={x} cy={y * 0.7} r={i % 3 === 0 ? 4.4 : 3} fill="#a9c63f" opacity="0.15" />
        </g>
      ))}
    </svg>
  )
}

export function Courses({ onChoose }: Props) {
  return (
    <section className="section on-paper" id="courses">
      <div className="container">
        <div className="section-head section-head--row">
          <div>
            <span className="eyebrow">Courses</span>
            <h2 className="h2">
              Pick the skill you want to be <span className="accent">paid for.</span>
            </h2>
            <p className="lead">Every course is project-based and taught live. Not sure which one? Book a call and we will help you choose.</p>
          </div>
          <a className="btn btn--ghost-paper" href="#enroll">
            Help me choose
            <Icon name="arrow" />
          </a>
        </div>
        <div className="courses__grid">
          {site.courses.map((c) => (
            <article className="course" key={c.id}>
              <div className="course__media">
                {c.image ? <img src={c.image} alt={c.imageAlt} loading="lazy" /> : <NetworkArt />}
                <span className={`tag ${c.tag === 'Flagship' ? 'tag--lime' : 'tag--white'}`}>{c.tag}</span>
              </div>
              <div className="course__body">
                <h3 className="h3">{c.name}</h3>
                <div className="course__meta">
                  <span className="chip">
                    <Icon name="clock" />
                    {c.duration}
                  </span>
                  <span className="chip">
                    <Icon name="pin" />
                    {c.mode}
                  </span>
                  <span className="chip">
                    <Icon name="calendar" />
                    {c.schedule}
                  </span>
                </div>
                <p className="course__desc">{c.description}</p>
                <ul className="course__outcomes">
                  {c.outcomes.map((o) => (
                    <li key={o}>
                      <Icon name="check" />
                      {o}
                    </li>
                  ))}
                </ul>
                <div className="course__foot">
                  <div className="course__price">
                    {c.price}
                    <small>{c.priceNote}</small>
                  </div>
                  <button className="btn btn--dark" type="button" onClick={() => onChoose(c.id)}>
                    Enquire
                    <Icon name="arrow" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
