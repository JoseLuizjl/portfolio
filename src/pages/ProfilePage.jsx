import { profileName } from '../data/portfolio'
import ProfileLinks from '../components/ProfileLinks'
import Portrait from '../components/Portrait'
import SectionHeading from '../components/SectionHeading'
import ExperienceList from '../components/ExperienceList'

export default function ProfilePage({ t, language }) {
  return (
    <>
      <section className="profile-introduction">
        <Portrait alt={t.common.portrait} variant="about" />
        <div className="profile-intro-copy">
          <div className="profile-intro-text">
            <h1>{profileName}</h1>
            <p className="role-line">{t.common.roles}</p>
            <p>{t.common.specialties}</p>
          </div>
          <ProfileLinks t={t} language={language} />
        </div>
      </section>
      <div className="profile-content content-sections">
        <div className="profile-overview">
          <section className="summary">
            <SectionHeading title={t.profile.summaryTitle} />
            {t.profile.summary.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </section>
          <section className="skills">
            <SectionHeading title={t.profile.skillsTitle} />
            {t.profile.skillGroups.map(({ title, items }) => (
              <div className="skill-group" key={title}>
                <h3>{title}</h3>
                <p>{items.join(' · ')}</p>
              </div>
            ))}
          </section>
        </div>
        <section>
          <SectionHeading title={t.profile.workTitle} />
          <ExperienceList experiences={t.experience} detailed />
        </section>
        <section>
          <SectionHeading title={t.profile.certificationsTitle} />
          <div className="entry-list">
            {t.profile.certifications.map((certification) => (
              <article className="certification-entry" key={certification.title}>
                <div>
                  <h3>{certification.title}</h3>
                  <p>{certification.subject}</p>
                </div>
                <span className="entry-date">{certification.date}</span>
              </article>
            ))}
          </div>
        </section>
        <section>
          <SectionHeading title={t.common.education} />
          <div className="entry-list">
            {t.education.map((school) => (
              <article className="education-entry" key={school.school}>
                <div className="entry-heading">
                  <h3>{school.title}</h3>
                  <span className="entry-date">{school.date}</span>
                </div>
                <p className="entry-company">{school.school} · {school.degree}</p>
                <p className="education-subjects">{school.subjects.join(' · ')}</p>
                <h4>{t.profile.activities}</h4>
                <ul className="detail-list">{school.activities.map((activity) => <li key={activity}>{activity}</li>)}</ul>
              </article>
            ))}
          </div>
        </section>
      </div>
    </>
  )
}
