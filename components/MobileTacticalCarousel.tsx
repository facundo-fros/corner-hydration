'use client';

import React, { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ShoppingBag, ShieldCheck, Atom, Droplets, Sparkles, CheckCircle2, ArrowRight } from 'lucide-react';
import ThreeCanvasWrapper from '@/components/ThreeCanvasWrapper';
import { useCartStore } from '@/lib/store/cartStore';

interface MobileTacticalCarouselProps {
  activeFlavor: 'watermelon' | 'blue-raspberry';
  setActiveFlavor: (flavor: 'watermelon' | 'blue-raspberry') => void;
}

export default function MobileTacticalCarousel({
  activeFlavor,
  setActiveFlavor,
}: MobileTacticalCarouselProps) {
  const [mobileRound, setMobileRound] = useState<number>(1);
  const [isTransitioning, setIsTransitioning] = useState<boolean>(false);
  const [email, setEmail] = useState('');
  const [newsletterStatus, setNewsletterStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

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
      if (deltaY > 0 && mobileRound < 4) {
        handleRoundChange(mobileRound + 1);
      } else if (deltaY < 0 && mobileRound > 1) {
        handleRoundChange(mobileRound - 1);
      }
    }
  };

  // Wheel Listener for Desktop/Tablet trackpads on small screens
  const handleWheel = (e: React.WheelEvent) => {
    if (Math.abs(e.deltaY) > 20) {
      if (e.deltaY > 0 && mobileRound < 4) {
        handleRoundChange(mobileRound + 1);
      } else if (e.deltaY < 0 && mobileRound > 1) {
        handleRoundChange(mobileRound - 1);
      }
    }
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setNewsletterStatus('submitting');
    setTimeout(() => setNewsletterStatus('success'), 600);
  };

  // 3D Canister Transform state per round — Enlarged Scale 0.54
  const get3DTransform = () => {
    const FIXED_Y = -0.3;
    const ENLARGED_SCALE = 0.9; // 28% larger 3D Canister model on mobile
    switch (mobileRound) {
      case 2: // Clinical Science - Back Panel Facts
        return {
          position: [0, FIXED_Y, 0] as [number, number, number],
          rotation: [0.02, Math.PI * 1.5, 0] as [number, number, number],
          scale: ENLARGED_SCALE,
        };
      case 3: // Flavors - 100% Front-Facing
        return {
          position: [0, FIXED_Y, 0] as [number, number, number],
          rotation: [0.02, Math.PI * 2.5, 0] as [number, number, number],
          scale: ENLARGED_SCALE,
        };
      case 4: // Early Access - Full 360-degree Rotation Spin from Round 3
        return {
          position: [0, FIXED_Y, 0] as [number, number, number],
          rotation: [0.02, Math.PI * 4.5, 0] as [number, number, number],
          scale: ENLARGED_SCALE,
        };
      case 1:
      default: // Hero - Front Face
        return {
          position: [0, FIXED_Y, 0] as [number, number, number],
          rotation: [0.02, Math.PI * 2.5 - 0.40, 0] as [number, number, number],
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
            <Link
              href="/formula"
              className="px-3 py-1.5 bg-[#141414] border border-[#2A2A2A] text-xs font-mono font-bold uppercase tracking-wider text-[#D6D6D6]"
            >
              FORMULA
            </Link>

            <button
              onClick={() => handleRoundChange(3)}
              className="px-3 py-1.5 bg-[#141414] border border-[#2A2A2A] text-xs font-mono font-bold uppercase tracking-wider text-[#00AEEF]"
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

        {/* 2. 4 CORNER SATELLITE SQUARES (Below Header Border & Above Bottom Line) */}
        <button
          onClick={() => handleRoundChange(1)}
          className={`absolute top-[96px] left-4 z-40 px-2.5 py-1 text-[11px] font-mono font-bold uppercase tracking-widest border transition-all ${mobileRound === 1
            ? 'border-[#00AEEF] bg-[#00AEEF]/20 text-[#00AEEF] shadow-[0_0_12px_rgba(0,174,239,0.4)]'
            : 'border-[#2A2A2A] bg-[#121212]/85 text-[#8A8A8A]'
            }`}
        >
          RD 1
        </button>

        <button
          onClick={() => handleRoundChange(2)}
          className={`absolute top-[96px] right-4 z-40 px-2.5 py-1 text-[11px] font-mono font-bold uppercase tracking-widest border transition-all ${mobileRound === 2
            ? 'border-[#00AEEF] bg-[#00AEEF]/20 text-[#00AEEF] shadow-[0_0_12px_rgba(0,174,239,0.4)]'
            : 'border-[#2A2A2A] bg-[#121212]/85 text-[#8A8A8A]'
            }`}
        >
          RD 2
        </button>

        <button
          onClick={() => handleRoundChange(3)}
          className={`absolute bottom-[48px] left-4 z-40 px-2.5 py-1 text-[11px] font-mono font-bold uppercase tracking-widest border transition-all ${mobileRound === 3
            ? 'border-[#00AEEF] bg-[#00AEEF]/20 text-[#00AEEF] shadow-[0_0_12px_rgba(0,174,239,0.4)]'
            : 'border-[#2A2A2A] bg-[#121212]/85 text-[#8A8A8A]'
            }`}
        >
          RD 3
        </button>

        <button
          onClick={() => handleRoundChange(4)}
          className={`absolute bottom-[48px] right-4 z-40 px-2.5 py-1 text-[11px] font-mono font-bold uppercase tracking-widest border transition-all ${mobileRound === 4
            ? 'border-[#00AEEF] bg-[#00AEEF]/20 text-[#00AEEF] shadow-[0_0_12px_rgba(0,174,239,0.4)]'
            : 'border-[#2A2A2A] bg-[#121212]/85 text-[#8A8A8A]'
            }`}
        >
          RD 4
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

        {/* 5. ENLARGED ACTIVE CARD OVERLAY (Lower Third Display) */}
        <div className="relative z-30 w-full flex-1 flex flex-col justify-end pb-20">
          <div
            className={`w-full p-2 bg-transparent border-0 rounded-none transition-all duration-300 ${isTransitioning ? 'scale-95 opacity-0 translate-y-4' : 'scale-100 opacity-100 translate-y-0'
              }`}
          >
            {/* ROUND 1: HERO (Restored Desktop Impact Typography & Dual CTAs) */}
            {mobileRound === 1 && (
              <div className="space-y-3.5 text-left">
                <div className="inline-flex items-center gap-2 px-3 py-1 border border-[#2A2A2A] text-xs font-mono uppercase tracking-widest text-[#00AEEF] bg-[#0B0B0B]">
                  <span>RD 1</span>
                  <span className="text-[#8A8A8A]">//</span>
                  <span>PERFORMANCE HYDRATION</span>
                </div>

                <h1 className="text-3xl sm:text-4xl font-black text-white uppercase leading-none font-heading tracking-tight">
                  BUILT BETWEEN <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-[#D6D6D6] to-[#00AEEF]">
                    ROUNDS
                  </span>
                </h1>

                <p className="text-sm sm:text-base text-[#D6D6D6] leading-relaxed font-sans font-normal">
                  Zero sugar. 100% science-backed electrolytes and nootropics engineered for rapid rehydration under high-intensity combat &amp; athletic output.
                </p>

                <div className="grid grid-cols-2 gap-2.5 pt-1">
                  <button
                    onClick={() => handleRoundChange(4)}
                    className="py-3 bg-[#00AEEF] hover:bg-[#0093C7] text-[#0B0B0B] font-bold text-xs sm:text-sm uppercase tracking-wider rounded-none text-center shadow-[0_0_15px_rgba(0,174,239,0.3)]"
                  >
                    GET EARLY ACCESS
                  </button>
                  <Link
                    href="/formula"
                    className="py-3 bg-transparent border border-white text-white font-bold text-xs sm:text-sm uppercase tracking-wider rounded-none text-center flex items-center justify-center gap-1.5"
                  >
                    <span>EXPLORE SCIENCE</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            )}

            {/* ROUND 2: CLINICAL SCIENCE (Restored Desktop Impact Copy & Cards) */}
            {mobileRound === 2 && (
              <div className="space-y-3.5 text-left">
                <div className="inline-flex items-center gap-2 px-3 py-1 border border-[#2A2A2A] text-xs font-mono uppercase tracking-widest text-[#00AEEF] bg-[#0B0B0B]">
                  <span>RD 2</span>
                  <span className="text-[#8A8A8A]">//</span>
                  <span>CLINICAL SCIENCE</span>
                </div>

                <h2 className="text-2xl sm:text-3xl font-black text-white uppercase leading-tight font-heading tracking-tight">
                  FORMULATED FOR <br />
                  <span className="text-[#00AEEF]">MAXIMUM RETENTION</span>
                </h2>

                <p className="text-sm sm:text-base text-[#D6D6D6] leading-relaxed font-sans font-normal">
                  Clinically dosed to deliver measurable physiological advantages when body temperature and exertion reach extreme limits.
                </p>

                {/* 3 Expanded Feature Highlights */}
                <div className="space-y-2 pt-1 text-xs">
                  <div className="p-2.5 border border-[#2A2A2A] bg-[#0B0B0B] flex items-center space-x-2.5">
                    <Droplets className="w-5 h-5 text-[#00AEEF] shrink-0" />
                    <div>
                      <span className="font-bold text-white block text-xs sm:text-sm">PRECISION HYDRATION</span>
                      <span className="text-xs text-[#8A8A8A]">Hypotonic osmolarity for rapid fluid absorption.</span>
                    </div>
                  </div>

                  <div className="p-2.5 border border-[#2A2A2A] bg-[#0B0B0B] flex items-center space-x-2.5">
                    <Atom className="w-5 h-5 text-[#39B54A] shrink-0" />
                    <div>
                      <span className="font-bold text-white block text-xs sm:text-sm">OPTIMAL ELECTROLYTES (1,000mg Na)</span>
                      <span className="text-xs text-[#8A8A8A]">Sodium, Potassium &amp; Magnesium to eliminate cramps.</span>
                    </div>
                  </div>

                  <div className="p-2.5 border border-[#2A2A2A] bg-[#0B0B0B] flex items-center space-x-2.5">
                    <ShieldCheck className="w-5 h-5 text-[#007BFF] shrink-0" />
                    <div>
                      <span className="font-bold text-white block text-xs sm:text-sm">PERFORMANCE RECOVERY (100% WADA)</span>
                      <span className="text-xs text-[#8A8A8A]">L-Theanine &amp; Taurine for inter-round defense.</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* ROUND 3: FLAVORS (100% Full Desktop Flavor Details) */}
            {mobileRound === 3 && (
              <div className="space-y-3 text-left">
                <div className="inline-flex items-center gap-2 px-3 py-1 border border-[#2A2A2A] text-xs font-mono uppercase tracking-widest text-[#00AEEF] bg-[#0B0B0B]">
                  <span>RD 3</span>
                  <span className="text-[#8A8A8A]">//</span>
                  <span>FLAVOR PROFILE</span>
                </div>

                <h2 className="text-2xl sm:text-3xl font-black text-white uppercase leading-tight font-heading tracking-tight">
                  DYNAMIC <span className="text-[#00AEEF]">LAUNCH FLAVORS</span>
                </h2>

                {/* Flavor Selector Tabs (Clean, without FLAVOR 01/02 tags) */}
                <div className="grid grid-cols-2 gap-2 pt-1">
                  <button
                    onClick={() => setActiveFlavor('watermelon')}
                    className={`py-2 px-3 border text-center rounded-none font-bold text-xs sm:text-sm font-mono tracking-wider transition-all ${activeFlavor === 'watermelon'
                      ? 'border-[#39B54A] bg-[#39B54A]/20 text-[#39B54A] shadow-[0_0_10px_rgba(57,181,74,0.3)]'
                      : 'border-[#2A2A2A] bg-[#0B0B0B] text-[#8A8A8A]'
                      }`}
                  >
                    WATERMELON &amp; MINT
                  </button>

                  <button
                    onClick={() => setActiveFlavor('blue-raspberry')}
                    className={`py-2 px-3 border text-center rounded-none font-bold text-xs sm:text-sm font-mono tracking-wider transition-all ${activeFlavor === 'blue-raspberry'
                      ? 'border-[#007BFF] bg-[#007BFF]/20 text-[#007BFF] shadow-[0_0_10px_rgba(0,123,255,0.3)]'
                      : 'border-[#2A2A2A] bg-[#0B0B0B] text-[#8A8A8A]'
                      }`}
                  >
                    BLUE RASPBERRY
                  </button>
                </div>

                {/* Active Flavor Full Card Content */}
                {activeFlavor === 'watermelon' ? (
                  <div className="p-3.5 border border-[#39B54A]/40 bg-[#0B0B0B]/90 space-y-2.5 rounded-none text-left">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono text-[#39B54A] tracking-widest font-bold">
                        CRISP. REFRESHING. CLINICAL.
                      </span>
                      <span className="text-[10px] font-mono text-[#8A8A8A] border border-[#2A2A2A] px-1.5 py-0.5">
                        LAUNCH EDITION
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-[#D6D6D6] leading-relaxed font-sans font-normal">
                      Infused with cold-pressed natural watermelon extract and crisp peppermint leaves. Delivers explosive hydration with zero artificial sweetener aftertaste.
                    </p>
                    <div className="flex flex-wrap gap-1.5 pt-1 text-[11px] font-mono">
                      <span className="px-2 py-0.5 border border-[#2A2A2A] bg-[#141414] text-white">✓ 100% Real Fruit Electrolytes</span>
                      <span className="px-2 py-0.5 border border-[#2A2A2A] bg-[#141414] text-white">✓ Zero Sugar</span>
                      <span className="px-2 py-0.5 border border-[#2A2A2A] bg-[#141414] text-white">✓ Organic Mint Extract</span>
                    </div>
                  </div>
                ) : (
                  <div className="p-3.5 border border-[#007BFF]/40 bg-[#0B0B0B]/90 space-y-2.5 rounded-none text-left">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono text-[#007BFF] tracking-widest font-bold">
                        ELECTRIFYING. SMOOTH. TARGETED.
                      </span>
                      <span className="text-[10px] font-mono text-[#8A8A8A] border border-[#2A2A2A] px-1.5 py-0.5">
                        LAUNCH EDITION
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-[#D6D6D6] leading-relaxed font-sans font-normal">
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

            {/* ROUND 4: EARLY ACCESS NEWSLETTER (Restored Desktop Impact Form) */}
            {mobileRound === 4 && (
              <div className="space-y-3.5 text-left">
                <div className="inline-flex items-center gap-2 px-3 py-1 border border-[#2A2A2A] text-xs font-mono uppercase tracking-widest text-[#00AEEF] bg-[#0B0B0B]">
                  <span>RD 4</span>
                  <span className="text-[#8A8A8A]">//</span>
                  <span>EARLY ACCESS</span>
                </div>

                <h2 className="text-2xl sm:text-3xl font-black text-white uppercase leading-tight font-heading tracking-tight">
                  SECURE YOUR <span className="text-[#00AEEF]">PRE-LAUNCH SPOT</span>
                </h2>

                <p className="text-sm sm:text-base text-[#D6D6D6] leading-relaxed font-sans font-normal">
                  Be the first to receive exclusive flavor drop allocations, clinical batch results, and subscriber-only launch pricing.
                </p>

                {newsletterStatus === 'success' ? (
                  <div className="w-full p-3.5 border border-[#00AEEF] bg-[#00AEEF]/10 text-center space-y-1 rounded-none">
                    <p className="text-xs font-bold font-mono text-white uppercase">✓ YOU'RE IN THE CORNER</p>
                    <p className="text-[11px] text-[#D6D6D6]">Check your inbox for verification code.</p>
                  </div>
                ) : (
                  <form onSubmit={handleNewsletterSubmit} className="space-y-2 pt-1">
                    <input
                      type="email"
                      required
                      placeholder="ENTER YOUR EMAIL..."
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-3.5 py-3 bg-[#0B0B0B] border border-[#2A2A2A] text-white text-xs sm:text-sm font-mono placeholder:text-[#666] focus:outline-none focus:border-[#00AEEF]"
                    />
                    <button
                      type="submit"
                      disabled={newsletterStatus === 'submitting'}
                      className="w-full py-3 bg-[#00AEEF] hover:bg-[#0093C7] text-black font-sans font-black text-xs sm:text-sm uppercase tracking-widest shadow-[0_0_15px_rgba(0,174,239,0.3)]"
                    >
                      {newsletterStatus === 'submitting' ? 'RESERVING...' : 'RESERVE PRE-LAUNCH ACCESS'}
                    </button>
                  </form>
                )}
              </div>
            )}
          </div>
        </div>

        {/* 6. COMPACT MOBILE FOOTER WITH NEXT ROUND PROMPTS & LEGAL CROSS-FADE */}
        <footer className="w-full flex items-center justify-between text-[11px] font-mono text-[#8A8A8A] uppercase tracking-widest pt-2 border-t border-[#2A2A2A]/50 z-40">
          {mobileRound === 4 ? (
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
              {mobileRound === 1 ? (
                <span>NEXT ROUND <span className="text-[#333]">//</span> <span className="text-white font-bold">CLINICAL SCIENCE</span></span>
              ) : mobileRound === 2 ? (
                <span>NEXT ROUND <span className="text-[#333]">//</span> <span className="text-white font-bold">FLAVORS</span></span>
              ) : (
                <span>NEXT ROUND <span className="text-[#333]">//</span> <span className="text-white font-bold">EARLY ACCESS</span></span>
              )}
            </span>
          )}
          <span className="text-[#00AEEF]">0{mobileRound} / 04</span>
        </footer>
      </div>
    </div>
  );
}
