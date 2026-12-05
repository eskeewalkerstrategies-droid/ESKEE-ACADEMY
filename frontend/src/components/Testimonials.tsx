import { site } from '../content/site'
import { Icon } from './Icon'

const Stars = () => (
  <span className="stars" aria-label="5 out of 5 stars">
    {[0, 1, 2, 3, 4].map((i) => (
      <Icon key={i} name="star" />
    ))}
  </span>
)

export function Testimonials() {
  return (
    <div className="stories-wrap" id="stories">
      <section className="dark-card stories on-dark">
        <div className="container">
          <div className="section-head section-head--center">
            <span className="eyebrow">Student stories</span>
            <h2 className="h2">
              What students say after <span className="accent">the first batch.</span>
            </h2>
          </div>
          <figure className="pull">
            <div className="pull__mark" aria-hidden="true">
              “
            </div>
            <blockquote className="pull__text">{site.pullQuote.quote}</blockquote>
            <figcaption className="pull__who">
              <strong>{site.pullQuote.name}</strong> · {site.pullQuote.meta}
            </figcaption>
          </figure>
          <div className="quotes">
            {site.testimonials.map((t, i) => (
              <figure className="quote" key={i}>
                <Stars />
                <blockquote className="quote__text">“{t.quote}”</blockquote>
                <figcaption className="quote__who">
                  <div className="quote__avatar" aria-hidden="true">
                    {t.name
                      .split(' ')
                      .slice(0, 2)
                      .map((w) => w[0])
                      .join('')}
                  </div>
                  <div>
                    <div className="quote__name">{t.name}</div>
                    <div className="quote__meta">{t.meta}</div>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
