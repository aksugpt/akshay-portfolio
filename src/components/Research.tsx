import { useState, type ReactNode } from 'react'
import { ArrowDownRight } from 'lucide-react'
import { research } from '../data/portfolio'
import { ResearchDiagram } from './ResearchDiagram'
import '../styles/research.css'

const artwork = {
  memory: '/images/shield.webp',
  retrieval: '/images/search.webp',
  allocation: '/images/pairing.webp',
  sensing: '/images/sensing.webp',
  hackathon: '/images/trophy.webp',
}

export function Research({ motionControl }: { motionControl: ReactNode }) {
  const [active, setActive] = useState(0)
  const [topic, title, caption, content] = research[active]

  return (
    <section id="research" className="research" aria-labelledby="research-heading">
      <div className="research-heading">
        <span className="tag">04 / Research</span>
        {motionControl}
        <h2 id="research-heading">Research <span>&amp;</span> recognition</h2>
      </div>
      <div className="research-topics" role="group" aria-label="Research topics and recognition">
        {research.map(([id, name], index) => (
          <button key={id} type="button" aria-pressed={active === index}
            aria-controls="research-detail" onClick={() => setActive(index)}>
            <span className="mono" aria-hidden>{String(index + 1).padStart(2, '0')}</span>
            <ArrowDownRight aria-hidden />
            <img src={artwork[id]} width={400} height={400} alt="" loading="lazy" />
            <span className="topic-title">{name}</span>
          </button>
        ))}
      </div>
      <article id="research-detail">
        <div className="research-copy">
          <div aria-live="polite" aria-atomic="true">
            <div key={topic}>
              <span className="tag">{caption}</span>
              <h3>{title}</h3>
              <p>{content}</p>
            </div>
          </div>
        </div>
        <div className="research-art">
          <ResearchDiagram topic={topic} />
        </div>
      </article>
    </section>
  )
}
