import { site } from '../content/site'
import { Icon } from './Icon'

export function Hero() {
  const { hero } = site
  return (
    <div className="hero-wrap">
      <section className="dark-card hero on-dark">
        <div className="container">
          <div className="hero__grid">
            <div className="hero__copy">
              <div className="hero__chips rise">
                {hero.chips.map((c) => (
                  <span className="chip chip--dark" key={c.text}>
                    <Icon name={c.icon} />
                    {c.text}
                  </span>
                ))}
              </div>
              <h1 className="display rise rise--2">
                {hero.headline}
                <span className="accent">{hero.headlineAccent}</span>
              </h1>
              <p className="lead rise rise--3">{hero.lead}</p>
              <div className="hero__actions rise rise--3">
                <a className="btn btn--primary btn--lg" href="#enroll">
                  Book a free counselling call
                  <Icon name="arrow" />
                </a>
                <a className="btn btn--ghost-dark btn--lg" href="#courses">
                  Explore courses
                </a>
              </div>
              <div className="proof rise rise--4">
                <div className="proof__avatars" aria-hidden="true">
                  <span>AR</span>
                  <span>PK</span>
                  <span>SM</span>
                  <span>+</span>
                </div>
                <p className="proof__text">
                  <strong>
                    {hero.proof.strong}{' '}
                    <span className="stars" aria-label="Rated 5 stars">
                      {[0, 1, 2, 3, 4].map((i) => (
                        <Icon key={i} name="star" />
                      ))}
                    </span>
                  </strong>
                  {hero.proof.text}
                </p>
              </div>
            </div>

            <div className="hero__visual rise rise--3">
              <div className="hero__img">
                <img src={hero.image} alt={hero.imageAlt} />
              </div>
              {hero.floats.map((f, i) => (
                <div className={`float float--${['a', 'b', 'c'][i]}`} key={f.strong}>
                  <div className="float__icon">
                    <Icon name={f.icon} />
                  </div>
                  <div>
                    <strong>{f.strong}</strong>
                    {f.text}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
