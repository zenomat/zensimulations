import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { LogoMark } from './Logo';
import { ThemeToggle } from './ThemeToggle';
import { profile, hasContact } from '../data/profile';

const links = [
  { to: '/', label: 'Home', end: true },
  { to: '/projects', label: 'Projects' },
  { to: '/engineering', label: 'Engineering' },
  { to: '/about', label: 'About' },
];

export function Layout() {
  const [open, setOpen] = useState(false);
  const { pathname, hash } = useLocation();
  useEffect(() => {
    setOpen(false);
    if (!hash) window.scrollTo(0, 0);
    else requestAnimationFrame(() => document.getElementById(hash.slice(1))?.scrollIntoView());
  }, [pathname, hash]);

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <div className="container">
          <Link to="/" className="brand" aria-label="ZenSimulations, home">
            <LogoMark />
            <span>ZenSimulations</span>
          </Link>
          <div className="header-actions">
            <nav className="nav" id="primary-nav" aria-label="Primary" data-open={open}>
              {links.map((l) => (
                <NavLink key={l.to} to={l.to} end={l.end} className={() => undefined}>
                  {l.label}
                </NavLink>
              ))}
            </nav>
            <ThemeToggle />
            <button
              type="button"
              className="icon-btn menu-toggle"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              aria-controls="primary-nav"
              onClick={() => setOpen((o) => !o)}
            >
              {open ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
            </button>
          </div>
        </div>
      </header>
      <main id="main" tabIndex={-1}>
        <Outlet />
      </main>
      <footer className="site-footer">
        <div className="container">
          <div className="footer-grid">
            <div className="who">
              <Link to="/" className="brand"><LogoMark /><span>ZenSimulations</span></Link>
              <p className="small muted" style={{ maxWidth: '46ch' }}>
                An independent engineering portfolio by {profile.name}, {profile.role.toLowerCase()} based in {profile.location.split(',')[0]}, Norway.
              </p>
            </div>
            <div className="nav-col">
              <h2>Pages</h2>
              <ul>{links.map((l) => <li key={l.to}><Link to={l.to}>{l.label}</Link></li>)}</ul>
            </div>
            {hasContact && (
              <div className="links-col">
                <h2>Contact</h2>
                <ul>
                  {profile.linkedin && <li><a href={profile.linkedin} rel="noopener noreferrer">LinkedIn</a></li>}
                  {profile.github && <li><a href={profile.github} rel="noopener noreferrer">GitHub</a></li>}
                  {profile.email && <li><a href={`mailto:${profile.email}`}>Email</a></li>}
                  {profile.cv && <li><a href={profile.cv}>Download CV</a></li>}
                </ul>
              </div>
            )}
          </div>
          <div className="fineprint">
            <p>ZenSimulations is a personal engineering initiative. The simulators shown here are independent projects: they are not commercial products, client deliveries or certified industrial training systems.</p>
            <p>All plant names, prices and values in the simulator screenshots are fictional training data. Map data in the air traffic control screenshots: © OpenStreetMap contributors, ODbL.</p>
          </div>
        </div>
      </footer>
    </>
  );
}

