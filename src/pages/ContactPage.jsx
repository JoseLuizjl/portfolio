import SectionIntro from '../components/SectionIntro'
import { contacts } from '../data/portfolio'
import { buildContactUrl } from '../utils/contact'

export default function ContactPage({ t }) {
  const { contact } = t
  const handleSubmit = (event) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const values = { fullName: String(data.get('fullName') ?? ''), email: String(data.get('email') ?? ''), message: String(data.get('message') ?? '') }
    if (Object.values(values).some((value) => !value.trim())) return
    window.open(buildContactUrl(values, contact), '_blank', 'noopener,noreferrer')
  }

  return (
    <>
      <SectionIntro title={t.nav.contact}>{contact.intro}</SectionIntro>
      <div className="contact-layout">
        <section className="direct-contact">
          <h2>{contact.direct}</h2>
          <div className="contact-list">
            {contacts.map(({ label, value, href }) => (
              <div className="contact-item" key={label}>
                <p>{label === 'Email' ? t.common.email : label}</p>
                <a className={label === 'Email' ? 'contact-email' : 'accent-link'} href={href} target={label === 'Email' ? undefined : '_blank'} rel={label === 'Email' ? undefined : 'noreferrer'}>
                  {value}{label !== 'Email' && <span aria-hidden="true"> ↗</span>}
                </a>
              </div>
            ))}
          </div>
        </section>
        <section className="message-panel">
          <h2>{contact.form}</h2>
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="identity-fields">
              <label>{contact.fullName}<input name="fullName" autoComplete="name" placeholder={contact.namePlaceholder} required /></label>
              <label>{contact.email}<input name="email" type="email" autoComplete="email" placeholder={contact.emailPlaceholder} required /></label>
            </div>
            <label>{contact.message}<textarea name="message" rows="5" placeholder={contact.messagePlaceholder} required /></label>
            <button type="submit" className="button button-primary">{contact.submit} <span aria-hidden="true">→</span></button>
          </form>
        </section>
      </div>
    </>
  )
}
