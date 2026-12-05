import { useEffect, useState, type FormEvent, type ReactNode } from 'react'
import { site } from '../content/site'
import { captureSource, submitLead } from '../lib/api'
import { Icon } from './Icon'

type Props = {
  idPrefix: string
  /** Dark variant for use inside dark cards. */
  dark?: boolean
  /** Compact single-row variant (name, phone, course) for the enquiry bar. */
  compact?: boolean
  selectedCourse: string
  onCourseChange: (id: string) => void
}

type Errors = Partial<Record<'name' | 'phone' | 'email' | 'course' | 'consent', string>>

const PHONE_RE = /^(\+?\d[\d\s-]{7,14}\d)$/
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function EnrollForm({ idPrefix, dark = false, compact = false, selectedCourse, onCourseChange }: Props) {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [city, setCity] = useState('')
  const [consent, setConsent] = useState(true)
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<'idle' | 'submitting' | 'done' | 'error'>('idle')
  const [serverMessage, setServerMessage] = useState('')

  // Clear the course error as soon as a course is chosen anywhere on the page.
  useEffect(() => setErrors((e) => ({ ...e, course: undefined })), [selectedCourse])

  const id = (f: string) => `${idPrefix}-${f}`
  const clear = (k: keyof Errors) => setErrors((er) => ({ ...er, [k]: undefined }))

  function validate(): Errors {
    const e: Errors = {}
    if (name.trim().length < 2) e.name = 'Please enter your name.'
    if (!PHONE_RE.test(phone.trim())) e.phone = 'Enter a valid phone number.'
    if (!compact && !EMAIL_RE.test(email.trim())) e.email = 'Enter a valid email address.'
    if (!selectedCourse) e.course = 'Choose a course, or "Not sure yet".'
    if (!compact && !consent) e.consent = 'We need your permission to contact you.'
    return e
  }

  async function onSubmit(ev: FormEvent) {
    ev.preventDefault()
    const e = validate()
    setErrors(e)
    if (Object.keys(e).length) return

    setStatus('submitting')
    const result = await submitLead({
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim(),
      course: selectedCourse,
      city: city.trim(),
      consent,
      source: captureSource(),
    })
    if (result.ok) {
      setStatus('done')
    } else {
      setStatus('error')
      setServerMessage(result.message)
    }
  }

  const courseSelect = (
    <select id={id('course')} name="course" value={selectedCourse} onChange={(e) => onCourseChange(e.target.value)}>
      <option value="">Select a course</option>
      {site.courses.map((c) => (
        <option key={c.id} value={c.id}>
          {c.name}
        </option>
      ))}
      <option value="not-sure">Not sure yet, help me choose</option>
    </select>
  )

  /* ---------- Compact variant ---------- */
  if (compact) {
    if (status === 'done') {
      return (
        <div className="form-success" role="status" style={{ padding: '8px 0 0' }}>
          <h3 style={{ fontSize: 20, marginBottom: 4 }}>{site.form.successTitle}</h3>
          <p>{site.form.successBody}</p>
        </div>
      )
    }
    return (
      <form className="quick__form" onSubmit={onSubmit} noValidate>
        <Field id={id('name')} label="Full name" error={errors.name}>
          <input
            id={id('name')}
            name="name"
            autoComplete="name"
            placeholder="Your name"
            value={name}
            onChange={(e) => {
              setName(e.target.value)
              clear('name')
            }}
          />
        </Field>
        <Field id={id('phone')} label="Phone / WhatsApp" error={errors.phone}>
          <input
            id={id('phone')}
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="+91 98765 43210"
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value)
              clear('phone')
            }}
          />
        </Field>
        <Field id={id('course')} label="Course of interest" error={errors.course}>
          {courseSelect}
        </Field>
        <button className="btn btn--primary btn--lg" type="submit" disabled={status === 'submitting'} style={{ marginTop: 22 }}>
          {status === 'submitting' ? 'Sending…' : site.quick.submit}
          <Icon name="arrow" />
        </button>
        {status === 'error' && (
          <div className="form-alert" role="alert" style={{ gridColumn: '1 / -1' }}>
            {serverMessage}
          </div>
        )}
      </form>
    )
  }

  /* ---------- Full variant ---------- */
  const cardClass = `form-card${dark ? ' form-card--dark' : ''}`

  if (status === 'done') {
    return (
      <div className={cardClass} role="status">
        <div className="form-success">
          <div className="form-success__mark" aria-hidden="true">
            <Icon name="check" />
          </div>
          <h3>{site.form.successTitle}</h3>
          <p>{site.form.successBody}</p>
        </div>
      </div>
    )
  }

  return (
    <form className={cardClass} onSubmit={onSubmit} noValidate>
      <h3 className="form-card__title">{site.form.title}</h3>
      <p className="form-card__sub">{site.form.subtitle}</p>

      <div className="form-grid">
        <Field id={id('name')} label="Full name" error={errors.name}>
          <input
            id={id('name')}
            name="name"
            autoComplete="name"
            placeholder="Your name"
            value={name}
            onChange={(e) => {
              setName(e.target.value)
              clear('name')
            }}
          />
        </Field>

        <div className="form-grid form-grid--2">
          <Field id={id('phone')} label="Phone / WhatsApp" error={errors.phone}>
            <input
              id={id('phone')}
              name="phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              placeholder="+91 98765 43210"
              value={phone}
              onChange={(e) => {
                setPhone(e.target.value)
                clear('phone')
              }}
            />
          </Field>
          <Field id={id('city')} label="City">
            <input
              id={id('city')}
              name="city"
              autoComplete="address-level2"
              placeholder="Jaipur"
              value={city}
              onChange={(e) => setCity(e.target.value)}
            />
          </Field>
        </div>

        <Field id={id('email')} label="Email" error={errors.email}>
          <input
            id={id('email')}
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value)
              clear('email')
            }}
          />
        </Field>

        <Field id={id('course')} label="Course of interest" error={errors.course}>
          {courseSelect}
        </Field>

        <label className="consent" htmlFor={id('consent')}>
          <input
            id={id('consent')}
            type="checkbox"
            checked={consent}
            onChange={(e) => {
              setConsent(e.target.checked)
              clear('consent')
            }}
          />
          <span>{site.form.note}</span>
        </label>
        {errors.consent && <div className="field__error">{errors.consent}</div>}

        {status === 'error' && (
          <div className="form-alert" role="alert">
            {serverMessage}
          </div>
        )}

        <button className="btn btn--primary btn--block btn--lg" type="submit" disabled={status === 'submitting'}>
          {status === 'submitting' ? 'Sending…' : site.form.submit}
          <Icon name="arrow" />
        </button>
      </div>
      <p className="form-note">Free. No obligation. Usually a 15-minute call.</p>
    </form>
  )
}

function Field({ id, label, error, children }: { id: string; label: string; error?: string; children: ReactNode }) {
  return (
    <div className={`field${error ? ' field--error' : ''}`}>
      <label htmlFor={id}>{label}</label>
      {children}
      {error && (
        <div className="field__error" id={`${id}-error`}>
          {error}
        </div>
      )}
    </div>
  )
}
