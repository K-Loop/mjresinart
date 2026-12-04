import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { HERO_IMG, IMG, WORKS } from '../data/artworks';
import HeroSection from '../components/HeroSection';
import MagneticButton from '../components/MagneticButton';
import ArtworkModal from '../components/ArtworkModal';

gsap.registerPlugin(ScrollTrigger);

const INDEX_ITEMS = [
  {
    category: 'Nameplates',
    imgKey: 'nameplate',
    desc: 'Names, mantras and house numbers in gold and colour.',
  },
  {
    category: 'Wall art',
    imgKey: 'tree',
    desc: 'Geodes, trees of life and devotional panels.',
  },
  {
    category: 'Clocks',
    imgKey: 'clock',
    label: 'Wall clocks',
    desc: 'Shell, pearl and pigment under glass-clear resin.',
  },
  {
    category: 'Tables',
    imgKey: 'table',
    label: 'Coffee tables',
    desc: 'Tops finished in marble and metallic flake.',
  },
  {
    category: 'Keepsakes',
    imgKey: 'memory',
    desc: 'Photo frames, flowers and jewellery, set for good.',
  },
];

const TRIO_IDS = ['tree', 'monolith', 'clock'];

export default function Home() {
  const pageRef = useRef(null);
  const floatRef = useRef(null);
  const [floatSrc, setFloatSrc] = useState('');
  const [floatVisible, setFloatVisible] = useState(false);
  const [selectedArtwork, setSelectedArtwork] = useState(null);

  const trioWorks = TRIO_IDS.map((id) => WORKS.find((w) => w.id === id)).filter(Boolean);

  useEffect(() => {
    const floatEl = floatRef.current;
    const xTo = floatEl ? gsap.quickTo(floatEl, 'x', { duration: 0.35, ease: 'power3.out' }) : null;
    const yTo = floatEl ? gsap.quickTo(floatEl, 'y', { duration: 0.35, ease: 'power3.out' }) : null;

    const handleMove = (e) => {
      if (!xTo || !yTo) return;
      xTo(e.clientX + 26);
      yTo(e.clientY - 140);
    };

    window.addEventListener('mousemove', handleMove);

    const ctx = gsap.context(() => {
      // Trio staggered reveal
      gsap.fromTo(
        '.trio-card',
        { y: 55, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.14,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.trio-grid',
            start: 'top 82%',
            once: true,
          },
        }
      );

      // Index rows reveal
      gsap.fromTo(
        '.idx-row',
        { y: 36, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.idx-list',
            start: 'top 82%',
            once: true,
          },
        }
      );

      // Statement band reveal
      gsap.fromTo(
        '.home-stmt',
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.home-band',
            start: 'top 80%',
            once: true,
          },
        }
      );
    }, pageRef);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      ctx.revert();
    };
  }, []);

  return (
    <div ref={pageRef} className="relative z-10">
      {/* Floating Hover Preview (Desktop) */}
      <div
        ref={floatRef}
        aria-hidden="true"
        className={`pointer-events-none fixed left-0 top-0 z-40 hidden h-[280px] w-[220px] -rotate-3 overflow-hidden rounded-xl border border-gold/40 shadow-[0_24px_60px_rgba(0,0,0,0.65)] transition-opacity duration-200 md:block ${
          floatVisible ? 'opacity-100' : 'opacity-0'
        }`}
      >
        {floatSrc && <img src={floatSrc} alt="" className="h-full w-full object-cover" />}
      </div>

      {/* HERO */}
      <HeroSection
        title="Resin"
        imgSrc={HERO_IMG.hero}
        imgAlt="Artisan holding a luminous gold and burgundy resin artwork"
        tag="Bold statements poured in resin. Handcrafted keepsakes."
        ctaLabel="See the work"
        ctaTo="/works"
        fontSize="min(29vw,62svh)"
      />

      {/* FEATURED TRIO */}
      <section className="px-[clamp(1.25rem,5vw,4.5rem)] py-[clamp(3rem,8vw,7rem)]">
        <div className="trio-grid grid grid-cols-2 items-end gap-5 md:grid-cols-[1fr_1.35fr_1fr]">
          {trioWorks.map((item, idx) => (
            <figure
              key={item.id}
              data-cursor="view"
              onClick={() => setSelectedArtwork(item)}
              className={`trio-card group cursor-pointer ${
                idx === 1 ? 'md:mb-16' : idx === 2 ? 'hidden md:block' : ''
              }`}
            >
              <div className="relative overflow-hidden rounded-2xl border border-pearl/15 bg-deep">
                <img
                  src={IMG[item.imgKey]}
                  alt={item.title}
                  className="aspect-[3/4] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />
              </div>
              <figcaption className="flex items-baseline justify-between gap-4 pt-3 font-sans text-base font-medium">
                <i className="not-italic text-pearl transition-colors group-hover:text-blush">
                  {item.title}
                </i>
                <small className="text-xs font-medium uppercase tracking-wider text-pearl/65">
                  {item.category}
                </small>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* WHAT WE POUR INDEX */}
      <section className="px-[clamp(1.25rem,5vw,4.5rem)] pb-[clamp(3rem,8vw,7rem)]">
        <h2 className="mb-8 max-w-[18ch] font-disp text-[clamp(2.4rem,6vw,5rem)] uppercase leading-none tracking-[0.01em] text-pearl">
          What we pour
        </h2>

        <ul className="idx-list list-none border-b border-pearl/25 p-0">
          {INDEX_ITEMS.map((item) => (
            <li key={item.category} className="idx-row">
              <Link
                to={`/works?category=${encodeURIComponent(item.category)}`}
                onMouseEnter={() => {
                  setFloatSrc(IMG[item.imgKey]);
                  setFloatVisible(true);
                }}
                onMouseLeave={() => setFloatVisible(false)}
                className="group flex items-baseline justify-between gap-8 border-t border-pearl/25 py-4 text-pearl no-underline transition-colors duration-200 hover:border-blush/50"
              >
                <b className="font-disp text-[clamp(2.6rem,8vw,6.8rem)] font-normal uppercase leading-[1.05] transition-all duration-300 group-hover:translate-x-2 group-hover:text-blush">
                  {item.label || item.category}
                </b>
                <span className="hidden max-w-[26ch] text-right text-[0.95rem] text-pearl/75 transition-colors group-hover:text-pearl md:inline-block">
                  {item.desc}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* STATEMENT BAND */}
      <section className="home-band relative overflow-hidden border-y border-pearl/15 bg-deep/90 px-[clamp(1.25rem,5vw,4.5rem)] py-[clamp(4rem,9vw,8rem)]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-gold/10 blur-[90px]"
        />
        <div className="home-stmt relative z-10 max-w-4xl">
          <p className="max-w-[26ch] font-sans text-[clamp(1.8rem,4.4vw,3.8rem)] font-light leading-[1.15] tracking-[-0.02em] text-pearl">
            Every piece starts with a name, a date, a prayer or a memory. We pour it, let it set,
            and finish it with gold.
          </p>
          <div className="mt-8">
            <MagneticButton to="/contact" variant="fill">
              <span>Tell us what to keep</span>
              <ArrowUpRight className="h-4 w-4" />
            </MagneticButton>
          </div>
        </div>
      </section>

      <ArtworkModal artwork={selectedArtwork} onClose={() => setSelectedArtwork(null)} />
    </div>
  );
}
