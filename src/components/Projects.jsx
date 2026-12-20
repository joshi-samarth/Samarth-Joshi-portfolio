import { projectsData, profiles } from '../data/data'
import { ExternalLink } from './Links'
import ProjectCard from './ProjectCard'

export default function Projects() {
  return <section id="projects" tabIndex={-1} className="wrap section work">
    <div className="section-heading" data-reveal="text">
      <h2>Selected Work<span>.</span></h2>
      <ExternalLink href={profiles[0].url}>View GitHub</ExternalLink>
    </div>
    {projectsData.map((project, index) => <ProjectCard key={project.id} project={project} index={index} />)}
  </section>
}
