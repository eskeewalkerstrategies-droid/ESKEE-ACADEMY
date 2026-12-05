import { site } from '../content/site'
import { EnrollForm } from './EnrollForm'
import { Icon } from './Icon'

type Props = {
  selectedCourse: string
  onCourseChange: (id: string) => void
}

export function FinalCta({ selectedCourse, onCourseChange }: Props) {
  return (
    <div className="cta-wrap" id="enroll">
      <section className="dark-card cta on-dark">
        <div className="container">
          <div className="cta__grid">
            <div className="cta__copy">
              <span className="eyebrow">Enroll</span>
              <h2 className="display">
                {site.cta.headline}
                <span className="accent">{site.cta.headlineAccent}</span>
              </h2>
              <p className="lead">{site.cta.lead}</p>
              <ul className="contact-list">
                <li>
                  <span className="contact-list__icon">
                    <Icon name="phone" />
                  </span>
                  <div>
                    <span>Phone</span>
                    <a href={site.phoneHref}>{site.phone}</a>
                  </div>
                </li>
                <li>
                  <span className="contact-list__icon">
                    <Icon name="mail" />
                  </span>
                  <div>
                    <span>Email</span>
                    <a href={`mailto:${site.email}`}>{site.email}</a>
                  </div>
                </li>
                <li>
                  <span className="contact-list__icon">
                    <Icon name="pin" />
                  </span>
                  <div>
                    <span>Where</span>
                    <a href="#top">{site.address}</a>
                  </div>
                </li>
                <li>
                  <span className="contact-list__icon">
                    <Icon name="clock" />
                  </span>
                  <div>
                    <span>Hours</span>
                    <a href={site.phoneHref}>{site.hours}</a>
                  </div>
                </li>
              </ul>
            </div>
            <EnrollForm idPrefix="cta" dark selectedCourse={selectedCourse} onCourseChange={onCourseChange} />
          </div>
        </div>
      </section>
    </div>
  )
}
