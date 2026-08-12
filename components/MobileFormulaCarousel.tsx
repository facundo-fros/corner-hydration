'use client';

import React, { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ShoppingBag, ShieldCheck, Atom, Droplets, ArrowRight, CheckCircle2 } from 'lucide-react';
import ThreeCanvasWrapper from '@/components/ThreeCanvasWrapper';
import { useCartStore } from '@/lib/store/cartStore';

interface MobileFormulaCarouselProps {
  activeFlavor: 'watermelon' | 'blue-raspberry';
  setActiveFlavor: (flavor: 'watermelon' | 'blue-raspberry') => void;
}

export default function MobileFormulaCarousel({
  activeFlavor,
  setActiveFlavor,
}: MobileFormulaCarouselProps) {
  const [mobileRound, setMobileRound] = useState<number>(1);
  const [activeFormulaTab, setActiveFormulaTab] = useState<'electrolytes' | 'amino' | 'pure'>('electrolytes');
  const [isTransitioning, setIsTransitioning] = useState<boolean>(false);

  const touchStartY = useRef<number>(0);
  const isCooldown = useRef<boolean>(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const { openCart, getItemCount, addItem } = useCartStore();
  const itemCount = getItemCount();

  // Prevent mobile Chrome pull-to-refresh gesture when swiping down
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const preventPullToRefresh = (e: TouchEvent) => {
      if (e.cancelable) {
        e.preventDefault();
      }
    };

    el.addEventListener('touchmove', preventPullToRefresh, { passive: false });
    return () => {
      el.removeEventListener('touchmove', preventPullToRefresh);
    };
  }, []);

  const handleRoundChange = (targetRound: number) => {
    if (targetRound === mobileRound || isTransitioning || isCooldown.current) return;
    isCooldown.current = true;
    setIsTransitioning(true);
    setMobileRound(targetRound);

    setTimeout(() => {
      setIsTransitioning(false);
    }, 250);

    setTimeout(() => {
      isCooldown.current = false;
    }, 500);
  };

  // Touch Gesture Listeners (Swiping UP -> Next Round, Swiping DOWN -> Previous Round)
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartY.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    const deltaY = touchStartY.current - e.changedTouches[0].clientY;
    if (Math.abs(deltaY) > 35) {
      if (deltaY > 0 && mobileRound < 2) {
        handleRoundChange(mobileRound + 1);
      } else if (deltaY < 0 && mobileRound > 1) {
        handleRoundChange(mobileRound - 1);
      }
    }
  };

  // Wheel Listener for trackpads
  const handleWheel = (e: React.WheelEvent) => {
    if (Math.abs(e.deltaY) > 20) {
      if (e.deltaY > 0 && mobileRound < 2) {
        handleRoundChange(mobileRound + 1);
      } else if (e.deltaY < 0 && mobileRound > 1) {
        handleRoundChange(mobileRound - 1);
      }
    }
  };

  // 3D Canister Transform state for Formula (2 Rounds)
  const get3DTransform = () => {
    const FIXED_Y = -0.3;
    const ENLARGED_SCALE = 0.9;
    switch (mobileRound) {
      case 2: // Flavors & Shop - Full 360-degree rotation spin
        return {
          position: [0, FIXED_Y, 0] as [number, number, number],
          rotation: [0.02, Math.PI * 4.5, 0] as [number, number, number],
          scale: ENLARGED_SCALE,
        };
      case 1:
      default: // Formula Breakdown - 100% Front-facing
        return {
          position: [0, FIXED_Y, 0] as [number, number, number],
          rotation: [0.02, Math.PI * 2.5, 0] as [number, number, number],
          scale: ENLARGED_SCALE,
        };
    }
  };

  const currentTransform = get3DTransform();

  return (
    <div
      ref={containerRef}
      className="block md:hidden relative w-full h-screen overflow-hidden bg-[#0B0B0B] text-[#D6D6D6] selection:bg-[#00AEEF] selection:text-[#0B0B0B] touch-none overscroll-none"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onWheel={handleWheel}
    >
      <div className="relative w-full h-full p-4 flex flex-col justify-between">
        
        {/* 1. COMPACT MOBILE HEADER */}
        <header className="w-full flex items-center justify-between z-40 pb-2 border-b border-[#2A2A2A]">
          <Link href="/v2">
            <Image
              src="/logo-corner-transparent.png"
              alt="CORNER™ Logo"
              width={260}
              height={80}
              className="h-16 w-auto object-contain"
              priority
            />
          </Link>

          <div className="flex items-center gap-2">
            <button
              onClick={() => handleRoundChange(1)}
              className={`px-3 py-1.5 bg-[#141414] border border-[#2A2A2A] text-xs font-mono font-bold uppercase tracking-wider ${
                mobileRound === 1 ? 'text-[#00AEEF] border-[#00AEEF]' : 'text-[#D6D6D6]'
              }`}
            >
              FORMULA
            </button>

            <button
              onClick={() => handleRoundChange(2)}
              className={`px-3 py-1.5 bg-[#141414] border border-[#2A2A2A] text-xs font-mono font-bold uppercase tracking-wider ${
                mobileRound === 2 ? 'text-[#00AEEF] border-[#00AEEF]' : 'text-[#00AEEF]'
              }`}
            >
              SHOP
            </button>

            <button
              onClick={openCart}
              className="relative p-2 bg-[#141414] border border-[#2A2A2A] text-white flex items-center justify-center"
              aria-label="Open cart"
            >
              <ShoppingBag className="w-5 h-5 text-white" />
              {itemCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-[#00AEEF] text-black font-mono font-black text-[10px] w-4.5 h-4.5 flex items-center justify-center">
                  {itemCount}
                </span>
              )}
            </button>
          </div>
        </header>

        {/* 2. 2 CORNER SATELLITE SQUARES (RD 1 & RD 2) */}
        <button
          onClick={() => handleRoundChange(1)}
          className={`absolute top-[96px] left-4 z-40 px-2.5 py-1 text-[11px] font-mono font-bold uppercase tracking-widest border transition-all ${
            mobileRound === 1
              ? 'border-[#00AEEF] bg-[#00AEEF]/20 text-[#00AEEF] shadow-[0_0_12px_rgba(0,174,239,0.4)]'
              : 'border-[#2A2A2A] bg-[#121212]/85 text-[#8A8A8A]'
          }`}
        >
          RD 1
        </button>

        <button
          onClick={() => handleRoundChange(2)}
          className={`absolute top-[96px] right-4 z-40 px-2.5 py-1 text-[11px] font-mono font-bold uppercase tracking-widest border transition-all ${
            mobileRound === 2
              ? 'border-[#00AEEF] bg-[#00AEEF]/20 text-[#00AEEF] shadow-[0_0_12px_rgba(0,174,239,0.4)]'
              : 'border-[#2A2A2A] bg-[#121212]/85 text-[#8A8A8A]'
          }`}
        >
          RD 2
        </button>

        {/* 3. CENTERED ENLARGED 3D CANISTER CANVAS */}
        <div className="absolute top-20 left-0 right-0 h-[42vh] z-10 pointer-events-none flex items-center justify-center">
          <ThreeCanvasWrapper
            position={currentTransform.position}
            rotation={currentTransform.rotation}
            scale={currentTransform.scale}
            activeFlavor={activeFlavor}
          />
        </div>

        {/* 4. DYNAMIC AMBIENT GLOW */}
        <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
          <div
            className="absolute top-[25%] left-[50%] -translate-x-1/2 w-[400px] h-[400px] rounded-full filter blur-[100px] opacity-25"
            style={{
              backgroundColor: activeFlavor === 'watermelon' ? '#39B54A' : '#007BFF',
            }}
          />
        </div>

        {/* 5. ACTIVE CARD OVERLAY (Lower Third Display) */}
        <div className="relative z-30 w-full flex-1 flex flex-col justify-end pb-20">
          <div
            className={`w-full p-2 bg-transparent border-0 rounded-none transition-all duration-300 ${
              isTransitioning ? 'scale-95 opacity-0 translate-y-4' : 'scale-100 opacity-100 translate-y-0'
            }`}
          >
            {/* ROUND 1: THE CLINICAL FORMULA (Matching Desktop 100% with 3-Tab Selector) */}
            {mobileRound === 1 && (
              <div className="space-y-3 text-left">
                <div className="inline-flex items-center gap-2 px-3 py-1 border border-[#2A2A2A] text-xs font-mono uppercase tracking-widest text-[#00AEEF] bg-[#0B0B0B]">
                  <Atom className="w-3.5 h-3.5" />
                  <span>FULL TRANSPARENCY DISCLOSURE</span>
                </div>

                <h1 className="text-3xl sm:text-4xl font-black text-white uppercase leading-none font-heading tracking-tight">
                  THE CLINICAL <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00AEEF] to-[#007BFF]">
                    FORMULA
                  </span>
                </h1>

                <p className="text-sm sm:text-base text-[#D6D6D6] leading-relaxed font-sans font-normal">
                  Engineered specifically for high-intensity combat sports and elite athletics. Every milligram is fully disclosed with zero proprietary blend secrecy.
                </p>

                {/* Informed Sport Trust Banner */}
                <div className="p-2.5 border border-[#2A2A2A] bg-[#121212] flex items-center justify-between gap-2 text-xs">
                  <div className="flex items-center space-x-2">
                    <ShieldCheck className="w-4 h-4 text-[#39B54A] shrink-0" />
                    <span className="font-bold text-white font-mono text-[11px]">INFORMED SPORT CERTIFIED</span>
                  </div>
                  <span className="text-[9px] font-mono px-2 py-0.5 border border-[#2A2A2A] bg-[#0B0B0B] text-[#39B54A] font-bold">
                    ✓ VERIFIED
                  </span>
                </div>

                {/* Interactive 3-Tab Selector */}
                <div className="grid grid-cols-3 gap-1.5 pt-0.5 text-[10px] font-mono">
                  <button
                    onClick={() => setActiveFormulaTab('electrolytes')}
                    className={`py-2 px-1 border text-center font-bold uppercase transition-all ${
                      activeFormulaTab === 'electrolytes'
                        ? 'border-[#00AEEF] bg-[#00AEEF]/20 text-[#00AEEF]'
                        : 'border-[#2A2A2A] bg-[#0B0B0B] text-[#8A8A8A]'
                    }`}
                  >
                    ELECTROLYTES
                  </button>

                  <button
                    onClick={() => setActiveFormulaTab('amino')}
                    className={`py-2 px-1 border text-center font-bold uppercase transition-all ${
                      activeFormulaTab === 'amino'
                        ? 'border-[#00AEEF] bg-[#00AEEF]/20 text-[#00AEEF]'
                        : 'border-[#2A2A2A] bg-[#0B0B0B] text-[#8A8A8A]'
                    }`}
                  >
                    AMINO CATALYST
                  </button>

                  <button
                    onClick={() => setActiveFormulaTab('pure')}
                    className={`py-2 px-1 border text-center font-bold uppercase transition-all ${
                      activeFormulaTab === 'pure'
                        ? 'border-[#00AEEF] bg-[#00AEEF]/20 text-[#00AEEF]'
                        : 'border-[#2A2A2A] bg-[#0B0B0B] text-[#8A8A8A]'
                    }`}
                  >
                    PURE STANDARD
                  </button>
                </div>

                {/* Active Tab Full Breakdown Card */}
                {activeFormulaTab === 'electrolytes' && (
                  <div key="tab-electrolytes" className="p-3 border border-[#2A2A2A] bg-[#0B0B0B]/90 space-y-2 rounded-none">
                    <div className="flex items-center space-x-2 border-b border-[#2A2A2A] pb-1.5">
                      <Droplets className="w-4 h-4 text-[#00AEEF]" />
                      <span className="font-bold text-white text-xs font-mono">ELECTROLYTE MATRIX</span>
                    </div>
                    <ul className="space-y-1 text-xs font-mono text-[#D6D6D6]">
                      <li className="flex justify-between py-0.5 border-b border-[#2A2A2A]/40"><span>SODIUM</span><span className="text-white font-bold">1,000MG</span></li>
                      <li className="flex justify-between py-0.5 border-b border-[#2A2A2A]/40"><span>POTASSIUM</span><span className="text-white font-bold">400MG</span></li>
                      <li className="flex justify-between py-0.5 border-b border-[#2A2A2A]/40"><span>MAGNESIUM</span><span className="text-white font-bold">120MG</span></li>
                      <li className="flex justify-between py-0.5"><span>CALCIUM</span><span className="text-white font-bold">80MG</span></li>
                    </ul>
                    <p className="text-[10px] font-mono text-[#8A8A8A] pt-1">
                      Optimized 2.5:1 Sodium to Potassium ratio to prevent intra-round cramping.
                    </p>
                  </div>
                )}

                {activeFormulaTab === 'amino' && (
                  <div key="tab-amino" className="p-3 border border-[#2A2A2A] bg-[#0B0B0B]/90 space-y-2 rounded-none">
                    <div className="flex items-center space-x-2 border-b border-[#2A2A2A] pb-1.5">
                      <Atom className="w-4 h-4 text-[#00AEEF]" />
                      <span className="font-bold text-white text-xs font-mono">AMINO CATALYST &amp; NOOTROPICS</span>
                    </div>
                    <ul className="space-y-1 text-xs font-mono text-[#D6D6D6]">
                      <li className="flex justify-between py-0.5 border-b border-[#2A2A2A]/40"><span>L-CITRULLINE</span><span className="text-white font-bold">2,000MG</span></li>
                      <li className="flex justify-between py-0.5 border-b border-[#2A2A2A]/40"><span>L-TAURINE</span><span className="text-white font-bold">1,500MG</span></li>
                      <li className="flex justify-between py-0.5 border-b border-[#2A2A2A]/40"><span>L-THEANINE</span><span className="text-white font-bold">150MG</span></li>
                      <li className="flex justify-between py-0.5"><span>COCONUT WATER</span><span className="text-white font-bold">500MG</span></li>
                    </ul>
                    <p className="text-[10px] font-mono text-[#8A8A8A] pt-1">
                      Nitric oxide precursors to enhance oxygen delivery during intense sparring.
                    </p>
                  </div>
                )}

                {activeFormulaTab === 'pure' && (
                  <div key="tab-pure" className="p-3 border border-[#2A2A2A] bg-[#0B0B0B]/90 space-y-2 rounded-none">
                    <div className="flex items-center space-x-2 border-b border-[#2A2A2A] pb-1.5">
                      <ShieldCheck className="w-4 h-4 text-[#00AEEF]" />
                      <span className="font-bold text-white text-xs font-mono">PURE STANDARD PURITY</span>
                    </div>
                    <ul className="space-y-1 text-xs font-mono text-[#D6D6D6]">
                      <li className="flex justify-between py-0.5 border-b border-[#2A2A2A]/40"><span>TOTAL SUGARS</span><span className="text-white font-bold">0G</span></li>
                      <li className="flex justify-between py-0.5 border-b border-[#2A2A2A]/40"><span>CALORIES</span><span className="text-white font-bold">10 CAL</span></li>
                      <li className="flex justify-between py-0.5 border-b border-[#2A2A2A]/40"><span>FD&amp;C DYES</span><span className="text-white font-bold">NONE</span></li>
                      <li className="flex justify-between py-0.5"><span>PROPRIETARY BLENDS</span><span className="text-white font-bold">NONE</span></li>
                    </ul>
                    <p className="text-[10px] font-mono text-[#8A8A8A] pt-1">
                      100% disclosed label with zero artificial dyes and zero sugar spikes.
                    </p>
                  </div>
                )}

                <button
                  onClick={() => handleRoundChange(2)}
                  className="w-full py-3 bg-[#00AEEF] hover:bg-[#0093C7] text-black font-sans font-black text-xs sm:text-sm uppercase tracking-widest flex items-center justify-center space-x-2 shadow-[0_0_15px_rgba(0,174,239,0.3)]"
                >
                  <span>EXPLORE LAUNCH FLAVORS</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}

            {/* ROUND 2: FLAVORS & SHOP */}
            {mobileRound === 2 && (
              <div className="space-y-3 text-left">
                <div className="inline-flex items-center gap-2 px-3 py-1 border border-[#2A2A2A] text-xs font-mono uppercase tracking-widest text-[#00AEEF] bg-[#0B0B0B]">
                  <span>RD 2</span>
                  <span className="text-[#8A8A8A]">//</span>
                  <span>FLAVOR PROFILE</span>
                </div>

                <h2 className="text-2xl sm:text-3xl font-black text-white uppercase leading-tight font-heading tracking-tight">
                  DYNAMIC <span className="text-[#00AEEF]">LAUNCH FLAVORS</span>
                </h2>

                {/* Flavor Selector Tabs */}
                <div className="grid grid-cols-2 gap-2 pt-1">
                  <button
                    onClick={() => setActiveFlavor('watermelon')}
                    className={`py-2 px-3 border text-center rounded-none font-bold text-xs sm:text-sm font-mono tracking-wider transition-all ${
                      activeFlavor === 'watermelon'
                        ? 'border-[#39B54A] bg-[#39B54A]/20 text-[#39B54A] shadow-[0_0_10px_rgba(57,181,74,0.3)]'
                        : 'border-[#2A2A2A] bg-[#0B0B0B] text-[#8A8A8A]'
                    }`}
                  >
                    WATERMELON &amp; MINT
                  </button>

                  <button
                    onClick={() => setActiveFlavor('blue-raspberry')}
                    className={`py-2 px-3 border text-center rounded-none font-bold text-xs sm:text-sm font-mono tracking-wider transition-all ${
                      activeFlavor === 'blue-raspberry'
                        ? 'border-[#007BFF] bg-[#007BFF]/20 text-[#007BFF] shadow-[0_0_10px_rgba(0,123,255,0.3)]'
                        : 'border-[#2A2A2A] bg-[#0B0B0B] text-[#8A8A8A]'
                    }`}
                  >
                    BLUE RASPBERRY
                  </button>
                </div>

                {/* Active Flavor Full Card Content */}
                {activeFlavor === 'watermelon' ? (
                  <div key="flavor-watermelon" className="p-3.5 border border-[#39B54A]/40 bg-[#0B0B0B]/90 space-y-2.5 rounded-none text-left">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono text-[#39B54A] tracking-widest font-bold">
                        CRISP. REFRESHING. CLINICAL.
                      </span>
                      <span className="text-[10px] font-mono text-[#8A8A8A] border border-[#2A2A2A] px-1.5 py-0.5">
                        LAUNCH EDITION
                      </span>
                    </div>
                    <p className="text-sm sm:text-base text-[#D6D6D6] leading-relaxed font-sans font-normal">
                      Infused with cold-pressed natural watermelon extract and crisp peppermint leaves. Delivers explosive hydration with zero artificial sweetener aftertaste.
                    </p>
                    <div className="flex flex-wrap gap-1.5 pt-1 text-[11px] font-mono">
                      <span className="px-2 py-0.5 border border-[#2A2A2A] bg-[#141414] text-white">✓ 100% Real Fruit Electrolytes</span>
                      <span className="px-2 py-0.5 border border-[#2A2A2A] bg-[#141414] text-white">✓ Zero Sugar</span>
                      <span className="px-2 py-0.5 border border-[#2A2A2A] bg-[#141414] text-white">✓ Organic Mint Extract</span>
                    </div>
                  </div>
                ) : (
                  <div key="flavor-blue-raspberry" className="p-3.5 border border-[#007BFF]/40 bg-[#0B0B0B]/90 space-y-2.5 rounded-none text-left">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono text-[#007BFF] tracking-widest font-bold">
                        ELECTRIFYING. SMOOTH. TARGETED.
                      </span>
                      <span className="text-[10px] font-mono text-[#8A8A8A] border border-[#2A2A2A] px-1.5 py-0.5">
                        LAUNCH EDITION
                      </span>
                    </div>
                    <p className="text-sm sm:text-base text-[#D6D6D6] leading-relaxed font-sans font-normal">
                      A sharp, tart blue raspberry blend formulated with essential amino acids and organic caffeine from green coffee beans for sustained peak focus.
                    </p>
                    <div className="flex flex-wrap gap-1.5 pt-1 text-[11px] font-mono">
                      <span className="px-2 py-0.5 border border-[#2A2A2A] bg-[#141414] text-white">✓ Bio Available Magnesium</span>
                      <span className="px-2 py-0.5 border border-[#2A2A2A] bg-[#141414] text-white">✓ L-Theanine Nootropic</span>
                      <span className="px-2 py-0.5 border border-[#2A2A2A] bg-[#141414] text-white">✓ Natural Berry Extract</span>
                    </div>
                  </div>
                )}

                <button
                  onClick={() => {
                    addItem({
                      id: activeFlavor,
                      name: activeFlavor === 'watermelon' ? 'Watermelon & Mint' : 'Blue Raspberry',
                      flavor: activeFlavor === 'watermelon' ? 'Watermelon & Mint' : 'Blue Raspberry',
                      priceCents: 4500,
                    });
                    openCart();
                  }}
                  className="w-full py-3 bg-[#00AEEF] hover:bg-[#0093C7] text-black font-sans font-black text-xs sm:text-sm uppercase tracking-widest flex items-center justify-center space-x-2 shadow-[0_0_15px_rgba(0,174,239,0.3)]"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>ADD TO CART // £45.00</span>
                </button>
              </div>
            )}
          </div>
        </div>

        {/* 6. COMPACT MOBILE FOOTER WITH NEXT ROUND PROMPTS & LEGAL CROSS-FADE */}
        <footer className="w-full flex items-center justify-between text-[11px] font-mono text-[#8A8A8A] uppercase tracking-widest pt-2 border-t border-[#2A2A2A]/50 z-40">
          {mobileRound === 2 ? (
            <div className="flex items-center space-x-2 text-[10px] text-[#8A8A8A]">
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
              NEXT ROUND <span className="text-[#333]">//</span> <span className="text-white font-bold">FLAVORS</span>
            </span>
          )}
          <span className="text-[#00AEEF]">0{mobileRound} / 02</span>
        </footer>
      </div>
    </div>
  );
}
