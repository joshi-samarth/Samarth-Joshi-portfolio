import { useState, useRef, useEffect } from 'react'
import { FiCopy, FiCheck, FiArrowUpRight } from 'react-icons/fi'
import { personalInfo } from '../data/data'
import { Profiles } from './Links'

export default function Contact() {
  const [status, setStatus] = useState('')
  const timer = useRef()
  const address = useRef()
  useEffect(() => () => clearTimeout(timer.current), [])
  async function copyEmail() {
    clearTimeout(timer.current)
    try {
      await navigator.clipboard.writeText(personalInfo.email)
      setStatus('Copied')
    } catch {
      window.getSelection()?.selectAllChildren(address.current)
      setStatus('Select and copy the address')
    }
    timer.current = setTimeout(() => setStatus(''), 3000)
  }

  return <section id="contact" tabIndex={-1} className="wrap section split" data-ambient>
    <h2 data-reveal="text">Get in <span className="shimmer">touch</span><span>.</span></h2>
    <div data-reveal="stagger">
      <p><span className="availability-dot" aria-hidden="true" />I’m open to internships and software engineering roles.</p>
      <a className="link email" href={'mailto:' + personalInfo.email}><span ref={address}>{personalInfo.email}</span><FiArrowUpRight className="arrow" /></a>
      <div className="actions">
        <button className="button copy" onClick={copyEmail}>
          {status === 'Copied' ? <FiCheck /> : <FiCopy />} Copy email
        </button>
        <a href={'tel:' + personalInfo.phone.replaceAll(' ', '')}>{personalInfo.phone}</a>
      </div>
      <div role="status" className="copy-status">{status && <span>{status}</span>}</div>
      <Profiles />
    </div>
  </section>
}
