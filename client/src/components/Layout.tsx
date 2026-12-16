import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { COMPANY } from '../data/content';

const NAV = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/books', label: 'Books' },
  { to: '/authors', label: 'Authors' },
  { to: '/upcoming', label: 'Upcoming' },
  { to: '/contact', label: 'Contact' },
];

export default function Layout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:bg-night focus:px-4 focus:py-2 focus:text-paper"
      >
        Skip to content
      </a>

      <header className="sticky top-0 z-20 border-b border-ink/10 bg-paper/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <Link to="/" className="font-serif text-xl tracking-wide">
            SSSM <span className="text-gold">Publications</span>
          </Link>

          <button
            type="button"
            className="rounded-md p-2 md:hidden"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>

          <nav aria-label="Primary" className="hidden gap-6 text-sm md:flex">
            {NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) => `hover:text-gold ${isActive ? 'text-gold' : ''}`}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>

        {menuOpen && (
          <nav id="mobile-nav" aria-label="Mobile" className="border-t border-ink/10 px-4 pb-4 md:hidden">
            <ul className="flex flex-col gap-1">
              {NAV.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.to === '/'}
                    onClick={() => setMenuOpen(false)}
                    className={({ isActive }) =>
                      `block rounded-md px-3 py-2 ${isActive ? 'bg-mist text-gold' : 'hover:bg-mist'}`
                    }
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </header>

      <motion.main
        id="main"
        key={location.pathname}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="flex-1"
      >
        <Outlet />
      </motion.main>

      <footer className="mt-16 border-t border-ink/10 bg-night text-paper">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 md:grid-cols-3">
          <div>
            <p className="font-serif text-lg">{COMPANY.name}</p>
            <p className="mt-2 text-sm text-paper/70">Stories, Ideas and Knowledge Beyond Boundaries.</p>
          </div>
          <address className="text-sm not-italic text-paper/80">
            {COMPANY.addressLines.map((line) => (
              <div key={line}>{line}</div>
            ))}
          </address>
          <div className="text-sm">
            <a href={`mailto:${COMPANY.email}`} className="underline decoration-gold underline-offset-4 hover:text-gold">
              {COMPANY.email}
            </a>
            <p className="mt-4 text-paper/60">© {new Date().getFullYear()} SSSM Publications. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
