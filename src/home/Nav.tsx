import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useContent } from '../content/ContentProvider';

const links = [
  { to: '/#work', label: 'Work' },
  { to: '/#services', label: 'Services' },
  { to: '/solidify', label: 'Solidify' },
  { to: '/#about', label: 'About' },
];

export function Monogram({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <rect width="32" height="32" rx="7" fill="#123F30" />
      <path d="M8 9v14M8 16h8M16 9v14M19 9h7M22.5 9v14" stroke="#F4F5EF" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="26" cy="23" r="2" fill="#E2C15B" />
    </svg>
  );
}

export default function Nav() {
  const { profile } = useContent();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? 'border-b border-ink/10 bg-laminate/85 backdrop-blur-md' : 'bg-transparent'
      }`}
    >
      <nav className="page flex h-16 items-center justify-between" aria-label="Main">
        <Link to="/" className="flex items-center gap-2.5" aria-label={`${profile.name}, home`}>
          <Monogram className="h-8 w-8" />
          <span className="font-display text-[1.05rem] font-semibold tracking-tight">creatorsshub</span>
        </Link>

        <ul className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <li key={l.to}>
              <Link to={l.to} className="text-[0.95rem] text-ink/75 transition-colors hover:text-ink">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <Link to="/#contact" className="btn-primary hidden !py-2.5 sm:inline-flex">
            Start a project
          </Link>
          <button
            className="grid h-10 w-10 place-items-center rounded-full border border-ink/15 md:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="border-t border-ink/10 bg-laminate md:hidden">
          <ul className="page flex flex-col py-3">
            {[...links, { to: '/#contact', label: 'Start a project' }].map((l) => (
              <li key={l.to}>
                <Link to={l.to} onClick={() => setOpen(false)} className="block py-3 font-display text-2xl">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
