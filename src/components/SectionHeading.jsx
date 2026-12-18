export default function SectionHeading({ title, href, action }) {
  return (
    <div className="section-heading">
      <h2>{title}</h2>
      {href && <a className="accent-link section-action" href={href}>{action} <span aria-hidden="true">↗</span></a>}
    </div>
  )
}
