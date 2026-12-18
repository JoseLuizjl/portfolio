export default function ExperienceList({ experiences, detailed = false }) {
  return (
    <div className="entry-list">
      {experiences.map((experience) => (
        <article className="experience-entry" key={experience.title}>
          <div className="entry-heading">
            <h3>{experience.title}</h3>
            <span className="entry-date">{experience.date}</span>
          </div>
          <p className="entry-company">{detailed ? experience.profileCompany ?? experience.company : experience.company}</p>
          <ul className="detail-list">
            {(detailed ? experience.detail : experience.home).map((item) => <li key={item}>{item}</li>)}
          </ul>
        </article>
      ))}
    </div>
  )
}
