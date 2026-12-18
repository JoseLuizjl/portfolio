import SectionIntro from '../components/SectionIntro'
import { repositories } from '../data/portfolio'
import { ProjectCover, ProjectDetails, ProjectLink } from '../components/ProjectDetails'

export default function ProjectsPage({ t }) {
  return (
    <>
      <SectionIntro title={t.nav.projects}>{t.projects.intro}</SectionIntro>
      <div className="projects-content">
        <section className="featured-projects" aria-label={t.home.featured}>
          {repositories.slice(0, 2).map((project) => (
            <article className="project-preview" key={project.id}>
              <ProjectCover project={project} />
              <ProjectDetails project={project} t={t} />
            </article>
          ))}
        </section>
        <section className="other-projects">
          <h2>{t.projects.other}</h2>
          <div className="entry-list">
            {repositories.slice(2).map((project) => (
              <article className="other-project" key={project.id}>
                <ProjectDetails project={project} t={t} showLink={false} />
                <ProjectLink project={project} t={t} />
              </article>
            ))}
          </div>
        </section>
        <a className="accent-link" href="https://github.com/JoseLuizjl?tab=repositories" target="_blank" rel="noreferrer">{t.common.allRepositories} <span aria-hidden="true">↗</span></a>
      </div>
    </>
  )
}
