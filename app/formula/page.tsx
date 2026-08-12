'use client';

import React, { useRef, useState, useEffect } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ShoppingBag, ShieldCheck, Atom, Droplet, Sparkles, CheckCircle2 } from 'lucide-react';
import { useCartStore } from '@/lib/store/cartStore';
import FormulaProductCanvas from '@/components/FormulaProductCanvas';
import FlavorShowcase from '@/components/FlavorShowcase';
import MobileFormulaCarousel from '@/components/MobileFormulaCarousel';

export default function FormulaPage() {
  const [activeFlavor, setActiveFlavor] = useState<'watermelon' | 'blue-raspberry'>('blue-raspberry');
  const [activeRoundText, setActiveRoundText] = useState<string>('01 / 02');

  const { openCart, getItemCount } = useCartStore();
  const itemCount = getItemCount();

  const rootRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const section1Ref = useRef<HTMLDivElement>(null);
  const section2Ref = useRef<HTMLDivElement>(null);

  const scrollToSection1 = () => {
    if (typeof window === 'undefined') return;
    const stageTop = stageRef.current ? stageRef.current.offsetTop : 0;
    window.scrollTo({
      top: stageTop,
      behavior: 'smooth',
    });
  };

  const scrollToSection2 = () => {
    if (typeof window === 'undefined') return;
    const stageTop = stageRef.current ? stageRef.current.offsetTop : 0;
    // Section 2 (Flavors & Shop) is active at progress ~0.60 of 3500px scroll range
    const targetScroll = stageTop + 3500 * 0.60;
    window.scrollTo({
      top: targetScroll,
      behavior: 'smooth',
    });
  };

  useEffect(() => {
    if (typeof window === 'undefined') return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const applyCornerLayer = (
        el: HTMLDivElement | null,
        opacity: number,
        translateXPx: number,
        translateYPx: number,
        interactive: boolean
      ) => {
        if (!el) return;
        const safeOpacity = Math.max(0, Math.min(1, opacity));
        el.style.opacity = safeOpacity.toString();
        el.style.transform = `translate3d(${translateXPx}px, ${translateYPx}px, 0)`;
        el.style.pointerEvents = interactive ? 'auto' : 'none';
        el.style.visibility = safeOpacity <= 0.001 ? 'hidden' : 'visible';
      };

      // Master GSAP Pinned Stage Timeline matching v2's exact sequential exit-then-enter keyframes
      gsap.timeline({
        scrollTrigger: {
          trigger: stageRef.current,
          start: 'top top',
          end: '+=3500',
          pin: true,
          scrub: 0.5,
          anticipatePin: 1,
          onUpdate: (self) => {
            const p = self.progress;

            // Phase 1: Section 1 Active (0% to 25%)
            if (p <= 0.25) {
              applyCornerLayer(section1Ref.current, 1, 0, 0, true);
              applyCornerLayer(section2Ref.current, 0, 200, 200, false);
              setActiveRoundText('01 / 02');
            }
            // Phase 2: Section 1 Retires / Exits Completely FIRST (25% to 40%)
            else if (p > 0.25 && p <= 0.40) {
              const exitP = (p - 0.25) / 0.15;
              // Section 1 sweeps UP and LEFT into the Top-Left Ring Corner (-200px, -200px)
              applyCornerLayer(section1Ref.current, 1 - exitP, -exitP * 200, -exitP * 200, false);
              // Section 2 remains 100% INVISIBLE (0 opacity)
              applyCornerLayer(section2Ref.current, 0, 200, 200, false);
              setActiveRoundText('01 / 02');
            }
            // Phase 3: Stage Pause / Clean Gap (40% to 45%)
            else if (p > 0.40 && p <= 0.45) {
              applyCornerLayer(section1Ref.current, 0, -200, -200, false);
              applyCornerLayer(section2Ref.current, 0, 200, 200, false);
              setActiveRoundText('01 / 02');
            }
            // Phase 4: Section 2 Enters ONLY AFTER Section 1 has fully retired (45% to 60%)
            else if (p > 0.45 && p <= 0.60) {
              const animP = (p - 0.45) / 0.15;
              // Section 1 remains 100% INVISIBLE
              applyCornerLayer(section1Ref.current, 0, -200, -200, false);
              // Section 2 sweeps IN from Bottom-Right (+200px, +200px) -> (0, 0)
              applyCornerLayer(section2Ref.current, animP, (1 - animP) * 200, (1 - animP) * 200, false);
              setActiveRoundText('02 / 02');
            }
            // Phase 5: Section 2 Active (60% to 100%)
            else {
              applyCornerLayer(section1Ref.current, 0, -200, -200, false);
              applyCornerLayer(section2Ref.current, 1, 0, 0, true);
              setActiveRoundText('02 / 02');
            }
          },
        },
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <main
      ref={rootRef}
      id="formula-stage-root"
      className="relative w-full bg-[#0B0B0B] text-[#D6D6D6] selection:bg-[#00AEEF] selection:text-[#0B0B0B]"
    >
      {/* 1. DEDICATED MOBILE FORMULA CAROUSEL (< 768px) */}
      <MobileFormulaCarousel
        activeFlavor={activeFlavor}
        setActiveFlavor={setActiveFlavor}
      />

      {/* 2. DEDICATED DESKTOP STAGE (>= 768px) — 100% UNTOUCHED */}
      <div
        ref={stageRef}
        className="hidden md:flex relative w-full h-screen overflow-hidden px-6 md:px-16 lg:px-24 py-6 flex-col justify-between"
      >
        {/* 1. PERMANENT FIXED HEADER */}
        <header className="w-full flex items-center justify-between z-30 pb-4 border-b border-[#2A2A2A]">
          <div className="flex items-center gap-3 cursor-pointer" onClick={scrollToSection1}>
            <Image
              src="/logo-corner-transparent.png"
              alt="CORNER™ Hydration Logo"
              width={480}
              height={144}
              className="h-24 sm:h-28 md:h-32 w-auto object-contain rounded-none drop-shadow-[0_0_15px_rgba(255,255,255,0.15)]"
              priority
            />
          </div>

          {/* Action Links & Cart Trigger */}
          <div className="flex items-center gap-4">
            <button
              onClick={scrollToSection1}
              className="px-4 py-2 bg-[#141414] hover:bg-[#222222] border border-[#2A2A2A] hover:border-[#00AEEF] text-[#D6D6D6] hover:text-[#00AEEF] text-xs font-mono font-extrabold uppercase tracking-widest rounded-none transition-all cursor-pointer"
            >
              THE FORMULA
            </button>

            <button
              onClick={scrollToSection2}
              className="px-4 py-2 bg-[#141414] hover:bg-[#222222] border border-[#2A2A2A] hover:border-[#00AEEF] text-[#00AEEF] hover:text-white text-xs font-mono font-extrabold uppercase tracking-widest rounded-none transition-all cursor-pointer shadow-[0_0_15px_rgba(0,174,239,0.15)]"
            >
              SHOP
            </button>

            <button
              onClick={openCart}
              className="relative p-2.5 bg-[#141414] border border-[#2A2A2A] hover:bg-[#222222] hover:border-[#00AEEF] text-white rounded-none transition-all flex items-center justify-center group cursor-pointer"
              aria-label="Open shopping cart"
            >
              <ShoppingBag className="w-5 h-5 text-white group-hover:text-[#00AEEF] transition-colors" />
              {itemCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-[#00AEEF] text-black font-mono font-black text-[10px] w-5 h-5 flex items-center justify-center rounded-none shadow-[0_0_10px_rgba(0,174,239,0.5)]">
                  {itemCount}
                </span>
              )}
            </button>
          </div>
        </header>

        {/* 2. RIGHT-SIDE INVISIBLE CONTAINER FOR 3D CANISTER (100% Right-Aligned) */}
        <div className="absolute right-2 md:right-8 lg:right-16 top-0 bottom-0 w-1/2 md:w-5/12 lg:w-4/12 h-full z-10 pointer-events-auto flex items-center justify-center bg-transparent border-0 opacity-100">
          <FormulaProductCanvas activeFlavor={activeFlavor} />
        </div>

        {/* 3. DYNAMIC BACKGROUND AMBIENT GLOW */}
        <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden transition-colors duration-700">
          <div
            className="absolute top-[30%] left-[50%] -translate-x-1/2 w-[700px] h-[700px] rounded-full filter blur-[160px] opacity-20 transition-all duration-700 pointer-events-none"
            style={{
              backgroundColor: activeFlavor === 'watermelon' ? '#39B54A' : '#007BFF',
            }}
          />
          <div className="absolute -top-[10%] left-[15%] w-[600px] h-[600px] bg-[#00AEEF]/5 rounded-full filter blur-[140px]" />
        </div>

        {/* 4. VIEWPORT CORNER BRACKETS */}
        <div className="absolute top-4 left-4 w-4 h-4 border-t-2 border-l-2 border-white/20 z-50 pointer-events-none rounded-none" />
        <div className="absolute top-4 right-4 w-4 h-4 border-t-2 border-r-2 border-white/20 z-50 pointer-events-none rounded-none" />
        <div className="absolute bottom-4 left-4 w-4 h-4 border-b-2 border-l-2 border-white/20 z-50 pointer-events-none rounded-none" />
        <div className="absolute bottom-4 right-4 w-4 h-4 border-b-2 border-r-2 border-white/20 z-50 pointer-events-none rounded-none" />

        {/* 5. FULL VIEWPORT DYNAMIC CONTENT STAGE */}
        <div className="relative z-20 w-full flex-1 pointer-events-none">
          
          {/* SECTION 1: THE FORMULA BREAKDOWN (Top-Left Ring Corner Anchor) */}
          <div
            ref={section1Ref}
            className="absolute inset-0 w-full h-full flex flex-col justify-start pt-8 items-start max-w-2xl lg:max-w-3xl opacity-100 pointer-events-auto"
          >
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 border border-[#2A2A2A] text-xs font-mono uppercase tracking-widest text-[#00AEEF] bg-[#141414] rounded-none">
                <Atom className="w-4 h-4" />
                <span>FULL TRANSPARENCY DISCLOSURE</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white font-heading uppercase leading-tight">
                THE CLINICAL <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00AEEF] to-[#007BFF]">
                  FORMULA
                </span>
              </h1>

              <p className="text-sm sm:text-base text-[#D6D6D6] leading-relaxed font-sans max-w-2xl">
                Engineered specifically for high-intensity combat sports and elite athletics. Every milligram is fully disclosed with zero proprietary blend secrecy.
              </p>

              {/* Compact Trust Seal (Immediately Below Subtitle) */}
              <div className="p-4 border border-[#2A2A2A] bg-[#121212] flex items-center justify-between gap-4 rounded-none max-w-2xl shadow-lg">
                <div className="flex items-center space-x-3.5">
                  <div className="p-2.5 bg-[#00AEEF]/10 border border-[#00AEEF] text-[#00AEEF]">
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-heading font-extrabold text-white uppercase text-sm sm:text-base tracking-wider">
                      INFORMED SPORT CERTIFIED // BATCH TESTED
                    </h3>
                    <p className="text-xs text-[#D6D6D6] font-mono mt-0.5">
                      Screened for over 250 WADA banned substances. 100% drug-tested compliance for professional competition.
                    </p>
                  </div>
                </div>
                <div className="hidden sm:flex items-center space-x-1.5 text-xs font-mono px-3 py-1.5 border border-[#2A2A2A] bg-[#0B0B0B] text-[#39B54A]">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>VERIFIED</span>
                </div>
              </div>

              {/* 3-Column Restored Rich Impact Supplement Breakdown Matrix */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl lg:max-w-3xl pt-1">
                
                {/* Col 1: Electrolyte Matrix */}
                <div className="p-4 sm:p-5 border border-[#2A2A2A] bg-[#111111] space-y-3 rounded-none hover:border-[#39B54A] transition-colors">
                  <div className="flex items-center space-x-2 pb-2 border-b border-[#2A2A2A]">
                    <Droplet className="w-4 h-4 text-[#39B54A]" />
                    <h4 className="font-heading font-bold text-xs sm:text-sm uppercase tracking-wider text-white">
                      ELECTROLYTES
                    </h4>
                  </div>
                  <ul className="space-y-1.5 text-xs font-mono text-[#D6D6D6]">
                    <li className="flex justify-between py-1 border-b border-[#2A2A2A]/40"><span>SODIUM</span><span className="text-white font-bold">1,000MG</span></li>
                    <li className="flex justify-between py-1 border-b border-[#2A2A2A]/40"><span>POTASSIUM</span><span className="text-white font-bold">400MG</span></li>
                    <li className="flex justify-between py-1 border-b border-[#2A2A2A]/40"><span>MAGNESIUM</span><span className="text-white font-bold">120MG</span></li>
                    <li className="flex justify-between py-1"><span>CALCIUM</span><span className="text-white font-bold">80MG</span></li>
                  </ul>
                  <p className="text-[11px] text-[#8A8A8A] font-sans leading-tight pt-1">
                    Optimized 2.5:1 Sodium-to-Potassium ratio to prevent intra-round cramping.
                  </p>
                </div>

                {/* Col 2: Amino Catalyst */}
                <div className="p-4 sm:p-5 border border-[#2A2A2A] bg-[#111111] space-y-3 rounded-none hover:border-[#007BFF] transition-colors">
                  <div className="flex items-center space-x-2 pb-2 border-b border-[#2A2A2A]">
                    <Atom className="w-4 h-4 text-[#007BFF]" />
                    <h4 className="font-heading font-bold text-xs sm:text-sm uppercase tracking-wider text-white">
                      AMINO CATALYST
                    </h4>
                  </div>
                  <ul className="space-y-1.5 text-xs font-mono text-[#D6D6D6]">
                    <li className="flex justify-between py-1 border-b border-[#2A2A2A]/40"><span>L-CITRULLINE</span><span className="text-white font-bold">2,000MG</span></li>
                    <li className="flex justify-between py-1 border-b border-[#2A2A2A]/40"><span>L-TAURINE</span><span className="text-white font-bold">1,500MG</span></li>
                    <li className="flex justify-between py-1 border-b border-[#2A2A2A]/40"><span>L-THEANINE</span><span className="text-white font-bold">150MG</span></li>
                    <li className="flex justify-between py-1"><span>COCONUT WATER</span><span className="text-white font-bold">500MG</span></li>
                  </ul>
                  <p className="text-[11px] text-[#8A8A8A] font-sans leading-tight pt-1">
                    Nitric oxide precursors to enhance oxygen delivery during intense sparring.
                  </p>
                </div>

                {/* Col 3: Pure Standard */}
                <div className="p-4 sm:p-5 border border-[#2A2A2A] bg-[#111111] space-y-3 rounded-none hover:border-[#00AEEF] transition-colors">
                  <div className="flex items-center space-x-2 pb-2 border-b border-[#2A2A2A]">
                    <Sparkles className="w-4 h-4 text-[#00AEEF]" />
                    <h4 className="font-heading font-bold text-xs sm:text-sm uppercase tracking-wider text-white">
                      PURE STANDARD
                    </h4>
                  </div>
                  <ul className="space-y-1.5 text-xs font-mono text-[#D6D6D6]">
                    <li className="flex justify-between py-1 border-b border-[#2A2A2A]/40"><span>TOTAL SUGARS</span><span className="text-[#39B54A] font-bold">0G</span></li>
                    <li className="flex justify-between py-1 border-b border-[#2A2A2A]/40"><span>CALORIES</span><span className="text-white font-bold">10 CAL</span></li>
                    <li className="flex justify-between py-1 border-b border-[#2A2A2A]/40"><span>FD&amp;C DYES</span><span className="text-[#39B54A] font-bold">NONE</span></li>
                    <li className="flex justify-between py-1"><span>PROPRIETARY BLENDS</span><span className="text-[#39B54A] font-bold">NONE</span></li>
                  </ul>
                  <p className="text-[11px] text-[#8A8A8A] font-sans leading-tight pt-1">
                    100% disclosed label with zero artificial dyes and zero sugar spikes.
                  </p>
                </div>

              </div>
            </div>
          </div>

          {/* SECTION 2: FLAVORS & SHOP (Enters Bottom-Right AFTER Section 1 Retires) */}
          <div
            ref={section2Ref}
            className="absolute inset-0 w-full h-full flex flex-col justify-center items-start opacity-0 pointer-events-none"
          >
            <div className="pointer-events-auto">
              <FlavorShowcase onFlavorHover={setActiveFlavor} customBadge="LAUNCH FLAVORS" />
            </div>
          </div>

        </div>

        {/* 6. PERMANENT FIXED BOTTOM FOOTER CUE / LEGAL CROSS-FADE */}
        <footer className="w-full flex items-center justify-between text-xs font-mono text-[#8A8A8A] uppercase tracking-widest pt-4 border-t border-[#2A2A2A]/50 z-30">
          {activeRoundText === '02 / 02' ? (
            <div className="flex items-center space-x-3 text-xs text-[#8A8A8A]">
              <a href="/legal/terms" target="_blank" className="hover:text-[#00AEEF] transition-colors">TERMS</a>
              <span className="text-[#333]">//</span>
              <a href="/legal/privacy" target="_blank" className="hover:text-[#00AEEF] transition-colors">PRIVACY</a>
              <span className="text-[#333]">//</span>
              <a href="/legal/refunds" target="_blank" className="hover:text-[#00AEEF] transition-colors">REFUNDS</a>
              <span className="text-[#333]">//</span>
              <a href="/legal/shipping" target="_blank" className="hover:text-[#00AEEF] transition-colors">SHIPPING</a>
            </div>
          ) : (
            <span>
              NEXT ROUND <span className="text-[#333]">//</span>{' '}
              <span className="text-white font-bold">FLAVORS</span>
            </span>
          )}
          <span className="text-[#00AEEF]">↓ {activeRoundText}</span>
        </footer>
      </div>
    </main>
  );
}
