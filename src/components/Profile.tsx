import { useState } from 'react'
import { SiDocker, SiFastapi, SiPostgresql, SiPython, SiPytorch, SiReact, SiTypescript } from 'react-icons/si'
import { capabilities, process } from '../data/portfolio'
import { SkillDetail } from './SkillDetail'
import { StackDiagram, ProcessDiagram } from './Diagrams'

const technologies = [
  { label: 'Python', Icon: SiPython }, { label: 'PyTorch', Icon: SiPytorch },
  { label: 'React', Icon: SiReact }, { label: 'TypeScript', Icon: SiTypescript },
  { label: 'FastAPI', Icon: SiFastapi }, { label: 'PostgreSQL', Icon: SiPostgresql },
  { label: 'Docker', Icon: SiDocker },
]

export function About() {
  return (
    <section id="about">
      <div className="bio">
        <div className="photo gridpaper"><img src="/images/akshay.webp" alt="Akshay Gupta" loading="lazy" /></div>
        <div className="bio-copy">
          <span className="tag">01 / About me</span>
          <h2>From Nepal<br/>to IIT Jodhpur</h2>
          <p>I’m Akshay Gupta. After two years building websites and publishing tools in Nepal, I joined the M.Tech program in Data and Computational Science at IIT Jodhpur.</p>
          <p>My research asks what AI agents should remember. In my software projects, I work on everyday decisions, like helping patients choose a hospital based on travel time and the wait for a doctor.</p>
          <p>Away from the keyboard, I enjoy photography, travel and badminton.</p>
        </div>
      </div>
      <ul className="logos" aria-label="Technology stack">
        {technologies.map(({ label, Icon }) => <li key={label}><Icon aria-hidden />{label}</li>)}
      </ul>
    </section>
  )
}

const uses = [
  'I train and evaluate models for tasks like predicting hospital wait times.',
  'I study how language models retrieve documents and store memories across sessions.',
  'I build booking and referral interfaces that patients can use on a phone or in a browser.',
  'I connect web and mobile apps to prediction services and design fallbacks for outages.',
  'I use relational databases for application data and containers for reproducible environments.',
]

export function Skills() {
  const [active, select] = useState(0)
  return (
    <section id="skills">
      <div className="heading"><span className="tag">02 / Skills</span><h2>Technical stack</h2></div>
      <div className="stack">
        <div className="choices">
          {capabilities.map(([title], i) =>
            <button key={title} aria-pressed={active===i} onClick={()=>select(i)}><span className="mono">0{i+1}</span>{title}</button>
          )}
        </div>
        <div className="gridpaper diagram"><StackDiagram active={active} onSelect={select} /></div>
        <SkillDetail active={active} description={uses[active]} />
      </div>
    </section>
  )
}

export function Process() {
  return (
    <section className="process">
      <h2>Engineering process</h2>
      <ol>{process.map(([name, body], i) => (
        <li key={name}><ProcessDiagram step={i}/><h3>{name}</h3><p>{body}</p></li>
      ))}</ol>
    </section>
  )
}
