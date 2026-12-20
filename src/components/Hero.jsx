import { Link } from 'react-router-dom'
import { FiArrowDown, FiMail, FiMapPin } from 'react-icons/fi'
import { personalInfo } from '../data/data'
import { Profiles } from './Links'

export default function Hero() {
  return <section id="home" className="hero" data-reveal="hero">
    <div className="wrap hero-grid">
      <div className="intro">
        <p className="eyebrow">{personalInfo.role}</p>
        <h1>{personalInfo.shortName}<span>.</span></h1>
        <p className="lead">{personalInfo.heroIntro}</p>
        <div className="actions">
          <Link to="/#projects" className="button primary">View work <FiArrowDown className="down" /></Link>
          <Link to="/#contact" className="button"><FiMail /> Get in touch</Link>
        </div>
        <Profiles group="all" />
      </div>
      <figure>
        <div className="portrait">
          <svg className="contours" viewBox="0 0 800 520" aria-hidden="true">
            {Array.from({ length: 26 }, (_, i) =>
              <path key={i} strokeWidth=".8" pathLength="1" style={{ '--line': i }}
                d={`M 800 ${40+i*11} C 600 ${-40+i*16} 628 ${333+i*7} 365 ${306+i*6} S ${135-i*4} ${120+i*12} 3 ${390+i*4}`} />
            )}
          </svg>
          <div className="portrait-frame">
            <img src={personalInfo.profileImage} width="640" height="640" alt={personalInfo.name} fetchPriority="high" />
            <svg className="copper-trace" aria-hidden="true">
              <rect width="100%" height="100%" pathLength="1" />
            </svg>
          </div>
        </div>
        <figcaption><FiMapPin aria-hidden />{personalInfo.location}</figcaption>
      </figure>
    </div>
  </section>
}
