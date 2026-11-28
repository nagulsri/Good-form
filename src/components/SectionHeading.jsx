import Reveal from './Reveal.jsx'

export default function SectionHeading({ eyebrow, title, copy, light = false }) {
  return (
    <Reveal className={`section-heading ${light ? 'text-paper' : ''}`}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2>{title}</h2>
      {copy && <p className="section-copy">{copy}</p>}
    </Reveal>
  )
}
