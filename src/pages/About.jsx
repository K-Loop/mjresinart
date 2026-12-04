import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FaInstagram } from 'react-icons/fa';
import { HERO_IMG, IMG } from '../data/artworks';
import HeroSection from '../components/HeroSection';

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const pageRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.about-reveal',
        { y: 36, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.about-split',
            start: 'top 80%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '.about-om',
        { scale: 0.85, opacity: 0 },
        {
          scale: 1,
          opacity: 0.92,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.about-band',
            start: 'top 82%',
            once: true,
          },
        }
      );
    }, pageRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={pageRef} className="relative z-10">
      <HeroSection
        title="About"
        imgSrc={HERO_IMG.clock}
        imgAlt="Handcrafted mother-of-pearl and burgundy resin wall clock"
        tag="A small studio led by Madhu Jain, certified resin artist."
        ctaLabel="Say hello"
        ctaTo="/contact"
        fontSize="min(27vw,60svh)"
      />

      <section className="about-split px-[clamp(1.25rem,5vw,4.5rem)] py-[clamp(3rem,8vw,7rem)]">
        <div className="grid grid-cols-1 items-start gap-[clamp(2rem,6vw,6rem)] md:grid-cols-2">
          <div className="about-reveal overflow-hidden rounded-2xl border border-pearl/15 bg-deep">
            <img
              src={IMG.workshop}
              alt="Pouring liquid gold and pearl resin in the MJ Resin Art studio"
              className="aspect-[4/5] w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
            />
          </div>

          <div className="about-reveal">
            <p className="max-w-[26ch] font-sans text-[clamp(1.8rem,4.4vw,3.5rem)] font-light leading-[1.15] tracking-[-0.02em] text-pearl">
              MJ Resin Art is a small business run by Madhu Jain.
            </p>
            <p className="mt-6 max-w-[56ch] font-sans text-[1.0625rem] leading-[1.7] text-pearl/85">
              Madhu is a certified resin artist and workshop leader. She makes nameplates carrying
              family names and mantras, wall clocks, coffee tables, geode boards, jewellery and
              keepsakes. Many pieces carry a name, a date or a prayer, so each one is made around
              the person who asked for it.
            </p>

            <dl className="mt-8 grid grid-cols-[8rem_1fr] gap-x-4 gap-y-4 border-t border-pearl/20 pt-6">
              <dt className="font-semibold text-gold">Founder</dt>
              <dd className="font-sans text-[1.15rem] text-pearl">Madhu Jain</dd>

              <dt className="font-semibold text-gold">Studio</dt>
              <dd className="font-sans text-[1.15rem] text-pearl">Studio by Madhu Jain</dd>

              <dt className="font-semibold text-gold">Known for</dt>
              <dd className="font-sans text-[1.15rem] text-pearl">
                Nameplates, wall clocks, coffee tables, workshops
              </dd>

              <dt className="font-semibold text-gold">Instagram</dt>
              <dd className="font-sans text-[1.15rem] text-pearl">
                <a
                  href="https://www.instagram.com/mj_resinrt"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 underline decoration-gold/60 underline-offset-4 transition-colors hover:text-blush"
                >
                  <FaInstagram className="h-4 w-4" />
                  <span>@mj_resinrt</span>
                </a>
              </dd>
            </dl>
          </div>
        </div>
      </section>

      <section className="about-band relative overflow-hidden border-y border-pearl/15 bg-deep/90 px-[clamp(1.25rem,5vw,4.5rem)] py-[clamp(4rem,9vw,8rem)]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-16 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full bg-gold/15 blur-[100px]"
        />
        <div className="relative z-10 grid grid-cols-1 items-center gap-[clamp(2rem,6vw,6rem)] md:grid-cols-2">
          <div
            aria-hidden="true"
            className="about-om font-hindi text-[clamp(7rem,18vw,15rem)] leading-none text-gold drop-shadow-[0_0_40px_rgba(212,166,74,0.3)]"
          >
            ॐ
          </div>
          <p className="max-w-[26ch] font-sans text-[clamp(1.8rem,4.4vw,3.6rem)] font-light leading-[1.15] tracking-[-0.02em] text-pearl">
            Names and mantras in Devanagari, set in resin and finished in gold.
          </p>
        </div>
      </section>
    </div>
  );
}
