import { Link } from 'react-router-dom'
import { FiArrowDown, FiMail, FiMapPin } from 'react-icons/fi'
import { personalInfo } from '../data/data'
import { Profiles } from './Links'
import { RotatingRole } from './AmbientMotion'
import { usePointerMotion } from '../hooks/usePointerMotion'

function AnimatedPortrait() {
  const portrait = usePointerMotion()
  return <figure ref={portrait}>
        <div className="portrait">
          <svg className="contours" viewBox="0 0 800 520" aria-hidden="true">
            {Array.from({ length: 26 }, (_, i) =>
              <path key={i} strokeWidth=".8" pathLength="1" style={{ '--line': i }}
                d={`M 800 ${40+i*11} C 600 ${-40+i*16} 628 ${333+i*7} 365 ${306+i*6} S ${135-i*4} ${120+i*12} 3 ${390+i*4}`} />
            )}
            {[4, 13, 22].map(i => <path key={'signal-' + i} className="contour-signal" pathLength="1"
              style={{ '--line': i }}
              d={`M 800 ${40+i*11} C 600 ${-40+i*16} 628 ${333+i*7} 365 ${306+i*6} S ${135-i*4} ${120+i*12} 3 ${390+i*4}`} />)}
          </svg>
          <div className="portrait-frame">
            <img src={personalInfo.profileImage} width="640" height="640" alt={personalInfo.name} fetchPriority="high" />
            <svg className="copper-trace" aria-hidden="true">
              <rect width="100%" height="100%" pathLength="1" />
              <rect className="ring-signal" width="100%" height="100%" pathLength="1" />
            </svg>
          </div>
        </div>
        <figcaption><FiMapPin aria-hidden />{personalInfo.location}</figcaption>
      </figure>
}

export default function Hero() {
  const magnetic = usePointerMotion()
  const [first, ...rest] = personalInfo.shortName.split(' ')
  return <section id="home" tabIndex={-1} className="hero" data-reveal="hero" data-ambient>
    <div className="wrap hero-grid">
      <div className="intro">
        <p className="eyebrow" title="Open to internships and software engineering roles">
          <span className="availability-dot" aria-hidden="true" />
          <span className="sr-only">Open to internships and software engineering roles. </span>
          <RotatingRole />
        </p>
        <h1><span className="name-part">{first}</span>{' '}<span className="name-part shimmer">{rest.join(' ')}</span><span>.</span></h1>
        <p className="lead">{personalInfo.heroIntro}</p>
        <div className="actions">
          <Link ref={magnetic} to="/#projects" className="button primary magnetic">View work <FiArrowDown className="down" /></Link>
          <Link to="/#contact" className="button"><FiMail /> Get in touch</Link>
        </div>
        <Profiles group="all" />
      </div>
      <AnimatedPortrait />
    </div>
  </section>
}
