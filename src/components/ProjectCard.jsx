import { Link } from 'react-router-dom'
import { FiArrowRight } from 'react-icons/fi'
import { ExternalLink } from './Links'
import { TechStack } from './BrandIcon'
import { usePointerMotion } from '../hooks/usePointerMotion'

export function ProjectImage({ project, eager }) {
  return <img src={project.image || project.cover} alt={project.image ? project.imageAlt : ''}
    loading={eager ? 'eager' : 'lazy'} decoding="async" />
}

export function ProjectLinks({ project }) {
  return <>
    <ExternalLink href={project.liveDemo}>Live demo</ExternalLink>
    <ExternalLink href={project.githubUrl}>GitHub</ExternalLink>
  </>
}

export default function ProjectCard({ project, index }) {
  const path = '/projects/' + project.id
  const tilt = usePointerMotion()
  return <article ref={tilt} className="project tilt-project">
    <Link className="preview" data-reveal="image" to={path} tabIndex={-1} aria-label={project.title + ' case study'}>
      <ProjectImage project={project} eager={index === 0} />
    </Link>
    <div className="project-copy" data-reveal="stagger">
      <p className="label">{String(index + 1).padStart(2, '0')} &nbsp; / &nbsp; {project.category}</p>
      <h3>{project.title}</h3>
      <p>{project.description}</p>
      <TechStack items={project.technologies.slice(0, 3)} />
      <div className="project-links">
        <Link className="link" to={path} aria-label={'Case study for ' + project.title}>Case study <FiArrowRight className="right" /></Link>
        <ProjectLinks project={project} />
      </div>
    </div>
  </article>
}
