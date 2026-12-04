import { useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import gsap from 'gsap';
import { CATEGORIES, HERO_IMG, IMG, WORKS } from '../data/artworks';
import HeroSection from '../components/HeroSection';
import ArtworkModal from '../components/ArtworkModal';

export default function Works() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCat = searchParams.get('category');
  const [activeCategory, setActiveCategory] = useState(
    CATEGORIES.includes(initialCat) ? initialCat : 'All'
  );
  const [selectedArtwork, setSelectedArtwork] = useState(null);
  const gridRef = useRef(null);

  useEffect(() => {
    const paramCat = searchParams.get('category');
    if (paramCat && CATEGORIES.includes(paramCat)) {
      setActiveCategory(paramCat);
    }
  }, [searchParams]);

  const filtered = useMemo(
    () =>
      WORKS.filter((w) => activeCategory === 'All' || w.category === activeCategory),
    [activeCategory]
  );

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.work-card',
        { y: 28, opacity: 0, scale: 0.96 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.5,
          stagger: 0.05,
          ease: 'power3.out',
          clearProps: 'transform',
        }
      );
    }, gridRef);

    return () => ctx.revert();
  }, [activeCategory]);

  const handleSelectCategory = (cat) => {
    setActiveCategory(cat);
    if (cat === 'All') {
      setSearchParams({});
    } else {
      setSearchParams({ category: cat });
    }
  };

  return (
    <div className="relative z-10">
      <HeroSection
        title="The work"
        imgSrc={HERO_IMG.geode}
        imgAlt="Agate-style resin geode board in wine, blush and champagne gold"
        tag="Recent pieces from the studio, each poured by hand."
        ctaLabel="Start a custom piece"
        ctaTo="/contact"
        fontSize="min(20vw,56svh)"
      />

      <section className="px-[clamp(1.25rem,5vw,4.5rem)] py-[clamp(3rem,8vw,7rem)]">
        {/* Category Filter Bar */}
        <div className="mb-10 flex flex-wrap items-baseline gap-x-6 gap-y-2 border-b border-pearl/15 pb-4">
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                aria-pressed={isActive}
                onClick={() => handleSelectCategory(cat)}
                className={`cursor-pointer border-0 bg-transparent py-1 font-disp text-[clamp(1.4rem,3vw,2.2rem)] uppercase tracking-[0.03em] transition-all duration-200 ${
                  isActive
                    ? 'text-pearl underline decoration-gold decoration-[3px] underline-offset-[0.3em]'
                    : 'text-pearl/50 hover:text-pearl/85'
                }`}
              >
                {cat}
              </button>
            );
          })}
          <small className="ml-auto font-sans text-sm font-medium text-gold">
            {filtered.length} {filtered.length === 1 ? 'piece' : 'pieces'}
          </small>
        </div>

        {/* Masonry Columns Grid */}
        <div
          ref={gridRef}
          className="columns-1 gap-6 sm:columns-2 lg:columns-3"
        >
          {filtered.map((item) => (
            <figure
              key={item.id}
              data-cursor="view"
              onClick={() => setSelectedArtwork(item)}
              className="work-card group mb-7 break-inside-avoid cursor-pointer"
            >
              <div className="relative overflow-hidden rounded-2xl border border-pearl/15 bg-deep transition-colors duration-300 group-hover:border-gold/50">
                <img
                  src={IMG[item.imgKey]}
                  alt={item.title}
                  className="h-auto w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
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

      <ArtworkModal artwork={selectedArtwork} onClose={() => setSelectedArtwork(null)} />
    </div>
  );
}
