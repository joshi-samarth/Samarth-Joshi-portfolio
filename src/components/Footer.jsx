import { FiArrowUp } from 'react-icons/fi';
import { personalInfo } from '../data/data';

export default function Footer() {
  return (
    <footer>
      <div className="wrap bottom-line">
        <span>© {new Date().getFullYear()} {personalInfo.name}</span>
        <a className="text-link" href="#main">Back to top <FiArrowUp /></a>
      </div>
    </footer>
  );
}
