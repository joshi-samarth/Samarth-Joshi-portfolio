import { skills } from '../data/data';

export default function Skills() {
  return (
    <section id="skills" className="chapter">
      <h2>Technical skills</h2>
      <dl className="skills">
        {skills.map(([name, list]) => (
          <div key={name}><dt>{name}</dt><dd>{list}</dd></div>
        ))}
      </dl>
    </section>
  );
}
