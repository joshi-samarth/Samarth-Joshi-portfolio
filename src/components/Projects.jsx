import { profiles } from '../data/data'
import { projectsData, selectHomepageProjects } from '../data/projects'
import { Link } from 'react-router-dom'
import { FiArrowRight } from 'react-icons/fi'
import { ExternalLink } from './Links'
import ProjectCard from './ProjectCard'
import ProjectGrid from './ProjectGrid'

export default function Projects() {
  const [featured, ...remaining] = selectHomepageProjects(projectsData)
  return <section id="projects" tabIndex={-1} className="wrap section work">
    <div className="section-heading" data-reveal="text">
      <h2>Selected Work<span>.</span></h2>
      <ExternalLink href={profiles[0].url}>View GitHub</ExternalLink>
    </div>
    {featured && <ProjectCard project={featured} featured />}
    {remaining.length > 0 && <ProjectGrid projects={remaining} />}
    <div className="archive-callout">
      <span>{Math.min(4, projectsData.length)} selected projects · {projectsData.length} in total</span>
      <Link to="/projects" className="button primary">View All Projects <FiArrowRight className="right" /></Link>
    </div>
  </section>
}
