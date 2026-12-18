import ProfileLinks from './ProfileLinks'
import { profileName } from '../data/portfolio'

export default function SiteFooter({ t, language }) {
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <p>© {new Date().getFullYear()} {profileName}</p>
        <nav aria-label={language === 'pt' ? 'Links do rodapé' : 'Footer navigation'}>
          {['about', 'projects', 'contact'].map((id) => <a key={id} href={`#${id}`}>{t.nav[id]}</a>)}
        </nav>
      </div>
      <ProfileLinks t={t} language={language} includeEmail />
    </footer>
  )
}
