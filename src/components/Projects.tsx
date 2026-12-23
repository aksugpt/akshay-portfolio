import { useRef, type ReactNode } from 'react'
import { ArrowUpRight, X } from 'lucide-react'
import { links, projects, type Project } from '../data/portfolio'
import { ProjectFlow, ProjectThumbnail } from './ProjectFlow'
import { ActionLabel } from './Hero'

function ProjectEntry({ project }: { project: Project }) {
  const ref = useRef<HTMLDialogElement>(null)
  const titleId = 'title-' + project.id
  return (
    <article className="entry" id={project.id}>
      <button type="button" aria-haspopup="dialog" onClick={() => ref.current?.showModal()}>
        <ProjectThumbnail id={project.id} />
        <span className="caption">
          <strong>{project.title}&nbsp;<ArrowUpRight aria-hidden="true" /></strong>
          <small>{project.category}</small>
        </span>
      </button>
      <dialog ref={ref} aria-labelledby={titleId} onClick={e => {
        if (e.target === ref.current) ref.current.close()
      }}>
        <div className="project-content">
          <button type="button" className="close" aria-label="Close project" onClick={() => ref.current?.close()}><X /></button>
          <ProjectFlow id={project.id} />
          <div className="project-copy">
            <small>{project.category}</small>
            <h3 id={titleId}>{project.title}</h3>
            <p>{project.intro}</p>
            <p>{project.detail}</p>
            <p><b>Tools</b> {project.tools}</p>
            {project.link ?
              <a className="action" target="_blank" rel="noreferrer" href={project.link}>
                <ActionLabel text={project.link.startsWith(links.github) ? 'Source code' : 'Visit website'} />
              </a> :
              <a className="action" href={'mailto:' + links.email + '?subject=MedRoute'}><ActionLabel text="Ask about MedRoute" /></a>
            }
          </div>
        </div>
      </dialog>
    </article>
  )
}

export function Projects({ motionControl }: { motionControl: ReactNode }) {
  return (
    <section className="work" id="projects">
      <div className="heading">
        <span className="tag">03 / Work</span>
        <h2>Projects</h2>
        {motionControl}
      </div>
      <div className="entries">
        {projects.map(project => <ProjectEntry key={project.id} project={project} />)}
      </div>
      <a className="text-link" href={links.github} target="_blank" rel="noreferrer"><ActionLabel text="More on GitHub" /></a>
    </section>
  )
}
