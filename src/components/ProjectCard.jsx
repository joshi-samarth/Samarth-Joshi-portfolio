import { Link } from 'react-router-dom'
import { FiArrowRight } from 'react-icons/fi'
import { ExternalLink } from './Links'
import { TechStack } from './BrandIcon'
import { usePointerMotion } from '../hooks/usePointerMotion'

export function ProjectImage({ project, eager }) {
  if (!project.image && !project.cover) {
    return <div className="project-image-fallback">{project.title}</div>
  }
  return <img src={project.image || project.cover} alt={project.image ? project.imageAlt : ''}
    loading={eager ? 'eager' : 'lazy'} decoding="async" />
}

export function ProjectLinks({ project }) {
  return <>
    <ExternalLink href={project.liveDemo}>Live demo</ExternalLink>
    <ExternalLink href={project.githubUrl}>GitHub</ExternalLink>
  </>
}

export default function ProjectCard({ project, index = 0, featured = false }) {
  const path = '/projects/' + project.slug
  const tilt = usePointerMotion()
  return <article ref={tilt} className={'project tilt-project ' + (featured ? 'project-featured' : 'project-compact')}
    data-project-slug={project.slug} style={{ '--project-step': index % 3 }}>
    <Link className="preview" data-reveal="image" to={path} target="_blank" rel="noopener noreferrer" tabIndex={-1} aria-label={project.title + ' case study'}>
      <ProjectImage project={project} eager={featured} />
    </Link>
    <div className="project-copy" data-reveal="stagger">
      <p className="label">{featured && 'Featured / '}{project.category} · {project.focus}</p>
      <h3>{project.title}</h3>
      <p>{project.description}</p>
      <TechStack items={project.technologies.slice(0, 3)} />
      <div className="project-links">
        <Link className="link" to={path} target="_blank" rel="noopener noreferrer" aria-label={'Case study for ' + project.title}>Case study <FiArrowRight className="right" /></Link>
        <ProjectLinks project={project} />
      </div>
    </div>
  </article>
}
