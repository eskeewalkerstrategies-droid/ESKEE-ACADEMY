import { site } from '../content/site'

export function Tools() {
  const items = [...site.tools, ...site.tools]
  return (
    <section className="section--tight" aria-label="Tools you will learn">
      <div className="container">
        <p className="marquee__label">Tools and skills you will actually use at work</p>
      </div>
      <div className="marquee">
        <div className="marquee__track">
          {items.map((t, i) => (
            <span className="chip chip--paper" key={`${t}-${i}`}>
              {t}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
