import LanguageMenu from './LanguageMenu'
import ThemeToggle from './ThemeToggle'
import { pages, profileName } from '../data/portfolio'

export default function SiteHeader({ activePage, isDarkTheme, onToggleTheme, language, onChangeLanguage, t }) {
  return (
    <header className="site-header">
      <a className="brand" href="#home" aria-label={t.nav.home}>
        <span className="brand-full">{profileName}</span>
        <span className="brand-short">José Luiz</span>
      </a>
      <nav className="main-nav" aria-label={language === 'pt' ? 'Navegação principal' : 'Main navigation'}>
        {pages.map(({ id }) => (
          <a key={id} href={`#${id}`} aria-current={activePage === id ? 'page' : undefined}>
            {t.nav[id]}
          </a>
        ))}
      </nav>
      <div className="header-actions">
        <LanguageMenu language={language} onChangeLanguage={onChangeLanguage} labels={t.meta} />
        <ThemeToggle isDark={isDarkTheme} onToggle={onToggleTheme} labels={t.theme} />
      </div>
    </header>
  )
}
