import { Suspense, lazy, useEffect, useMemo, useState } from 'react'
import SiteHeader from './components/SiteHeader'
import SiteFooter from './components/SiteFooter'
import useTheme from './hooks/useTheme'
import PageSkeleton from './components/PageSkeleton'
import { detectPreferredLanguage, getLanguageFromUrl, getTranslations, setLanguageInUrl } from './i18n'
import { getPageFromHash, getPageLabel, normalizeHashInUrl } from './utils/navigation'
import './App.css'

const HomePage = lazy(() => import('./pages/HomePage'))
const ContactPage = lazy(() => import('./pages/ContactPage'))
const ProfilePage = lazy(() => import('./pages/ProfilePage'))
const ProjectsPage = lazy(() => import('./pages/ProjectsPage'))

const pageComponents = { home: HomePage, about: ProfilePage, projects: ProjectsPage, contact: ContactPage }

export default function App() {
  const [activePage, setActivePage] = useState(getPageFromHash)
  const [language, setLanguage] = useState(detectPreferredLanguage)
  const { isDark, toggleTheme } = useTheme()

  useEffect(() => {
    const previous = window.history.scrollRestoration
    if ('scrollRestoration' in window.history) window.history.scrollRestoration = 'manual'
    return () => { if ('scrollRestoration' in window.history) window.history.scrollRestoration = previous }
  }, [])

  useEffect(() => {
    if (!getLanguageFromUrl()) setLanguageInUrl(language, { replace: true })
    document.documentElement.lang = language === 'pt' ? 'pt-BR' : 'en'
  }, [language])

  useEffect(() => {
    normalizeHashInUrl()
    const handleHashChange = () => setActivePage(normalizeHashInUrl())
    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [activePage])

  useEffect(() => {
    const handlePopState = () => {
      const urlLanguage = getLanguageFromUrl()
      if (urlLanguage) setLanguage(urlLanguage)
    }
    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  const handleChangeLanguage = (nextLanguage) => {
    setLanguage(nextLanguage)
    setLanguageInUrl(nextLanguage)
  }

  const t = useMemo(() => getTranslations(language), [language])
  const Page = pageComponents[activePage] ?? HomePage

  return (
    <div className="site-shell">
      <SiteHeader activePage={activePage} isDarkTheme={isDark} onToggleTheme={toggleTheme} language={language} onChangeLanguage={handleChangeLanguage} t={t} />
      <main key={activePage} className="page-view" aria-label={getPageLabel(activePage, t)}>
        <Suspense fallback={<PageSkeleton pageId={activePage} label={t.meta.loading} />}>
          <Page t={t} language={language} />
        </Suspense>
      </main>
      <SiteFooter t={t} language={language} />
    </div>
  )
}
