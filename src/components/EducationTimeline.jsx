import { educationData } from '../data/data'

export default function EducationTimeline() {
  return <section className="wrap section" id="education" tabIndex={-1}>
    <h2 data-reveal="text">Education &amp; Achievements<span>.</span></h2>
    {educationData.map(([date, degree, institution, result], index) => <article key={degree} className="row timeline"
      data-reveal="timeline" style={{ '--step': index }}>
      <span>{date}</span>
      <div><h3>{degree}</h3><p>{institution}</p></div>
      <strong className="score">{result}</strong>
    </article>)}
  </section>
}
