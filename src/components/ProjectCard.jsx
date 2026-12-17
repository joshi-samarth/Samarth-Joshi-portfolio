import { useState } from 'react';
import { FiArrowUpRight, FiPlus, FiChevronRight } from 'react-icons/fi';
import ProjectArt from './ProjectArt';

function Architecture({ components }) {
  const [step, setStep] = useState(0);
  return (
    <div className="architecture">
      <h4>Explore the architecture</h4>
      <div className="flow" role="group" aria-label="System components">
        {components.map(([name], i) => (
          <div key={name}>
            {i > 0 && <FiChevronRight aria-hidden="true" />}
            <button aria-pressed={step === i} aria-controls="component-description"
              onClick={() => setStep(i)}>{name}</button>
          </div>
        ))}
      </div>
      <p id="component-description" aria-live="polite">{components[step][1]}</p>
    </div>
  );
}

export default function ProjectCard({ project, index }) {
  const [imageFailed, setImageFailed] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const links = [['GitHub', project.githubUrl], ['Live demo', project.liveDemo]];
  return (
    <article id="project" aria-labelledby="project-title">
      <div className="project-art">
        {project.image && !imageFailed ?
          <img src={project.image} alt={project.name + ' interface'} onError={() => setImageFailed(true)} /> :
          <ProjectArt id={project.id} />}
      </div>
      <div className="project-copy">
        <div aria-live="polite" aria-atomic="true">
          <div className="eyebrow accent">0{index + 1} / {project.stack.join(' · ')}</div>
          <h3 id="project-title">{project.name}</h3>
          <p>{project.summary}</p>
        </div>
        <div className="actions">
          <button className="button" aria-controls="case-body" aria-expanded={expanded}
            onClick={() => setExpanded(!expanded)}>
            How I built it <FiPlus aria-hidden="true" />
          </button>
          {links.map(([label, href]) => /^https:\/\/[^\s]+$/.test(href) &&
            <a className="text-link" key={label} href={href} rel="noreferrer" target="_blank">
              {label} <FiArrowUpRight />
            </a>
          )}
        </div>
      </div>
      <div id="case-body" className="case-body" hidden={!expanded}>
        <div>
          <h4>The problem</h4>
          <p>{project.problem}</p>
          {project.date && <p className="eyebrow date">{project.date}</p>}
        </div>
        <div>
          <h4>My contribution</h4>
          <p>{project.solution}</p>
          <h4>{project.question}</h4>
          <p>{project.decision}</p>
        </div>
        <Architecture components={project.components} />
      </div>
    </article>
  );
}
