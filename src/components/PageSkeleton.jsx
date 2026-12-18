function Block({ className = '' }) {
  return <span className={`skeleton-block ${className}`} />
}

function TextLines({ count = 3 }) {
  return (
    <div className="skeleton-lines">
      {Array.from({ length: count }, (_, index) => (
        <Block key={index} className={index === count - 1 ? 'skeleton-line skeleton-line-short' : 'skeleton-line'} />
      ))}
    </div>
  )
}

function ProjectPreview() {
  return (
    <div className="skeleton-project">
      <Block className="skeleton-cover" />
      <Block className="skeleton-heading" />
      <TextLines count={3} />
    </div>
  )
}

function HomeSkeleton() {
  return (
    <>
      <div className="home-introduction">
        <div className="home-identity">
          <div className="intro-copy">
            <Block className="skeleton-title" />
            <Block className="skeleton-line skeleton-line-medium" />
            <TextLines count={2} />
            <div className="skeleton-actions">
              <Block className="skeleton-button" />
              <Block className="skeleton-button" />
            </div>
            <Block className="skeleton-links" />
          </div>
          <Block className="portrait portrait--home" />
        </div>
      </div>
      <section className="skeleton-section">
        <Block className="skeleton-heading" />
        <div className="featured-project">
          <Block className="skeleton-cover" />
          <div className="skeleton-project">
            <Block className="skeleton-heading" />
            <TextLines count={4} />
          </div>
        </div>
      </section>
      <section className="skeleton-section">
        <Block className="skeleton-heading" />
        <TextLines count={4} />
      </section>
    </>
  )
}

function AboutSkeleton() {
  return (
    <>
      <div className="profile-introduction">
        <Block className="portrait portrait--about" />
        <div className="profile-intro-copy">
          <div className="profile-intro-text">
            <Block className="skeleton-title" />
            <Block className="skeleton-line" />
            <Block className="skeleton-line skeleton-line-short" />
          </div>
          <Block className="skeleton-links profile-links" />
        </div>
      </div>
      <div className="skeleton-section profile-overview">
        <div className="skeleton-project">
          <Block className="skeleton-heading" />
          <TextLines count={6} />
        </div>
        <div className="skeleton-project">
          <Block className="skeleton-heading" />
          <TextLines count={4} />
        </div>
      </div>
      <section className="skeleton-section">
        <Block className="skeleton-heading" />
        <TextLines count={5} />
      </section>
    </>
  )
}

function PageIntroduction() {
  return (
    <div className="page-introduction">
      <Block className="skeleton-title" />
      <TextLines count={2} />
    </div>
  )
}

function ProjectsSkeleton() {
  return (
    <>
      <PageIntroduction />
      <section className="skeleton-section featured-projects">
        <ProjectPreview />
        <ProjectPreview />
      </section>
      <section className="skeleton-section">
        <Block className="skeleton-heading" />
        <TextLines count={4} />
      </section>
    </>
  )
}

function ContactSkeleton() {
  return (
    <>
      <PageIntroduction />
      <div className="contact-layout">
        <div className="direct-contact">
          <Block className="skeleton-heading" />
          <TextLines count={6} />
        </div>
        <div className="message-panel">
          <Block className="skeleton-heading" />
          <div className="identity-fields">
            <Block className="skeleton-input" />
            <Block className="skeleton-input" />
          </div>
          <Block className="skeleton-textarea" />
          <Block className="skeleton-button" />
        </div>
      </div>
    </>
  )
}

const pageSkeletons = {
  home: HomeSkeleton,
  about: AboutSkeleton,
  projects: ProjectsSkeleton,
  contact: ContactSkeleton,
}

export default function PageSkeleton({ pageId, label }) {
  const Skeleton = pageSkeletons[pageId] ?? HomeSkeleton
  return (
    <div className="page-skeleton" role="status" aria-live="polite">
      <span className="sr-only">{label}</span>
      <div aria-hidden="true">
        <Skeleton />
      </div>
    </div>
  )
}
