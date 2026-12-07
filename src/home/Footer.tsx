import { Link } from 'react-router-dom';
import { useContent } from '../content/ContentProvider';
import { Monogram } from './Nav';

export default function Footer() {
  const { profile } = useContent();
  return (
    <footer className="bg-ink text-silk/70">
      <div className="page flex flex-col gap-8 border-t border-silk/10 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <Monogram className="h-8 w-8" />
          <span className="text-sm">© {new Date().getFullYear()} {profile.name}, {profile.location}</span>
        </div>
        <ul className="flex flex-wrap gap-6 text-sm">
          <li><Link className="hover:text-silk" to="/solidify">Solidify</Link></li>
          {profile.socials.map((s) => (
            <li key={s.url}>
              <a className="hover:text-silk" href={s.url} target={s.url.startsWith('http') ? '_blank' : undefined} rel="noreferrer">{s.label}</a>
            </li>
          ))}
          {profile.resumeUrl && <li><a className="hover:text-silk" href={profile.resumeUrl} target="_blank" rel="noreferrer">Résumé</a></li>}
        </ul>
      </div>
    </footer>
  );
}
