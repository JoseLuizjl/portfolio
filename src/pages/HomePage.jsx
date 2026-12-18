import { repositories, technologyGroups } from '../data/portfolio'
import ProfileLinks from '../components/ProfileLinks'
import Portrait from '../components/Portrait'
import SectionHeading from '../components/SectionHeading'
import ExperienceList from '../components/ExperienceList'
import { ProjectCover, ProjectDetails } from '../components/ProjectDetails'

export default function HomePage({ t, language }) {
  const featuredProject = repositories[0]
  const technologyRows = Array.from({ length: Math.ceil(technologyGroups.length / 3) }, (_, index) =>
    technologyGroups.slice(index * 3, index * 3 + 3))
  return (
    <>
      <section className="home-introduction">
        <div className="home-identity">
          <div className="intro-copy">
            <h1>{t.home.title}</h1>
            <p className="role-line">{t.common.roles}</p>
            <p className="intro-description">{t.home.intro}</p>
            <div className="primary-actions">
              <a className="button button-primary" href="#contact">{t.common.contactButton}</a>
              <a className="button button-secondary" href="#projects">{t.home.projectsButton}</a>
            </div>
            <ProfileLinks t={t} language={language} />
          </div>
          <Portrait alt={t.common.portrait} />
        </div>
      </section>

      <div className="home-content content-sections">
        <section>
          <SectionHeading title={t.home.featured} href="#projects" action={t.home.allProjects} />
          <article className="featured-project">
            <ProjectCover project={featuredProject} />
            <ProjectDetails project={featuredProject} t={t} />
          </article>
        </section>
        <section>
          <SectionHeading title={t.home.experience} href="#about" action={t.home.fullProfile} />
          <ExperienceList experiences={t.experience} />
        </section>
        <section>
          <SectionHeading title={t.home.about} href="#about" action={t.nav.about} />
          <div className="home-about">
            <p>{t.home.aboutText}</p>
            <div className="home-education">
              <h3>{t.common.education}</h3>
              {t.education.map((school) => (
                <div key={school.school}>
                  <h4>{school.title}</h4>
                  <p>{school.school} · {school.degree} · {school.date}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section>
          <SectionHeading title={t.common.technologies} />
          <div className="technology-grid">
            {technologyRows.map((row) => (
              <div className="technology-row" key={row[0].id}>
                {row.map(({ id, items }) => (
                  <div className="technology-group" key={id}>
                    <h3>{t.groupTitles[id]}</h3>
                    <p>{items.join(' · ')}</p>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </section>
        <section>
          <SectionHeading title={t.common.contact} />
          <p>{t.home.contactText}</p>
          <a className="accent-link" href="#contact">{t.common.contactButton} <span aria-hidden="true">↗</span></a>
        </section>
      </div>
    </>
  )
}
