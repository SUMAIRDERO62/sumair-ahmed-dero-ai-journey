import { useEffect, useRef, useState } from 'react';
import { ArrowDownToLine, Moon, Sun } from 'lucide-react';
import { profile } from '../data';
import { useTheme } from '../hooks/useTheme';

const links = [
  ['About', 'about'],
  ['Skills', 'skills'],
  ['Projects', 'projects'],
  ['Research', 'research'],
  ['Experience', 'experience'],
  ['Education', 'education'],
  ['Certifications', 'certifications'],
  ['Contact', 'contact'],
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');
  const [progress, setProgress] = useState(0);
  const { theme, setTheme } = useTheme();
  const menuButtonRef = useRef(null);

  useEffect(() => {
    let frame = 0;
    const updateScrollState = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0);
      let current = '';
      for (const [, id] of links) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 140) current = id;
      }
      setActive((previous) => previous === current ? previous : current);
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(updateScrollState);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <header
      className="fixed top-0 inset-x-0 z-50"
      onKeyDown={(event) => {
        if (event.key === 'Escape' && open) {
          setOpen(false);
          menuButtonRef.current?.focus();
        }
      }}
    >
      <div className="h-[3px] bg-transparent" aria-hidden="true">
        <div
          className="h-full bg-gradient-to-r from-accent to-accent2 transition-[width] duration-150"
          style={{ width: `${progress}%` }}
        />
      </div>
      <div className="bg-bg/80 backdrop-blur-md border-b border-line">
        <nav aria-label="Main" className="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between">
          <a href="#home" className="flex items-center gap-2.5 font-bold tracking-wide">
            <span className="w-9 h-9 rounded-xl bg-card border border-line grid place-items-center text-sm text-gradient">
              {profile.initials}
            </span>
            <span className="hidden sm:block text-sm">{profile.shortName}</span>
          </a>

          <ul className="hidden xl:flex items-center gap-0.5">
            {links.map(([label, id]) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  aria-current={active === id ? 'location' : undefined}
                  className={`px-2.5 py-2 rounded-lg text-xs transition-colors ${
                    active === id ? 'text-accent bg-card' : 'text-soft hover:text-ink'
                  }`}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
              title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
              className="w-10 h-10 rounded-xl bg-card border border-line grid place-items-center text-accent hover:border-accent/50 transition-colors"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <a
              href="#resumes"
              className="hidden sm:inline-flex items-center gap-2 bg-gradient-to-r from-accent to-accent2 text-white text-xs font-semibold px-4 py-2.5 rounded-xl hover:opacity-90 transition-opacity"
            >
              <ArrowDownToLine className="w-4 h-4" /> Resume center
            </a>
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setOpen((isOpen) => !isOpen)}
              aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
              aria-controls="mobile-navigation"
              aria-expanded={open}
              className="xl:hidden w-10 h-10 rounded-xl bg-card border border-line grid place-items-center text-ink"
            >
              <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
              </svg>
            </button>
          </div>
        </nav>

        <div id="mobile-navigation" hidden={!open} className="xl:hidden border-t border-line bg-panel px-5 py-3 space-y-1">
            {links.map(([label, id]) => (
              <a
                key={id}
                href={`#${id}`}
                onClick={() => setOpen(false)}
                aria-current={active === id ? 'location' : undefined}
                className="block px-3 py-2.5 rounded-lg text-sm text-soft hover:text-accent hover:bg-card"
              >
                {label}
              </a>
            ))}
            <a
              href="#resumes"
              onClick={() => setOpen(false)}
              className="flex items-center justify-center gap-2 mt-2 bg-gradient-to-r from-accent to-accent2 text-white text-sm font-semibold px-4 py-2.5 rounded-xl"
            >
              <ArrowDownToLine className="w-4 h-4" /> Resume center
            </a>
        </div>
      </div>
    </header>
  );
}
