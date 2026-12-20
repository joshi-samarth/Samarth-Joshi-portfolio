import { Link } from 'react-router-dom'

export default function About() {
  return <section className="wrap section split" id="about" tabIndex={-1}>
    <h2 data-reveal="text">About Me<span>.</span></h2>
    <div data-reveal="stagger">
      <p>I’m Samarth, an Information Technology student at Pune Institute of Computer Technology. I came to PICT after a diploma in Computer Engineering in Dharashiv.</p>
      <p>My favourite part of building software is working out what happens behind a simple interaction. When two guests try to book the same room, who gets it? How do you search a whole photo album without keeping someone waiting? Those are the questions that drew me to backend engineering.</p>
      <p>Outside my projects, I practise algorithms and compete on LeetCode and CodeChef.</p>
      <Link className="link" to="/#education">Education &amp; Achievements ↓</Link>
    </div>
  </section>
}
