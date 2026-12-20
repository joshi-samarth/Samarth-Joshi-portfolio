import { useRef, useState } from 'react'
import { FiEye, FiX } from 'react-icons/fi'
import { internshipData } from '../data/data'
import { ExternalLink } from './Links'

function Certificate({ url }) {
  const dialog = useRef(null)
  const [visible, setVisible] = useState(false)
  const file = url?.match(/^https:\/\/drive\.google\.com\/file\/d\/([\w-]+)\//)
  return <div className="certificate">
    <ExternalLink href={url}>View internship certificate</ExternalLink>
    {file && <>
      <button className="link" aria-haspopup="dialog" onClick={() => {
        setVisible(true)
        dialog.current.showModal()
      }}><FiEye aria-hidden /> Preview</button>
      <dialog ref={dialog} aria-label="Internship certificate" onClose={() => setVisible(false)}>
        <div className="certificate-bar">
          <ExternalLink href={url}>Open in Google Drive</ExternalLink>
          <button className="icon" aria-label="Close preview" onClick={() => dialog.current.close()}><FiX /></button>
        </div>
        {visible && <iframe title="AWS Student Builder internship certificate"
          src={`https://drive.google.com/file/d/${file[1]}/preview`} />}
      </dialog>
    </>}
  </div>
}

export default function InternshipTimeline() {
  return <section className="wrap section" id="experience" tabIndex={-1}>
    <h2 data-reveal="text">Experience<span>.</span></h2>
    {internshipData.map(job => <article key={job.company} className="row timeline" data-reveal="timeline">
      <div><strong>{job.duration}</strong><p>{job.location}</p></div>
      <div className="job">
        <h3>{job.company}</h3>
        <strong>{job.role}</strong>
        <ul>{job.contributions.map(item => <li key={item}>{item}</li>)}</ul>
        <Certificate url={job.certificateUrl} />
      </div>
    </article>)}
  </section>
}
