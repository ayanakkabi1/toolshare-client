import { Link } from 'react-router-dom';

export default function ToolshareLogo({ light = false }) {
  return (
    <Link className={`brand${light ? ' brand--light' : ''}`} to="/" aria-label="Toolshare, accueil">
      <svg className="brand__symbol" viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <path
          d="M22.8 4.5a19.2 19.2 0 1 0 19.2 19.2"
          stroke="currentColor"
          strokeWidth="4.5"
          strokeLinecap="round"
        />
        <path
          d="M11.5 14.5h24M23.5 14.5v26"
          stroke="currentColor"
          strokeWidth="4.5"
          strokeLinecap="round"
        />
        <path
          d="M33 23c-2.2-4.6-10.5-4.4-11.3.3-.9 5.5 11.8 4.3 11.1 10.1-.6 4.7-7.6 6.3-12.6 2.5"
          stroke="currentColor"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <path
          d="M33 5.5a22 22 0 0 1 9 16"
          stroke="var(--brand-mint)"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <circle cx="42.2" cy="21.5" r="3.5" fill="var(--brand-mint)" />
      </svg>
      <span className="brand__name">
        ToolShare<span className="brand__period">.</span>
      </span>
    </Link>
  );
}
