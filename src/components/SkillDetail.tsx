import { Database, ScanSearch } from 'lucide-react'
import {
  SiDocker, SiExpo, SiFastapi, SiFlask, SiGit, SiLangchain, SiLanggraph, SiMysql,
  SiPhp, SiPostgresql, SiPython, SiPytorch, SiReact, SiScikitlearn, SiSpringboot,
  SiTensorflow, SiTypescript,
} from 'react-icons/si'
import { capabilities } from '../data/portfolio'
import { useInView } from '../hooks/useInView'

const illustrations = [
  '/images/memory.webp', '/images/search.webp', '/images/laptop.webp',
  '/images/core.webp', '/images/server.webp',
]

const icons: Record<string, React.ComponentType<{ "aria-hidden": boolean }>> = {
  Python: SiPython, PyTorch: SiPytorch, TensorFlow: SiTensorflow, 'scikit-learn': SiScikitlearn,
  LangChain: SiLangchain, LangGraph: SiLanggraph, ChromaDB: Database, FAISS: ScanSearch,
  React: SiReact, TypeScript: SiTypescript, 'React Native': SiReact, Expo: SiExpo,
  'Spring Boot': SiSpringboot, Flask: SiFlask, FastAPI: SiFastapi, PHP: SiPhp,
  PostgreSQL: SiPostgresql, MySQL: SiMysql, Docker: SiDocker, Git: SiGit,
}

export function SkillDetail({ active, description }: { active: number, description: string }) {
  const ref = useInView<HTMLElement>()
  const [title, tools] = capabilities[active]
  return (
    <article ref={ref} className="skill-detail" aria-live="polite" aria-atomic="true">
      <div key={title} className="skill-content">
        <div className="skill-index">
          <div className="count">
            {String(active + 1).padStart(2, '0')}<small> / {String(capabilities.length).padStart(2, '0')}</small>
            <div className="skill-position" aria-hidden="true">
              {capabilities.map(([name], i) => <i key={name} className={active === i ? 'current-skill' : ''}/>)}
            </div>
          </div>
          <img className={illustrations[active] === '/images/core.webp' ? 'wired-chip' : undefined} src={illustrations[active]} alt="" loading="lazy" decoding="async" />
        </div>
        <div className="skill-copy">
          <h3>{title}</h3>
          <p>{description}</p>
        </div>
        <ul aria-label={title + ' tools'}>
          {tools.split(', ').map(name => {
            const Icon = icons[name]
            return <li key={name}>{Icon && <Icon aria-hidden={true} />}{name}</li>
          })}
        </ul>
      </div>
    </article>
  )
}
