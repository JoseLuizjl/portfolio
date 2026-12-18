export default function SectionIntro({ title, children }) {
  return (
    <section className="page-introduction">
      <h1>{title}</h1>
      <p>{children}</p>
    </section>
  )
}
