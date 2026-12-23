import Reveal from './Reveal.jsx'

export default function SectionHead({ tag, title, children }) {
  return (
    <Reveal className="section-head">
      <span className="section-tag">{tag}</span>
      <h2 className="section-title">{title}</h2>
      {children && <p className="section-sub">{children}</p>}
    </Reveal>
  )
}
