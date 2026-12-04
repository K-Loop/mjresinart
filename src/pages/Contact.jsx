import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { CheckCircle2, Send } from 'lucide-react';
import { FaInstagram } from 'react-icons/fa';
import { HERO_IMG } from '../data/artworks';
import HeroSection from '../components/HeroSection';
import MagneticButton from '../components/MagneticButton';

const KINDS = [
  'A nameplate',
  'A wall clock',
  'A coffee table',
  'A keepsake',
  'A workshop',
  'Something else',
];

export default function Contact() {
  const [searchParams] = useSearchParams();
  const [name, setName] = useState('');
  const [kind, setKind] = useState('A nameplate');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const k = searchParams.get('kind');
    const piece = searchParams.get('piece');
    if (k && KINDS.includes(k)) {
      setKind(k);
    }
    if (piece) {
      setMessage(`Interested in a custom piece inspired by "${piece}". `);
    }
  }, [searchParams]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="relative z-10">
      <HeroSection
        title="Contact"
        imgSrc={HERO_IMG.memory}
        imgAlt="Crystal-clear resin keepsake block with preserved blush roses"
        tag="Names, dates, colours, size. Tell us what to keep."
        ctaLabel="Message on Instagram"
        ctaHref="https://www.instagram.com/mj_resinrt"
        fontSize="min(22vw,58svh)"
      />

      <section className="px-[clamp(1.25rem,5vw,4.5rem)] py-[clamp(3rem,8vw,7rem)]">
        <div className="grid grid-cols-1 items-start gap-[clamp(2rem,6vw,6rem)] md:grid-cols-2">
          <div className="space-y-6">
            <p className="max-w-[26ch] font-sans text-[clamp(1.5rem,3vw,2.4rem)] font-light leading-[1.2] tracking-[-0.02em] text-pearl">
              The quickest reply is on Instagram.
            </p>
            <div>
              <a
                href="https://www.instagram.com/mj_resinrt"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 font-disp text-[clamp(2rem,5vw,4rem)] uppercase leading-[1.1] text-pearl underline decoration-gold decoration-[3px] underline-offset-[0.2em] transition-colors hover:text-blush"
              >
                <FaInstagram className="h-8 w-8 text-gold" />
                <span>@mj_resinrt</span>
              </a>
            </div>
            <p className="max-w-md font-sans text-sm leading-relaxed text-pearl/70">
              Share your desired dimensions, colour palette, text or mantras, and any occasion date.
              Every commission is poured to order.
            </p>
          </div>

          <div className="rounded-3xl border border-pearl/15 bg-deep/55 p-6 backdrop-blur-sm sm:p-10">
            {submitted ? (
              <div className="space-y-4 py-6">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-aqua/20 text-aqua">
                  <CheckCircle2 className="h-6 w-6" />
                </div>
                <p className="font-sans text-[clamp(1.5rem,3vw,2.2rem)] font-light leading-snug text-pearl">
                  Thank you{name ? `, ${name}` : ''}. We have your enquiry and will reply soon.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setName('');
                    setMessage('');
                  }}
                  className="mt-2 cursor-pointer text-sm font-semibold uppercase tracking-wider text-gold underline underline-offset-4 hover:text-blush"
                >
                  Send another enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* TODO: connect to backend / email service */}
                <div>
                  <label htmlFor="n" className="block font-sans text-sm font-medium uppercase tracking-wider text-gold">
                    Your name
                  </label>
                  <input
                    id="n"
                    type="text"
                    required
                    autoComplete="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Aarav Sharma"
                    className="mt-2 w-full rounded-none border-0 border-b-2 border-pearl/40 bg-transparent py-2.5 font-sans text-base text-pearl placeholder:text-pearl/35 focus:border-gold focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="k" className="block font-sans text-sm font-medium uppercase tracking-wider text-gold">
                    What is it for?
                  </label>
                  <select
                    id="k"
                    value={kind}
                    onChange={(e) => setKind(e.target.value)}
                    className="mt-2 w-full rounded-none border-0 border-b-2 border-pearl/40 bg-deep py-2.5 font-sans text-base text-pearl focus:border-gold focus:outline-none"
                  >
                    {KINDS.map((opt) => (
                      <option key={opt} value={opt} className="bg-ink text-pearl">
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="m" className="block font-sans text-sm font-medium uppercase tracking-wider text-gold">
                    Tell us about it
                  </label>
                  <textarea
                    id="m"
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Names, dates, colours, size, deadline"
                    className="mt-2 min-h-[7.5rem] w-full resize-y rounded-none border-0 border-b-2 border-pearl/40 bg-transparent py-2.5 font-sans text-base text-pearl placeholder:text-pearl/35 focus:border-gold focus:outline-none"
                  />
                </div>

                <div className="pt-2">
                  <MagneticButton type="submit" variant="ink">
                    <span>Send enquiry</span>
                    <Send className="h-4 w-4" />
                  </MagneticButton>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
