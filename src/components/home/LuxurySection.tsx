import React from 'react';
import WatchImg from '@/assets/watchNoBg.png';

const LuxurySection: React.FC = () => {
  return (
    <section
      aria-label="Luxury watch showcase"
      className="relative w-full min-h-[90vh] bg-black flex items-center overflow-hidden"
    >
      <div className="container mx-auto max-w-7xl px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

        {/* LEFT — TEXT */}
        <div className="text-left space-y-3 z-10">
          {/* Eyebrow */}
          <p className="font-display text-gray-200 text-base md:text-lg tracking-wide uppercase">
            Tailored for the Classic,
          </p>

          {/* Headline */}
          <h1 className="font-display text-white text-4xl md:text-5xl lg:text-6xl leading-[1.05] -mt-1">
            Modern <span className="font-bold">Man.</span>
          </h1>

          {/* Description */}
          <p className="text-gray-400 max-w-md leading-relaxed text-sm md:text-base mt-2">
            Embrace an aura of confidence and refinement with timeless timepieces
            that combine opulence, class, and affordability — making luxury accessible.
          </p>

          {/* Signature */}
          <div className="pt-6">
            <span className="block text-gold font-signature text-xl mb-1">
              Ericsson Dorra
            </span>
            <span className="block text-white tracking-widest text-sm uppercase">
              ERICSSON DORRA
            </span>
          </div>
        </div>

        {/* RIGHT — WATCH */}
        <div className="relative flex justify-center lg:justify-end">
          <img
            src={WatchImg}
            alt="Ericsson Dorra Watch"
            className="
              w-[260px]
              md:w-[320px]
              lg:w-[380px]
              object-contain
              animate-fade-in
            "
            style={{
              filter: 'drop-shadow(0 30px 60px rgba(0,0,0,0.65))',
            }}
          />
        </div>
      </div>

      {/* subtle background grain / glow */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 70% 50%, rgba(255,215,150,0.05), transparent 40%)',
        }}
      />
    </section>
  );
};

export default LuxurySection;
