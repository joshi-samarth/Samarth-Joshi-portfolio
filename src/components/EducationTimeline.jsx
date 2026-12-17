import { education } from '../data/data';

export default function EducationTimeline() {
  return (
    <section id="education" className="chapter">
      <h2>Education</h2>
      <div>
        {education.map(({ degree, school, years, result }) => (
          <div key={degree} className="degree">
            <div><h4>{degree}</h4><p>{school}</p></div>
            <div><strong>{result}</strong><p>{years}</p></div>
          </div>
        ))}
        <p className="coursework"><strong>Coursework</strong> · Data structures and algorithms, databases, operating systems, computer networks and object-oriented programming.</p>
      </div>
    </section>
  );
}
