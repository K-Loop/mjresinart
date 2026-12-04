import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

export default function Preloader({ onComplete }) {
  const containerRef = useRef(null);
  const barRef = useRef(null);
  const logoRef = useRef(null);
  const textRef = useRef(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          setDone(true);
          onComplete?.();
        },
      });

      tl.fromTo(
        logoRef.current,
        { scale: 0.85, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.55, ease: 'power3.out' }
      )
        .fromTo(
          textRef.current,
          { y: 18, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.45, ease: 'power3.out' },
          '-=0.3'
        )
        .fromTo(
          barRef.current,
          { scaleX: 0 },
          { scaleX: 1, duration: 0.75, ease: 'power2.inOut' },
          '-=0.2'
        )
        .to([logoRef.current, textRef.current, barRef.current], {
          y: -20,
          opacity: 0,
          duration: 0.3,
          ease: 'power2.in',
          stagger: 0.04,
        })
        .to(
          containerRef.current,
          {
            yPercent: -100,
            duration: 0.65,
            ease: 'power4.inOut',
          },
          '-=0.05'
        );
    }, containerRef);

    return () => ctx.revert();
  }, [onComplete]);

  if (done) return null;

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#160409] text-pearl"
    >
      <div className="flex flex-col items-center gap-5 px-6 text-center">
        <div
          ref={logoRef}
          className="relative h-20 w-20 overflow-hidden rounded-full border border-gold/40 shadow-[0_0_45px_rgba(212,166,74,0.22)]"
        >
          <img
            src="/logo.webp"
            alt="MJ Resin Art"
            className="h-full w-full object-cover"
          />
        </div>

        <div ref={textRef} className="space-y-1">
          <p className="font-disp text-3xl uppercase tracking-[0.2em] text-pearl sm:text-4xl">
            MJ Resin Art
          </p>
          <p className="text-[11px] font-medium uppercase tracking-[0.32em] text-gold">
            Where art meets resin
          </p>
        </div>

        <div className="mt-1 h-[1.5px] w-44 overflow-hidden bg-pearl/15">
          <div
            ref={barRef}
            className="h-full w-full origin-left bg-gradient-to-r from-pearl via-gold to-blush"
          />
        </div>
      </div>
    </div>
  );
}
