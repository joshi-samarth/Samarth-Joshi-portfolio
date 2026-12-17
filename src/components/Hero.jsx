import { FiArrowDown, FiMapPin } from 'react-icons/fi';
import { personalInfo, profiles } from '../data/data';

export default function Hero() {
  return (
    <section className="hero" id="home" aria-labelledby="name">
      <div className="hero-copy">
        <p className="eyebrow intro-meta">PICT Pune <span>/</span> IT ’27 <span>/</span> 9.51 CGPA</p>
        <h1 id="name">Samarth <em>Joshi</em></h1>
        <h2>Full-stack developer</h2>
        <p className="intro">I build Java APIs, React interfaces and serverless workflows on AWS. My recent projects help people find their event photos and teammates for hackathons.</p>
        <div className="actions">
          <a className="button" href="#projects">Explore projects <FiArrowDown /></a>
          {profiles.slice(0, 2).map(({ name, icon: Icon, url }) =>
            <a className="icon" key={name} href={url} target="_blank" rel="noreferrer" aria-label={name}><Icon /></a>
          )}
        </div>
      </div>
      <figure>
        <div className="portrait">
          <img src="/profile.webp" alt={personalInfo.name} width="320" height="320" fetchPriority="high" />
        </div>
        <figcaption><FiMapPin /> {personalInfo.location}</figcaption>
      </figure>
      <p className="availability">Open to internships &amp; SDE roles</p>
    </section>
  );
}
