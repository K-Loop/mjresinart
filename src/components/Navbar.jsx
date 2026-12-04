import { useState, useEffect, useRef } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Menu, X, Search, Sparkles } from 'lucide-react';
import { FaInstagram } from 'react-icons/fa';
import { motion } from 'framer-motion';
import gsap from 'gsap';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/works', label: 'The work' },
  { to: '/workshops', label: 'Workshops' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const drawerRef = useRef(null);
  const { pathname } = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!drawerRef.current) return;
    if (open) {
      gsap.fromTo(
        drawerRef.current,
        { opacity: 0, y: -12 },
        { opacity: 1, y: 0, duration: 0.35, ease: 'power3.out' }
      );
      gsap.fromTo(
        drawerRef.current.querySelectorAll('a'),
        { y: 16, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.4, stagger: 0.05, ease: 'power3.out', delay: 0.05 }
      );
    }
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-pearl/15 bg-ink/85 px-[clamp(1.25rem,5vw,4.5rem)] py-4 backdrop-blur-md">
      <div className="grid grid-cols-[1fr_auto] items-center gap-6 md:grid-cols-[1fr_auto_1fr]">
        {/* Left: Editorial Brand Logo & Wordmark */}
        <Link
          to="/"
          className="group flex items-center gap-3.5 justify-self-start font-sans text-xs font-semibold uppercase tracking-[0.34em] text-pearl no-underline transition-colors hover:text-gold sm:text-sm"
        >
          <img
            src="/logo.webp"
            alt="MJ Resin Art"
            className="h-12 w-12 rounded-full border border-gold/50 object-cover shadow-[0_0_20px_rgba(212,166,74,0.2)] transition-transform duration-500 group-hover:rotate-12 group-hover:scale-105 sm:h-14 sm:w-14"
          />
          <span>MJ Resin Art</span>
        </Link>

        {/* Center: Clean Minimal Navigation */}
        <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `relative py-1 font-sans text-xs font-medium uppercase tracking-[0.16em] transition-colors duration-200 ${
                  isActive ? 'text-pearl' : 'text-pearl/65 hover:text-pearl'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span>{link.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute bottom-0 left-0 h-[1.5px] w-full bg-gold"
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Right: Minimal Utility Icons */}
        <div className="flex items-center justify-end gap-4">
          <Link
            to="/works"
            aria-label="Browse all works"
            className="hidden text-pearl/75 transition-colors hover:text-gold md:inline-flex"
          >
            <Search className="h-4 w-4" />
          </Link>
          <a
            href="https://www.instagram.com/mj_resinrt"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="hidden text-pearl/75 transition-colors hover:text-blush md:inline-flex"
          >
            <FaInstagram className="h-4 w-4" />
          </a>
          <Link
            to="/contact"
            aria-label="Commission a piece"
            className="hidden text-pearl/75 transition-colors hover:text-gold md:inline-flex"
          >
            <Sparkles className="h-4 w-4" />
          </Link>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={open}
            className="flex h-9 w-9 items-center justify-center border border-pearl/25 text-pearl transition-colors hover:border-gold hover:text-gold md:hidden"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {open && (
        <nav
          ref={drawerRef}
          aria-label="Mobile"
          className="mt-4 flex flex-col gap-3 border-t border-pearl/15 pb-4 pt-4 md:hidden"
        >
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `font-disp text-2xl uppercase tracking-wide transition-colors ${
                  isActive ? 'text-gold' : 'text-pearl/90 hover:text-blush'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
      )}
    </header>
  );
}
