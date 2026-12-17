import { FiArrowUpRight } from 'react-icons/fi';
import { personalInfo } from '../data/data';

export default function InternshipTimeline() {
  return (
    <section id="experience" className="chapter">
      <h2>Experience</h2>
      <div>
        <p className="eyebrow accent">Feb – Apr 2026 · Pune</p>
        <h3>AWS Student Builder Group <em>at PICT</em></h3>
        <h4>Project Contributor · Intern</h4>
        <ul className="contributions">
          <li>Built a React dashboard that uses REST APIs to display S3 storage activity and costs.</li>
          <li>Worked on event-driven automation with Python, Lambda and EventBridge, then deployed the application on AWS and Vercel.</li>
          <li>Submitted changes through GitHub pull requests and incorporated peer feedback during team sprints.</li>
        </ul>
        <a className="text-link" href={personalInfo.certificateUrl} target="_blank" rel="noreferrer">
          View certificate <FiArrowUpRight />
        </a>
      </div>
    </section>
  );
}
