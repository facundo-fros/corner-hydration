import React from 'react';
import { SectionHeroContent, DEFAULT_LANDING_CONTENT } from '@/lib/content/defaults';

interface HeroProps {
  activeFlavor?: 'watermelon' | 'blue-raspberry';
  content?: SectionHeroContent;
  onPrimaryCtaClick?: () => void;
}

export default function Hero({
  activeFlavor = 'blue-raspberry',
  content = DEFAULT_LANDING_CONTENT.hero,
  onPrimaryCtaClick,
}: HeroProps) {
  const data = content || DEFAULT_LANDING_CONTENT.hero;

  const handlePrimaryClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (onPrimaryCtaClick) {
      e.preventDefault();
      onPrimaryCtaClick();
    }
  };

  return (
    <div className="w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center z-10 py-2">
      {/* Left Column: High-Impact Copy */}
      <div className="lg:col-span-7 flex flex-col items-start text-left space-y-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 border border-[#2A2A2A] text-xs font-mono uppercase tracking-widest text-[#00AEEF] rounded-none">
          <span>{data.badgePrefix || 'RD 1'}</span>
          <span className="text-[#8A8A8A]">//</span>
          <span>{data.badgeLabel || 'PERFORMANCE HYDRATION'}</span>
        </div>

        <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight text-[#FFFFFF] leading-none uppercase font-display">
          {data.headlineLine1 || 'BUILT BETWEEN'} <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-[#D6D6D6] to-[#00AEEF]">
            {data.headlineAccent || 'ROUNDS'}
          </span>
        </h1>

        <p className="text-lg md:text-xl text-[#D6D6D6] max-w-xl font-sans font-normal leading-relaxed">
          {data.subtitle ||
            'Zero sugar. 100% science-backed electrolytes and nootropics engineered for rapid rehydration under high-intensity combat & athletic output.'}
        </p>

        <div className="flex flex-wrap items-center gap-4 pt-2">
          <a
            href={data.ctaPrimaryHref || '#early-access'}
            onClick={handlePrimaryClick}
            className="px-6 py-3.5 bg-[#00AEEF] text-black font-sans font-black text-xs sm:text-sm uppercase tracking-widest rounded-none hover:bg-[#0093C7] transition-all duration-200 shadow-[0_0_20px_rgba(0,174,239,0.3)] cursor-pointer"
          >
            {data.ctaPrimaryText || 'GET EARLY ACCESS'}
          </a>
          <a
            href={data.ctaSecondaryHref || '/formula'}
            className="px-6 py-3.5 bg-[#141414] border border-[#2A2A2A] hover:border-[#00AEEF] text-[#00AEEF] hover:text-white font-mono font-bold text-xs sm:text-sm uppercase tracking-widest rounded-none transition-all duration-200"
          >
            {data.ctaSecondaryText || 'EXPLORE SCIENCE'}
          </a>
        </div>
      </div>

      {/* Right Column: Invisible Spatial Anchor */}
      <div className="lg:col-span-5 relative w-full h-[380px] lg:h-[480px] flex items-center justify-center">
        <div
          id="3d-hero-anchor"
          className="w-full h-full opacity-0 pointer-events-none rounded-none"
          aria-hidden="true"
        />
      </div>
    </div>
  );
}
