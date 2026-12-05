import { site } from '../content/site'

export function HowItWorks() {
  return (
    <section className="section on-paper" id="how">
      <div className="container">
        <div className="section-head section-head--center">
          <span className="eyebrow">How it works</span>
          <h2 className="h2">
            From this page to your first class in <span className="accent">four steps.</span>
          </h2>
        </div>
        <div className="steps">
          {site.steps.map((s, i) => (
            <div className="step" key={s.title}>
              <div className="step__num">0{i + 1}</div>
              <h3 className="h3">{s.title}</h3>
              <p>{s.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
