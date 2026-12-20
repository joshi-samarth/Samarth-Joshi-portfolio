import { internshipData } from '../data/data'
import { ExternalLink } from './Links'

export default function InternshipTimeline() {
  return <section className="wrap section" id="experience" tabIndex={-1}>
    <h2>Experience<span>.</span></h2>
    {internshipData.map(job => <article key={job.company} className="row">
      <div><strong>{job.duration}</strong><p>{job.location}</p></div>
      <div>
        <h3>{job.company}</h3>
        <strong>{job.role}</strong>
        <p>{job.description}</p>
        <ExternalLink href={job.certificateUrl}>View internship certificate</ExternalLink>
      </div>
    </article>)}
  </section>
}
