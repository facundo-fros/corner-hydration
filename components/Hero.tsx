import React from 'react';
import Image from 'next/image';

interface HeroProps {
  activeFlavor?: 'watermelon' | 'blue-raspberry';
}

export default function Hero({ activeFlavor = 'watermelon' }: HeroProps) {
  return (
    <section className="relative w-full min-h-screen flex flex-col justify-between py-8 md:py-16 px-6 md:px-16 lg:px-24 bg-transparent overflow-hidden">
      {/* Huge Brand Header Bar with Ample Clearance Above Border Line */}
      <header className="w-full flex items-center justify-between z-20 pb-10 md:pb-14 border-b border-[#2A2A2A]">
        <div className="flex items-center gap-3">
          <Image
            src="/logo-corner-transparent.png"
            alt="CORNER™ Hydration Logo"
            width={520}
            height={156}
            className="h-28 sm:h-32 md:h-36 w-auto object-contain rounded-none drop-shadow-[0_0_15px_rgba(255,255,255,0.15)]"
            priority
          />
        </div>
        <div className="hidden md:flex items-center gap-6 text-xs uppercase tracking-widest text-[#8A8A8A]">
          <span className="text-[#00AEEF]">● PRE-LAUNCH ACCESS</span>
          <span>// CLINICAL FORMULA</span>
        </div>
      </header>

      {/* Main Hero Content & Spatial Anchor Layout */}
      <div className="w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center my-auto z-10 py-10 md:py-14">
        {/* Left Column: High-Impact Copy */}
        <div className="lg:col-span-7 flex flex-col items-start text-left space-y-8">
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

          <div className="flex flex-wrap items-center gap-4 pt-4">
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
        <div className="lg:col-span-5 relative w-full h-[450px] lg:h-[600px] flex items-center justify-center">
          <div
            id="3d-hero-anchor"
            className="w-full h-full opacity-0 pointer-events-none rounded-none"
            aria-hidden="true"
          />
        </div>
      </div>

      {/* Bottom Scroll Cue */}
      <div className="w-full flex items-center justify-between text-xs font-mono text-[#8A8A8A] uppercase tracking-widest pt-6 border-t border-[#2A2A2A]/50 z-20">
        <span>SCROLL TO UNLOCK SCIENCE</span>
        <span className="text-[#00AEEF]">↓ 01 / 04</span>
      </div>
    </section>
  );
}
