import { FiArrowUpRight } from 'react-icons/fi';
import { profiles } from '../data/data';

export default function CodingProfiles() {
  return (
    <section id="coding-profiles" className="chapter">
      <h2>Coding profiles</h2>
      <div>
        <p className="lead">I reached a provisional rating of 1,401 on CodeChef.</p>
        <div className="profile-links">
          {profiles.map(({ name, handle, icon: Icon, url }) => (
            <a key={name} href={url} target="_blank" rel="noreferrer">
              <Icon aria-hidden="true" />
              <div><strong>{name}</strong><span>@{handle}</span></div>
              <FiArrowUpRight />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
