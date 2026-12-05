import { site } from '../content/site'

export function Faq() {
  return (
    <section className="section on-paper" id="faq">
      <div className="container">
        <div className="section-head section-head--center">
          <span className="eyebrow">Questions</span>
          <h2 className="h2">
            Things people ask <span className="accent">before they enroll.</span>
          </h2>
        </div>
        <div className="faq">
          {site.faq.map((f, i) => (
            <details key={f.q} open={i === 0}>
              <summary>{f.q}</summary>
              <div className="faq__body">{f.a}</div>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
