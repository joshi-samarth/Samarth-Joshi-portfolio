import { useState } from 'react';
import { projects } from '../data/data';
import ProjectCard from './ProjectCard';

export default function Projects() {
  const [selected, setSelected] = useState(0);
  return (
    <section id="projects" aria-labelledby="work-title">
      <div className="project-bar">
        <h2 className="eyebrow" id="work-title">Selected work</h2>
        <div className="choices" role="group" aria-label="Select a project">
          {projects.map(({ id, name }, i) => (
            <button key={id} aria-pressed={i === selected} aria-controls="project"
              onClick={() => setSelected(i)}>{name}</button>
          ))}
        </div>
      </div>
      <ProjectCard key={projects[selected].id} project={projects[selected]} index={selected} />
    </section>
  );
}
