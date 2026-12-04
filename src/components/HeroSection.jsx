import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import MagneticButton from './MagneticButton';

gsap.registerPlugin(ScrollTrigger);

export default function HeroSection({
  title,
  imgSrc,
  imgAlt,
  tag,
  ctaLabel,
  ctaTo,
  ctaHref,
  fontSize = 'min(27vw,66svh)',
}) {
  const sectionRef = useRef(null);
  const fillTextRef = useRef(null);
  const strokeTextRef = useRef(null);
  const picWrapRef = useRef(null);
  const tagRef = useRef(null);
  const ctaWrapRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.fromTo(
        [fillTextRef.current, strokeTextRef.current],
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.04,
        }
      )
        .fromTo(
          picWrapRef.current,
          { scale: 0.88, y: 40, opacity: 0 },
          { scale: 1, y: 0, opacity: 1, duration: 1.1, ease: 'power4.out' },
          '-=0.7'
        )
        .fromTo(
          [tagRef.current, ctaWrapRef.current],
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7, stagger: 0.1 },
          '-=0.55'
        );

      gsap.to(picWrapRef.current, {
        yPercent: -8,
        scale: 1.03,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      gsap.to([fillTextRef.current, strokeTextRef.current], {
        yPercent: 10,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [title]);

  return (
    <section
      ref={sectionRef}
      className="relative grid min-h-[min(90svh,52rem)] place-items-center overflow-hidden bg-[radial-gradient(ellipse_at_center,#3A1220_0%,#260A12_52%,#160409_100%)] px-[clamp(1.25rem,5vw,4.5rem)] pb-0 pt-10"
    >
      {/* Subtle studio rim glow behind centerpiece */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[48%] h-[32rem] w-[32rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/15 blur-[120px]"
      />

      {/* Shared grid cell so Solid Text (z-10), Artwork (z-20), and Hollow Stroke (z-30) align pixel-for-pixel */}
      <div className="relative grid w-full place-items-center">
        {/* Layer 1 (z-10): Solid Cream/Pearl Display Typography */}
        <h1
          ref={fillTextRef}
          style={{ fontSize }}
          className="col-start-1 row-start-1 z-10 select-none whitespace-nowrap py-[0.06em] font-disp uppercase leading-[0.96] tracking-[0.015em] text-pearl"
        >
          {title}
        </h1>

        {/* Layer 2 (z-20): Editorial Resin Artwork rising from bottom edge */}
        <div
          ref={picWrapRef}
          className="pointer-events-none col-start-1 row-start-1 z-20 flex h-[min(86svh,46rem)] w-[clamp(22rem,52vw,44rem)] items-end justify-center self-end"
        >
          <img
            src={imgSrc}
            alt={imgAlt}
            className="max-h-full max-w-full object-contain object-bottom drop-shadow-[0_24px_50px_rgba(0,0,0,0.8)]"
          />
        </div>

        {/* Layer 3 (z-30): Hollow Stroke Typography ON TOP of the Artwork */}
        <span
          ref={strokeTextRef}
          aria-hidden="true"
          style={{ fontSize }}
          className="text-stroke-pearl pointer-events-none col-start-1 row-start-1 z-30 select-none whitespace-nowrap py-[0.06em] font-disp uppercase leading-[0.96] tracking-[0.015em]"
        >
          {title}
        </span>
      </div>

      {/* Bottom-left Editorial Micro-copy */}
      <p
        ref={tagRef}
        className="absolute bottom-20 left-[clamp(1.25rem,5vw,4.5rem)] z-30 max-w-[24ch] font-sans text-[11px] font-semibold uppercase leading-[1.7] tracking-[0.2em] text-pearl/90 md:bottom-9"
      >
        {tag}
      </p>

      {/* Bottom-right Sharp Rectangular CTA */}
      <div
        ref={ctaWrapRef}
        className="absolute bottom-5 left-[clamp(1.25rem,5vw,4.5rem)] z-30 md:bottom-8 md:left-auto md:right-[clamp(1.25rem,5vw,4.5rem)]"
      >
        <MagneticButton
          to={ctaTo}
          href={ctaHref}
          target={ctaHref ? '_blank' : undefined}
          rel={ctaHref ? 'noopener noreferrer' : undefined}
          variant="rect"
        >
          <span>{ctaLabel}</span>
          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
        </MagneticButton>
      </div>
    </section>
  );
}
