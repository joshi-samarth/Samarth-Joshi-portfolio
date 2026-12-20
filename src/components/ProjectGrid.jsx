import ProjectCard from './ProjectCard'

export default function ProjectGrid({ projects, gridRef }) {
  return <div className="project-grid" ref={gridRef}>
    {projects.map((project, index) => <div key={project.slug} className="project-grid-item"
      data-grid-slug={project.slug} data-reveal="tile" style={{ '--tile-step': index % 3 }}>
      <ProjectCard project={project} index={index} />
    </div>)}
  </div>
}
