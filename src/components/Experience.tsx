import { useState } from 'react'
import { useInView } from '../hooks/useInView'
import { ArrowUpRight } from 'lucide-react'
import { LuBot, LuCalendarCheck, LuCodeXml, LuDatabase, LuRadio, LuRoute, LuWifi } from 'react-icons/lu'
import {
  SiBootstrap, SiHtml5, SiHuggingface, SiJavascript, SiJquery, SiLangchain,
  SiPhp, SiPython, SiStreamlit,
} from 'react-icons/si'
import { timeline } from '../data/portfolio'
import '../styles/experience.css'

const icons = {
  Python: SiPython, LangChain: SiLangchain, 'Hugging Face': SiHuggingface, Streamlit: SiStreamlit,
  Robotics: LuBot, 'Wi-Fi': LuWifi, 'Wireless sensing': LuRadio,
  PHP: SiPhp, SQL: LuDatabase, JavaScript: SiJavascript, Bootstrap: SiBootstrap,
  HTML5: SiHtml5, jQuery: SiJquery, 'Web development': LuCodeXml, 'Trip planning': LuRoute,
  Bookings: LuCalendarCheck,
}

export function Experience() {
  const [active, select] = useState(0)
  const entry = timeline[active]
  const panel = useInView<HTMLDivElement>()

  return (
    <section id="experience" className="experience">
      <div className="heading"><span className="tag">05 / Timeline</span><h2>Experience &amp; education</h2></div>
      <div className="years" role="group" aria-label="Timeline by start year">
        {timeline.map(({ year, place }, i) => (
          <button key={year} aria-pressed={i === active} aria-label={year + ' — ' + place}
            aria-controls="milestone" onClick={() => select(i)}>{year}</button>
        ))}
      </div>
      <div id="milestone" ref={panel} aria-live="polite" aria-atomic="true">
        <article key={entry.year} className="milestone">
          <div className="milestone-meta mono">
            <span className="tag">{entry.type}</span>
            <span>{entry.date}</span>
            <span>{entry.location}</span>
          </div>
          <div className="milestone-copy">
            <h3>
              {'website' in entry ? (
                <a href={entry.website} target="_blank" rel="noreferrer">
                  {entry.place}<ArrowUpRight aria-hidden />
                </a>
              ) : entry.place}
            </h3>
            <p className="milestone-role">{entry.role}</p>
            <p>{entry.highlight}</p>
            <ul aria-label="Tools and focus areas">
              {entry.skills.map(skill => {
                const Icon = icons[skill]
                return <li key={skill}><Icon aria-hidden />{skill}</li>
              })}
            </ul>
            {'link' in entry && (
              <a className="text-link" href={entry.link.href} target="_blank" rel="noreferrer">
                {entry.link.label} <ArrowUpRight aria-hidden size={16} />
              </a>
            )}
          </div>
          <div className="milestone-art gridpaper" aria-hidden="true">
            <img src={entry.image} alt="" width="512" height="512" loading="lazy" />
          </div>
        </article>
      </div>
    </section>
  )
}
