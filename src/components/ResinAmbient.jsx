export default function ResinAmbient() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Organic liquid resin ambient glows */}
      <div className="animate-float-blob absolute -left-[15%] -top-[10%] h-[55vw] w-[55vw] rounded-full bg-deep/65 blur-[120px]" />
      <div
        className="animate-float-blob absolute -right-[10%] top-[25%] h-[42vw] w-[42vw] rounded-full bg-blush/10 blur-[130px]"
        style={{ animationDelay: '-4s' }}
      />
      <div
        className="animate-float-blob absolute bottom-[-15%] left-[20%] h-[48vw] w-[48vw] rounded-full bg-gold/10 blur-[140px]"
        style={{ animationDelay: '-8s' }}
      />
      <div
        className="animate-float-blob absolute bottom-[10%] right-[12%] h-[30vw] w-[30vw] rounded-full bg-aqua/8 blur-[110px]"
        style={{ animationDelay: '-11s' }}
      />

      {/* Fine tactile grain overlay */}
      <svg className="absolute inset-0 h-full w-full opacity-[0.045] mix-blend-overlay">
        <filter id="resin-grain">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.8"
            numOctaves="3"
            stitchTiles="stitch"
          />
        </filter>
        <rect width="100%" height="100%" filter="url(#resin-grain)" />
      </svg>
    </div>
  );
}
