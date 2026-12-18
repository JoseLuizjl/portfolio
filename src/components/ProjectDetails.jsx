import agentRunnerCover from '../assets/agent-runner-cover.png'
import imageScraperCover from '../assets/image-scraper-cover.png'

const covers = { 'agent-runner': agentRunnerCover, 'image-scraper': imageScraperCover }

export function ProjectCover({ project }) {
  const cover = covers[project.id]
  if (!cover) return null
  return <img className="project-cover" src={cover} alt={project.title} width="1280" height="640" loading="lazy" decoding="async" />
}

export function ProjectLink({ project, t }) {
  return <a className="accent-link" href={project.url} target="_blank" rel="noreferrer">{t.common.github} <span aria-hidden="true">↗</span></a>
}

export function ProjectDetails({ project, t, showLink = true }) {
  const content = t.projects.items[project.id]
  return (
    <div className="project-details">
      <h3>{content.title ?? project.title}</h3>
      <p className="project-meta">{content.category}</p>
      <p className="project-description">{content.description}</p>
      <p className="project-stack">{project.stack.join(' · ')}</p>
      {showLink && <ProjectLink project={project} t={t} />}
    </div>
  )
}
