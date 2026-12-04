import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import { X, ArrowUpRight, Sparkles } from 'lucide-react';
import { IMG } from '../data/artworks';
import MagneticButton from './MagneticButton';

export default function ArtworkModal({ artwork, onClose }) {
  const overlayRef = useRef(null);
  const cardRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!artwork) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        overlayRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.3, ease: 'power2.out' }
      );
      gsap.fromTo(
        cardRef.current,
        { scale: 0.92, y: 24, opacity: 0 },
        { scale: 1, y: 0, opacity: 1, duration: 0.45, ease: 'power3.out' }
      );
    });

    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      ctx.revert();
      window.removeEventListener('keydown', onKey);
    };
  }, [artwork, onClose]);

  if (!artwork) return null;

  const handleCommission = () => {
    const map = {
      Nameplates: 'A nameplate',
      Clocks: 'A wall clock',
      Tables: 'A coffee table',
      Keepsakes: 'A keepsake',
      'Wall art': 'Something else',
    };
    const kind = map[artwork.category] || 'Something else';
    onClose();
    navigate(`/contact?kind=${encodeURIComponent(kind)}&piece=${encodeURIComponent(artwork.title)}`);
  };

  return (
    <div
      ref={overlayRef}
      role="dialog"
      aria-modal="true"
      aria-label={artwork.title}
      onClick={onClose}
      className="fixed inset-0 z-[80] flex items-center justify-center bg-ink/85 p-4 backdrop-blur-md sm:p-8"
    >
      <div
        ref={cardRef}
        onClick={(e) => e.stopPropagation()}
        className="relative grid max-h-[90vh] w-full max-w-4xl overflow-hidden rounded-3xl border border-pearl/20 bg-deep shadow-[0_40px_100px_rgba(0,0,0,0.7)] md:grid-cols-[1.15fr_1fr]"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close preview"
          className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-pearl/25 bg-ink/80 text-pearl backdrop-blur-sm transition-colors hover:border-gold hover:text-gold"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="relative max-h-[50vh] overflow-hidden bg-ink md:max-h-[82vh]">
          <img
            src={IMG[artwork.imgKey]}
            alt={artwork.title}
            className="h-full w-full object-cover"
          />
        </div>

        <div className="flex flex-col justify-between gap-6 p-6 sm:p-8 md:p-10">
          <div className="space-y-4">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/40 bg-ink/50 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-gold">
              <Sparkles className="h-3 w-3" />
              {artwork.category}
            </span>
            <h2 className="font-disp text-3xl uppercase leading-[1.05] text-pearl sm:text-4xl">
              {artwork.title}
            </h2>
            <p className="font-sans text-base leading-relaxed text-pearl/80">
              {artwork.desc}
            </p>
          </div>

          <div className="space-y-3 border-t border-pearl/15 pt-6">
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-pearl/60">
              Made to order · Custom colours & names
            </p>
            <MagneticButton onClick={handleCommission} variant="fill" className="w-full">
              <span>Commission a similar piece</span>
              <ArrowUpRight className="h-4 w-4" />
            </MagneticButton>
          </div>
        </div>
      </div>
    </div>
  );
}
