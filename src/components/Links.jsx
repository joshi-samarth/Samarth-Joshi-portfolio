import { FiArrowUpRight } from 'react-icons/fi'
import { profiles } from '../data/data'
import BrandIcon from './BrandIcon'

const brands = {
  'github.com': 'GitHub',
  'linkedin.com': 'LinkedIn',
  'leetcode.com': 'LeetCode',
  'codechef.com': 'CodeChef',
  'drive.google.com': 'Google Drive',
}

export function ExternalLink({ href, children }) {
  if (!href || !/^https:\/\/[^/\s]+/.test(href)) return null
  const hostname = new URL(href).hostname.replace(/^www\./, '')
  const brand = brands[hostname] || (hostname.endsWith('.vercel.app') ? 'Vercel' : 'Website')
  return <a className="link" href={href} target="_blank" rel="noopener noreferrer">
    <BrandIcon name={brand} />{children}<FiArrowUpRight className="arrow" aria-hidden />
  </a>
}

export function Profiles({ group = 'social' }) {
  const links = profiles.filter(profile => group === 'all' || profile.group === group)
  return <div className="profiles">
    {links.map(({ name, url }) => <ExternalLink href={url} key={name}>{name}</ExternalLink>)}
  </div>
}
