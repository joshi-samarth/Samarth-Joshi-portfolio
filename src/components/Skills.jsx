import { skillsData } from '../data/data'
import { Profiles } from './Links'
import { TechStack } from './BrandIcon'

export default function Skills() {
  return <section className="wrap section split" id="skills" tabIndex={-1}>
    <h2 data-reveal="text">Technical Toolbox<span>.</span></h2>
    <dl>
      {skillsData.map(([group, skills], index) => <div data-reveal="up" style={{ '--step': Math.min(index, 3) }} key={group}>
        <dt>{group}</dt>
        <dd><TechStack items={skills} /></dd>
      </div>)}
      <div data-reveal="up"><dt>Coding profiles</dt><dd><Profiles group="coding" /></dd></div>
    </dl>
  </section>
}
