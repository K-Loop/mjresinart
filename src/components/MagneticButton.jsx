import { useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';

export default function MagneticButton({
  to,
  href,
  onClick,
  type = 'button',
  variant = 'rect', // 'rect' | 'fill' | 'ink' | 'outline'
  className = '',
  children,
  ...rest
}) {
  const btnRef = useRef(null);

  const handleMouseMove = (e) => {
    const el = btnRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) * 0.22;
    const y = (e.clientY - rect.top - rect.height / 2) * 0.22;
    gsap.to(el, { x, y, duration: 0.35, ease: 'power3.out' });
  };

  const handleMouseLeave = () => {
    const el = btnRef.current;
    if (!el) return;
    gsap.to(el, { x: 0, y: 0, duration: 0.55, ease: 'elastic.out(1, 0.4)' });
  };

  const baseStyles =
    'group relative inline-flex items-center justify-center gap-3 overflow-hidden font-sans text-xs font-semibold uppercase tracking-[0.2em] transition-colors duration-300 focus-visible:outline-gold';

  const variantStyles = {
    rect: 'rounded-none border border-pearl/65 bg-ink/40 px-7 py-3.5 text-pearl backdrop-blur-sm hover:border-pearl hover:bg-pearl hover:text-ink',
    fill: 'rounded-none border border-blush bg-blush px-7 py-3.5 text-ink hover:border-gold hover:bg-gold',
    ink: 'rounded-none border border-pearl bg-pearl px-7 py-3.5 text-ink hover:border-blush hover:bg-blush',
    outline: 'rounded-none border border-pearl/50 bg-transparent px-7 py-3.5 text-pearl hover:bg-pearl hover:text-ink',
  };

  const combinedClass = `${baseStyles} ${variantStyles[variant] || variantStyles.rect} ${className}`;

  const content = (
    <>
      <span className="relative z-10 flex items-center gap-3">{children}</span>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full"
      />
    </>
  );

  if (to) {
    return (
      <Link
        ref={btnRef}
        to={to}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className={combinedClass}
        {...rest}
      >
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a
        ref={btnRef}
        href={href}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className={combinedClass}
        {...rest}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      ref={btnRef}
      type={type}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={combinedClass}
      {...rest}
    >
      {content}
    </button>
  );
}
