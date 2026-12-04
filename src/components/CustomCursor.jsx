import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const labelRef = useRef(null);

  useEffect(() => {
    const isTouch = window.matchMedia('(hover: none)').matches;
    if (isTouch) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    const label = labelRef.current;
    if (!dot || !ring || !label) return;

    // Ultra-responsive direct quickSetter for zero lag
    const setDotX = gsap.quickSetter(dot, 'x', 'px');
    const setDotY = gsap.quickSetter(dot, 'y', 'px');
    const xRing = gsap.quickTo(ring, 'x', { duration: 0.12, ease: 'power2.out' });
    const yRing = gsap.quickTo(ring, 'y', { duration: 0.12, ease: 'power2.out' });

    let currentMode = 'default';

    const setMode = (mode) => {
      if (mode === currentMode) return;
      currentMode = mode;

      if (mode === 'view') {
        gsap.to(dot, { scale: 0, duration: 0.15, overwrite: true });
        gsap.to(ring, {
          width: 64,
          height: 64,
          borderColor: '#D4A64A',
          backgroundColor: 'rgba(22, 4, 9, 0.82)',
          duration: 0.2,
          ease: 'power2.out',
          overwrite: 'auto',
        });
        label.textContent = 'VIEW';
        gsap.to(label, { opacity: 1, duration: 0.15 });
      } else if (mode === 'link') {
        gsap.to(dot, { scale: 0, duration: 0.15, overwrite: true });
        gsap.to(ring, {
          width: 42,
          height: 42,
          borderColor: 'rgba(239, 180, 205, 0.85)',
          backgroundColor: 'rgba(239, 180, 205, 0.12)',
          duration: 0.2,
          ease: 'power2.out',
          overwrite: 'auto',
        });
        gsap.to(label, { opacity: 0, duration: 0.1 });
      } else {
        gsap.to(dot, { scale: 1, duration: 0.15, overwrite: true });
        gsap.to(ring, {
          width: 26,
          height: 26,
          borderColor: 'rgba(244, 232, 211, 0.45)',
          backgroundColor: 'transparent',
          duration: 0.2,
          ease: 'power2.out',
          overwrite: 'auto',
        });
        gsap.to(label, { opacity: 0, duration: 0.1 });
      }
    };

    const onMove = (e) => {
      setDotX(e.clientX);
      setDotY(e.clientY);
      xRing(e.clientX);
      yRing(e.clientY);

      const target = e.target.closest('a, button, [data-cursor]');
      if (!target) {
        setMode('default');
      } else if (target.getAttribute('data-cursor') === 'view') {
        setMode('view');
      } else {
        setMode('link');
      }
    };

    const onLeave = () => gsap.to([dot, ring], { opacity: 0, duration: 0.15 });
    const onEnter = () => gsap.to([dot, ring], { opacity: 1, duration: 0.15 });

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    document.addEventListener('mouseenter', onEnter);

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      document.removeEventListener('mouseenter', onEnter);
    };
  }, []);

  return (
    <>
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[90] hidden h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold will-change-transform md:block"
      />
      <div
        ref={ringRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[89] hidden h-[26px] w-[26px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-pearl/45 will-change-transform md:flex"
      >
        <span
          ref={labelRef}
          className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold opacity-0"
        />
      </div>
    </>
  );
}
