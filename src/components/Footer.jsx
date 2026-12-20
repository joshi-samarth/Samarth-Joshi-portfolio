import { FiArrowUp } from 'react-icons/fi'
import { personalInfo } from '../data/data'

export default function Footer() {
  return <footer className="wrap">
    <small>© {new Date().getFullYear()} {personalInfo.shortName}</small>
    <a href="#main" className="link">Back to top <FiArrowUp /></a>
  </footer>
}
