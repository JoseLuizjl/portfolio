import englishResume from '../assets/File/Resume.pdf'
import portugueseResume from '../assets/File/Curriculo.pdf'
import { contacts } from '../data/portfolio'

const socialContacts = ['GitHub', 'LinkedIn'].map((label) => contacts.find((contact) => contact.label === label))

export default function ProfileLinks({ t, language, includeEmail = false }) {
  const resume = language === 'pt' ? portugueseResume : englishResume
  return (
    <div className="profile-links">
      {socialContacts.map(({ label, href }) => (
        <a key={label} href={href} target="_blank" rel="noreferrer">{label} <span aria-hidden="true">↗</span></a>
      ))}
      <a href={resume} download={language === 'pt' ? 'Jose-Luiz-Arana-Curriculo.pdf' : 'Jose-Luiz-Arana-Resume.pdf'}>{t.common.resume} <span aria-hidden="true">↗</span></a>
      {includeEmail && <a href={contacts[0].href}>{t.common.email} <span aria-hidden="true">↗</span></a>}
    </div>
  )
}
