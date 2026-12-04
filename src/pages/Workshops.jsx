import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { HERO_IMG, IMG } from '../data/artworks';
import HeroSection from '../components/HeroSection';

gsap.registerPlugin(ScrollTrigger);

const STEPS = [
  {
    num: '1',
    title: 'Pick a piece',
    desc: 'Coasters, trays, clocks, nameplates or string art.',
  },
  {
    num: '2',
    title: 'Learn the pour',
    desc: 'Mixing resin and colour, with Madhu guiding each table.',
  },
  {
    num: '3',
    title: 'Make it yours',
    desc: 'Add pigment, flowers, foil and gold at your own pace.',
  },
  {
    num: '4',
    title: 'Take it home',
    desc: 'Pieces are cured and finished, then handed over.',
  },
];

const FORMATS = [
  {
    title: 'Teams at work',
    desc: 'Corporate sessions that give a whole office something to make and keep.',
  },
  {
    title: 'Private groups',
    desc: 'Birthdays, kitty parties and family afternoons, in the studio or at your place.',
  },
  {
    title: 'Certificate courses',
    desc: 'Longer training for people who want to start their own resin practice.',
  },
];

export default function Workshops() {
  const pageRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.ws-step',
        { x: -30, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.ws-steps',
            start: 'top 80%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '.ws-format',
        { y: 36, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.ws-formats',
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
        title="Workshops"
        imgSrc={HERO_IMG.hands}
        imgAlt="Artisan hands pouring molten gold and burgundy resin"
        tag="Hands-on sessions for teams, families and friends."
        ctaLabel="Ask about a workshop"
        ctaTo="/contact?kind=A%20workshop"
        fontSize="min(17.5vw,52svh)"
      />

      {/* How a session runs */}
      <section className="px-[clamp(1.25rem,5vw,4.5rem)] py-[clamp(3rem,8vw,7rem)]">
        <div className="grid grid-cols-1 items-start gap-[clamp(2rem,6vw,6rem)] md:grid-cols-2">
          <div>
            <h2 className="mb-8 max-w-[18ch] font-disp text-[clamp(2.4rem,6vw,5rem)] uppercase leading-none tracking-[0.01em] text-pearl">
              How a session runs
            </h2>
            <ol className="ws-steps list-none p-0">
              {STEPS.map((step) => (
                <li
                  key={step.num}
                  className="ws-step grid grid-cols-[4rem_1fr] gap-4 border-t border-pearl/25 py-5 transition-colors hover:border-gold/50"
                >
                  <span className="font-disp text-[3.4rem] leading-none text-gold">
                    {step.num}
                  </span>
                  <div>
                    <b className="block font-disp text-[1.8rem] font-normal uppercase leading-[1.2] text-pearl">
                      {step.title}
                    </b>
                    <p className="mt-1 font-sans text-pearl/80">{step.desc}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="overflow-hidden rounded-2xl border border-pearl/15 bg-deep">
            <img
              src={IMG.workshop}
              alt="Long table of people pouring resin at a corporate workshop"
              className="aspect-[4/5] w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
            />
          </div>
        </div>
      </section>

      {/* Three Workshop Formats */}
      <section className="px-[clamp(1.25rem,5vw,4.5rem)] pb-[clamp(3rem,8vw,7rem)]">
        <div className="ws-formats grid grid-cols-1 gap-8 md:grid-cols-3">
          {FORMATS.map((f) => (
            <div
              key={f.title}
              className="ws-format group rounded-2xl border border-pearl/15 border-t-2 border-t-pearl bg-deep/40 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-gold/40 hover:border-t-gold"
            >
              <h3 className="mb-2 font-disp text-[1.9rem] uppercase leading-[1.15] text-pearl transition-colors group-hover:text-blush">
                {f.title}
              </h3>
              <p className="font-sans text-pearl/80">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Team Closing Split */}
      <section className="px-[clamp(1.25rem,5vw,4.5rem)] pb-[clamp(3rem,8vw,7rem)]">
        <div className="grid grid-cols-1 items-center gap-[clamp(2rem,6vw,6rem)] md:grid-cols-2">
          <div className="overflow-hidden rounded-2xl border border-pearl/15 bg-deep">
            <img
              src={IMG.geode}
              alt="Completed agate geode resin board from a studio session"
              className="aspect-[4/3] w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
            />
          </div>
          <div>
            <p className="max-w-[26ch] font-sans text-[clamp(1.8rem,4.4vw,3.6rem)] font-light leading-[1.15] tracking-[-0.02em] text-pearl">
              Bring your team. We bring the resin, the colour and the patience.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
