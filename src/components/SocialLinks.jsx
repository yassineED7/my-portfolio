import { SOCIALS } from '../data/site.js';
import Arrow from './Arrow.jsx';

export default function SocialLinks({ className = '' }) {
  return (
    <div className={`flex items-center gap-6 ${className}`}>
      {SOCIALS.map(({ label, href }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 pb-0.5 editorial-link"
        >
          <span>{label}</span>
          <Arrow>↗</Arrow>
        </a>
      ))}
    </div>
  );
}
