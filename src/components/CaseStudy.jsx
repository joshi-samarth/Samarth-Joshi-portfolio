import { Link, useParams } from 'react-router-dom'
import { FiArrowLeft, FiArrowRight } from 'react-icons/fi'
import { projectsData, sortProjects } from '../data/projects'
import { ProjectImage, ProjectLinks } from './ProjectCard'
import { TechStack } from './BrandIcon'

export default function CaseStudy() {
  const { slug } = useParams()
  const projects = sortProjects(projectsData)
  const project = projects.find(item => item.slug === slug)
  const next = projects[(projects.indexOf(project) + 1) % projects.length]
  const back = <Link to="/projects" className="link"><FiArrowLeft /> All projects</Link>
  if (!project) return <div className="wrap section"><h1>Project not found</h1>{back}</div>

  return <article key={slug} className="wrap study">
    {back}
    <p className="eyebrow">{project.focus}{project.duration && ' / ' + project.duration}</p>
    <h1>{project.title}</h1>
    <p className="lead">{project.description}</p>
    <div className="project-links"><ProjectLinks project={project} /></div>
    <div className="preview" data-reveal="image"><ProjectImage project={project} eager /></div>
    <TechStack items={project.technologies} />
    {[
      ['Problem', project.problem],
      ['Solution', project.solution],
      ['Architecture', project.architecture],
      ['My contribution', project.contribution],
      ['Technical decisions', project.decision],
      ['Challenges', project.challenge],
      ['Deployment', project.deployment],
    ].map(([name, value]) => <section className="row" data-reveal="up" key={name}>
      <h2>{name}</h2>
      {Array.isArray(value) ? <dl>{value.map(([term, definition]) => <div key={term}>
        <dt>{term}</dt><dd>{definition}</dd>
      </div>)}</dl> : <p>{value}</p>}
    </section>)}
    <div className="study-nav">{back}
      {next && next.slug !== project.slug && <Link className="link" to={'/projects/' + next.slug} target="_blank" rel="noopener noreferrer">{next.title} <FiArrowRight className="right" /></Link>}
    </div>
  </article>
}
