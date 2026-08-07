import React from 'react';

interface HeroProps {
  activeFlavor?: 'watermelon' | 'blue-raspberry';
}

export default function Hero({ activeFlavor = 'watermelon' }: HeroProps) {
  return (
    <div className="w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center my-auto z-10 py-4">
      {/* Left Column: High-Impact Copy */}
      <div className="lg:col-span-7 flex flex-col items-start text-left space-y-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 border border-[#2A2A2A] text-xs font-mono uppercase tracking-widest text-[#00AEEF] rounded-none">
          <span>RD 1</span>
          <span className="text-[#8A8A8A]">//</span>
          <span>PERFORMANCE HYDRATION</span>
        </div>

        <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight text-[#FFFFFF] leading-none uppercase font-display">
          BUILT BETWEEN <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-[#D6D6D6] to-[#00AEEF]">
            ROUNDS
          </span>
        </h1>

        <p className="text-lg md:text-xl text-[#D6D6D6] max-w-xl font-normal leading-relaxed">
          Zero sugar. 100% science-backed electrolytes and nootropics engineered for rapid rehydration under high-intensity combat &amp; athletic output.
        </p>

        <div className="flex flex-wrap items-center gap-4 pt-2">
          <a
            href="#early-access"
            className="px-8 py-4 bg-[#00AEEF] text-[#0B0B0B] font-bold text-sm uppercase tracking-wider rounded-none hover:bg-[#0093C7] transition-colors duration-200 shadow-[0_0_20px_rgba(0,174,239,0.3)]"
          >
            Get Early Access
          </a>
          <a
            href="#clinical-science"
            className="px-8 py-4 bg-transparent border border-white text-white font-bold text-sm uppercase tracking-wider rounded-none hover:bg-white hover:text-[#0B0B0B] transition-colors duration-200"
          >
            Explore Science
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
