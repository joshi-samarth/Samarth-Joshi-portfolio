import { skillsData } from '../data/data'
import { Profiles } from './Links'
import { TechStack } from './BrandIcon'
import { usePointerMotion } from '../hooks/usePointerMotion'

function SkillGroup({ group, skills, index }) {
  const pointer = usePointerMotion()
  return <div ref={pointer} className="skill-group" data-reveal="side" style={{ '--step': Math.min(index, 3) }}>
    <dt>{group}</dt>
    <dd><TechStack items={skills} /></dd>
  </div>
}

export default function Skills() {
  return <section className="wrap section" id="skills" tabIndex={-1}>
    <h2 data-reveal="text">Technical Toolbox<span>.</span></h2>
    <p className="section-intro">The languages, frameworks and engineering fundamentals I use to build and maintain software.</p>
    <dl className="skills-grid">
      {skillsData.map(([group, skills], index) => <SkillGroup key={group} group={group} skills={skills} index={index} />)}
      <div className="coding-row" data-reveal="up"><dt>Coding profiles</dt><dd><Profiles group="coding" /></dd></div>
    </dl>
  </section>
}
