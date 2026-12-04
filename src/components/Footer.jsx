import { Link } from 'react-router-dom';
import { FaInstagram } from 'react-icons/fa';
import { Sparkles } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-pearl/20 bg-ink px-[clamp(1.25rem,5vw,4.5rem)] pb-8 pt-[clamp(3rem,6vw,5rem)] text-pearl">
      <div className="flex flex-col gap-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <span className="block font-disp text-[clamp(3rem,11vw,9.5rem)] uppercase leading-[0.92] tracking-tight text-pearl">
            MJ Resin Art
          </span>
          <div className="inline-flex items-center gap-2 self-start rounded-full border border-gold/40 bg-deep/60 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-gold md:self-auto">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Poured by hand</span>
          </div>
        </div>

        <nav
          aria-label="Footer"
          className="flex flex-wrap gap-x-8 gap-y-3 border-t border-pearl/15 pt-6 font-sans text-base font-medium"
        >
          <Link to="/works" className="transition-colors hover:text-blush">
            The work
          </Link>
          <Link to="/workshops" className="transition-colors hover:text-blush">
            Workshops
          </Link>
          <Link to="/about" className="transition-colors hover:text-blush">
            About
          </Link>
          <Link to="/contact" className="transition-colors hover:text-blush">
            Contact
          </Link>
        </nav>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-2 text-sm text-pearl/70">
          <a
            href="https://www.instagram.com/mj_resinrt"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-pearl transition-colors hover:text-gold"
          >
            <FaInstagram className="h-4 w-4" />
            <span>@mj_resinrt</span>
          </a>
          <span>© 2026 MJ Resin Art · Studio by Madhu Jain</span>
        </div>
      </div>
    </footer>
  );
}
