'use client';

import React, { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ShoppingBag, ShieldCheck, Atom, Droplets, ArrowRight, AlertCircle } from 'lucide-react';
import ThreeCanvasWrapper from '@/components/ThreeCanvasWrapper';
import { useCartStore } from '@/lib/store/cartStore';
import { LandingContent, DEFAULT_LANDING_CONTENT } from '@/lib/content/defaults';

interface MobileTacticalCarouselProps {
  activeFlavor: 'watermelon' | 'blue-raspberry';
  setActiveFlavor: (flavor: 'watermelon' | 'blue-raspberry') => void;
  content?: LandingContent;
}

// Custom Icons for Instagram, TikTok and X (Twitter)
function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.88 2.89 2.89 0 0 1-2.88-2.88 2.89 2.89 0 0 1 2.88-2.88c.48 0 .93.12 1.33.32V9.61a6.34 6.34 0 0 0-1.33-.14A6.33 6.33 0 0 0 3 15.8a6.33 6.33 0 0 0 6.33 6.33 6.33 6.33 0 0 0 6.33-6.33V8.87a8.28 8.28 0 0 0 4.88 1.57V7a4.84 4.84 0 0 1-.95-.31z" />
    </svg>
  );
}

function TwitterXIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

export default function MobileTacticalCarousel({
  activeFlavor,
  setActiveFlavor,
  content = DEFAULT_LANDING_CONTENT,
}: MobileTacticalCarouselProps) {
  const [mobileRound, setMobileRound] = useState<number>(1);
  const [isTransitioning, setIsTransitioning] = useState<boolean>(false);

  // VIP Pre-launch Allocation State (5 fields)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    city: '',
    country: '',
    freeSamples: true,
    launchDiscounts: true,
  });
  const [allocationStatus, setAllocationStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [allocationMsg, setAllocationMsg] = useState('');

  const heroContent = content?.hero || DEFAULT_LANDING_CONTENT.hero;
  const scienceContent = content?.clinicalScience || DEFAULT_LANDING_CONTENT.clinicalScience;
  const flavorsContent = content?.flavors || DEFAULT_LANDING_CONTENT.flavors;
  const newsletterContent = content?.newsletter || DEFAULT_LANDING_CONTENT.newsletter;

  const touchStartY = useRef<number>(0);
  const isCooldown = useRef<boolean>(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Prevent browser default pull-to-refresh reload on mobile vertical swipes
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const preventPullToRefresh = (e: TouchEvent) => {
      if (e.touches.length === 1) {
        e.preventDefault();
      }
    };

    el.addEventListener('touchmove', preventPullToRefresh, { passive: false });
    return () => {
      el.removeEventListener('touchmove', preventPullToRefresh);
    };
  }, []);

  const { openCart, getItemCount, addItem } = useCartStore();
  const itemCount = getItemCount();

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
    }, 450);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartY.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (isCooldown.current) return;
    const touchEndY = e.changedTouches[0].clientY;
    const diff = touchStartY.current - touchEndY;

    // Swipe sensitivity threshold
    if (Math.abs(diff) > 35) {
      if (diff > 0 && mobileRound < 4) {
        handleRoundChange(mobileRound + 1);
      } else if (diff < 0 && mobileRound > 1) {
        handleRoundChange(mobileRound - 1);
      }
    }
  };

  const handleWheel = (e: React.WheelEvent) => {
    if (isCooldown.current) return;
    if (e.deltaY > 25 && mobileRound < 4) {
      handleRoundChange(mobileRound + 1);
    } else if (e.deltaY < -25 && mobileRound > 1) {
      handleRoundChange(mobileRound - 1);
    }
  };

  const handleAllocationSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.city.trim() || !formData.country.trim()) {
      setAllocationStatus('error');
      setAllocationMsg('Please fill in all required fields.');
      return;
    }

    setAllocationStatus('submitting');
    setAllocationMsg('');

    await new Promise((resolve) => setTimeout(resolve, 400));

    setFormData({
      name: '',
      email: '',
      phone: '',
      city: '',
      country: '',
      freeSamples: true,
      launchDiscounts: true,
    });
    setAllocationStatus('success');
    setAllocationMsg(
      'Preview Mode — Thanks for testing the waitlist flow (external CRM intentionally disconnected).'
    );
  };

  // 3D Canister Transform state per round — Scale 0.88 (Mathematically Verified)
  const get3DTransform = () => {
    const FIXED_Y = -0.35;
    const ENLARGED_SCALE = 0.88;
    switch (mobileRound) {
      case 2: // Clinical Science - 180-degree rotation showing CLINICAL NUTRITION FACTS table dead-center
        return {
          position: [0, FIXED_Y, 0] as [number, number, number],
          rotation: [0, Math.PI * 3.55, 0] as [number, number, number],
          scale: ENLARGED_SCALE,
        };
      case 3: // Flavors - 180-degree rotation back to FRONT showing selected Flavor label dead-center
        return {
          position: [0, FIXED_Y, 0] as [number, number, number],
          rotation: [0, Math.PI * 4.45, 0] as [number, number, number],
          scale: ENLARGED_SCALE,
        };
      case 4: // Early Access - Full 360-degree rotation spin transition from R3 to R4
        return {
          position: [0, FIXED_Y, 0] as [number, number, number],
          rotation: [0.02, Math.PI * 6.55, 0] as [number, number, number],
          scale: ENLARGED_SCALE,
        };
      case 1:
      default: // Hero - Front Face (CORNER centered)
        return {
          position: [0, FIXED_Y, 0] as [number, number, number],
          rotation: [0.02, Math.PI * 2.45, 0] as [number, number, number],
          scale: ENLARGED_SCALE,
        };
    }
  };

  const currentTransform = get3DTransform();

  return (
    <div
      ref={containerRef}
      className="block lg:hidden relative w-full h-screen overflow-hidden bg-[#0B0B0B] text-[#D6D6D6] selection:bg-[#00AEEF] selection:text-[#0B0B0B] overscroll-none touch-pan-y"
      style={{ overscrollBehavior: 'none', touchAction: 'pan-y' }}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onWheel={handleWheel}
    >
      {/* Subtle Background Ambience Glow */}
      <div
        className={`absolute top-1/4 left-1/2 -translate-x-1/2 w-72 h-72 rounded-full filter blur-[90px] pointer-events-none transition-all duration-700 ${
          activeFlavor === 'watermelon' ? 'bg-[#39B54A]/10' : 'bg-[#00AEEF]/10'
        }`}
      />

      {/* FIXED 4-ROUND VIEWPORT CONTAINER */}
      <div className="relative w-full h-full flex flex-col justify-between p-4 sm:p-5 select-none overscroll-none">

        {/* 1. TOP HEADER WITH FULL GRAPHIC LOGO */}
        <header className="w-full flex items-center justify-between border-b border-[#2A2A2A]/50 pb-2 z-40">
          <Link href="/v2" className="flex items-center">
            <Image
              src="/logo-corner-transparent.png"
              alt="CORNER™ Hydration Logo"
              width={260}
              height={80}
              className="h-12 sm:h-14 w-auto object-contain"
              priority
            />
          </Link>

          <div className="flex items-center space-x-2">
            <Link
              href="/formula"
              className="px-3 py-1.5 bg-[#141414] border border-[#2A2A2A] text-xs font-mono font-bold text-[#D6D6D6] hover:text-[#00AEEF] uppercase tracking-wider transition-colors"
            >
              THE FORMULA
            </Link>

            <button
              onClick={() => handleRoundChange(3)}
              className={`px-3 py-1.5 bg-[#141414] border text-xs font-mono font-bold uppercase tracking-wider transition-all ${
                mobileRound === 3 ? 'text-[#00AEEF] border-[#00AEEF]' : 'text-[#00AEEF] border-[#2A2A2A]'
              }`}
            >
              SHOP
            </button>

            <button
              onClick={openCart}
              className="relative p-2 bg-[#141414] border border-[#2A2A2A] text-white hover:border-[#00AEEF] transition-all cursor-pointer flex items-center justify-center"
              aria-label="Open Cart"
            >
              <ShoppingBag className="w-4 h-4 text-[#00AEEF]" />
              {itemCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-[#00AEEF] text-black font-bold text-[9px] flex items-center justify-center rounded-full font-mono">
                  {itemCount}
                </span>
              )}
            </button>
          </div>
        </header>

        {/* 2. 4 CORNER SATELLITE SQUARES */}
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

        <button
          onClick={() => handleRoundChange(3)}
          className={`absolute bottom-[48px] left-4 z-40 px-2.5 py-1 text-[11px] font-mono font-bold uppercase tracking-widest border transition-all ${
            mobileRound === 3
              ? 'border-[#00AEEF] bg-[#00AEEF]/20 text-[#00AEEF] shadow-[0_0_12px_rgba(0,174,239,0.4)]'
              : 'border-[#2A2A2A] bg-[#121212]/85 text-[#8A8A8A]'
          }`}
        >
          RD 3
        </button>

        <button
          onClick={() => handleRoundChange(4)}
          className={`absolute bottom-[48px] right-4 z-40 px-2.5 py-1 text-[11px] font-mono font-bold uppercase tracking-widest border transition-all ${
            mobileRound === 4
              ? 'border-[#00AEEF] bg-[#00AEEF]/20 text-[#00AEEF] shadow-[0_0_12px_rgba(0,174,239,0.4)]'
              : 'border-[#2A2A2A] bg-[#121212]/85 text-[#8A8A8A]'
          }`}
        >
          RD 4
        </button>

        {/* 3. CENTERED 3D CANISTER CANVAS WITH INTERACTIVE TOUCH ROTATION */}
        <div className="absolute top-20 left-0 right-0 h-[40vh] z-10 pointer-events-auto flex items-center justify-center">
          <ThreeCanvasWrapper
            position={currentTransform.position}
            rotation={currentTransform.rotation}
            scale={currentTransform.scale}
            activeFlavor={activeFlavor}
            enableTouchSpin={true}
            onVerticalSwipe={(dir) => {
              if (dir === 'up' && mobileRound < 4) {
                handleRoundChange(mobileRound + 1);
              } else if (dir === 'down' && mobileRound > 1) {
                handleRoundChange(mobileRound - 1);
              }
            }}
          />
        </div>

        {/* 4. TACTICAL CONTENT CARD */}
        <div className="relative z-30 w-full flex-1 flex flex-col justify-end pb-20">
          <div
            className={`transition-all duration-300 transform ${
              isTransitioning ? 'opacity-0 translate-y-3' : 'opacity-100 translate-y-0'
            }`}
          >
            {/* ROUND 1: HERO / THE FORMULA BREAKTHROUGH */}
            {mobileRound === 1 && (
              <div className="space-y-2.5 text-left">
                <div className="inline-flex items-center gap-2 px-3 py-1 border border-[#2A2A2A] text-xs font-mono uppercase tracking-widest text-[#00AEEF] bg-[#0B0B0B]">
                  <span>RD 1</span>
                  <span className="text-[#8A8A8A]">//</span>
                  <span>{heroContent.badgeLabel || 'PERFORMANCE HYDRATION'}</span>
                </div>

                <h1 className="text-3xl sm:text-4xl font-black text-white uppercase leading-none font-heading tracking-tight">
                  {heroContent.headlineLine1 || 'BUILT BETWEEN'}{' '}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00AEEF] to-[#007BFF]">
                    {heroContent.headlineAccent || 'ROUNDS'}
                  </span>
                </h1>

                <p className="text-base sm:text-lg text-[#D6D6D6] leading-relaxed font-sans font-normal">
                  {heroContent.subtitle ||
                    'Zero sugar. 100% science-backed electrolytes and nootropics engineered for rapid rehydration under high-intensity combat & athletic output.'}
                </p>

                <div className="grid grid-cols-2 gap-2 pt-1">
                  <button
                    onClick={() => handleRoundChange(3)}
                    className="py-2.5 px-3 bg-[#00AEEF] hover:bg-[#0093C7] text-black font-sans font-black text-xs uppercase tracking-widest flex items-center justify-center space-x-1.5 shadow-[0_0_15px_rgba(0,174,239,0.3)] transition-all cursor-pointer"
                  >
                    <span>EXPLORE FLAVORS</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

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
                    className="py-2.5 px-3 border border-[#00AEEF] text-[#00AEEF] hover:bg-[#00AEEF]/10 font-sans font-black text-xs uppercase tracking-widest flex items-center justify-center space-x-1.5 transition-all cursor-pointer"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    <span>PRE-ORDER</span>
                  </button>
                </div>
              </div>
            )}

            {/* ROUND 2: CLINICAL SCIENCE / 3 TACTICAL PILLARS */}
            {mobileRound === 2 && (
              <div className="space-y-2.5 text-left">
                <div className="inline-flex items-center gap-2 px-3 py-1 border border-[#2A2A2A] text-xs font-mono uppercase tracking-widest text-[#00AEEF] bg-[#0B0B0B]">
                  <span>RD 2</span>
                  <span className="text-[#8A8A8A]">//</span>
                  <span>{scienceContent.badgeLabel || 'CLINICAL SCIENCE'}</span>
                </div>

                <h2 className="text-2xl sm:text-3xl font-black text-white uppercase leading-tight font-heading tracking-tight">
                  {scienceContent.headlineLine1 || 'MAXIMAL'}{' '}
                  <span className="text-[#00AEEF]">{scienceContent.headlineAccent || 'ABSORPTION MATRIX'}</span>
                </h2>

                <div className="grid grid-cols-3 gap-1.5 pt-1">
                  <div className="p-2 border border-[#2A2A2A] bg-[#0B0B0B]/80 text-left space-y-0.5">
                    <div className="flex items-center space-x-1 text-[#00AEEF]">
                      <Droplets className="w-3.5 h-3.5" />
                      <span className="text-[10px] font-mono font-bold">1000MG</span>
                    </div>
                    <p className="text-[11px] font-bold text-white uppercase leading-none">Sodium</p>
                    <p className="text-[9px] font-mono text-[#8A8A8A]">Rapid Plasma Restoration</p>
                  </div>

                  <div className="p-2 border border-[#2A2A2A] bg-[#0B0B0B]/80 text-left space-y-0.5">
                    <div className="flex items-center space-x-1 text-[#00AEEF]">
                      <Atom className="w-3.5 h-3.5" />
                      <span className="text-[10px] font-mono font-bold">400MG</span>
                    </div>
                    <p className="text-[11px] font-bold text-white uppercase leading-none">Potassium</p>
                    <p className="text-[9px] font-mono text-[#8A8A8A]">Prevents Severe Cramping</p>
                  </div>

                  <div className="p-2 border border-[#2A2A2A] bg-[#0B0B0B]/80 text-left space-y-0.5">
                    <div className="flex items-center space-x-1 text-[#00AEEF]">
                      <ShieldCheck className="w-3.5 h-3.5 text-[#00AEEF]" />
                      <span className="text-[10px] font-mono font-bold text-[#00AEEF]">ZERO</span>
                    </div>
                    <p className="text-[11px] font-bold text-white uppercase leading-none">Sugar</p>
                    <p className="text-[9px] font-mono text-[#8A8A8A]">No Crash / Spikes</p>
                  </div>
                </div>

                <p className="text-base sm:text-lg text-[#D6D6D6] leading-relaxed font-sans font-normal">
                  {scienceContent.subtitle ||
                    'Third-party tested against 250+ WADA banned substances with 100% full formula label transparency.'}
                </p>
              </div>
            )}

            {/* ROUND 3: FLAVORS & SHOP */}
            {mobileRound === 3 && (
              <div className="space-y-2.5 text-left">
                <div className="inline-flex items-center gap-2 px-3 py-1 border border-[#2A2A2A] text-xs font-mono uppercase tracking-widest text-[#00AEEF] bg-[#0B0B0B]">
                  <span>RD 3</span>
                  <span className="text-[#8A8A8A]">//</span>
                  <span>{flavorsContent.badgeLabel || 'FLAVOR PROFILE'}</span>
                </div>

                <h2 className="text-2xl sm:text-3xl font-black text-white uppercase leading-tight font-heading tracking-tight">
                  {flavorsContent.headlineLine1 || 'DYNAMIC LAUNCH'}{' '}
                  <span className="text-[#00AEEF]">{flavorsContent.headlineAccent || 'FLAVORS'}</span>
                </h2>

                {/* Flavor Selector Tabs */}
                <div className="grid grid-cols-2 gap-2 pt-0.5">
                  <button
                    onClick={() => setActiveFlavor('watermelon')}
                    className={`py-1.5 px-3 border text-center rounded-none font-bold text-xs sm:text-sm font-mono tracking-wider transition-all cursor-pointer ${
                      activeFlavor === 'watermelon'
                        ? 'border-[#39B54A] bg-[#39B54A]/20 text-[#39B54A] shadow-[0_0_10px_rgba(57,181,74,0.3)]'
                        : 'border-[#2A2A2A] bg-[#0B0B0B] text-[#8A8A8A]'
                    }`}
                  >
                    WATERMELON &amp; MINT
                  </button>

                  <button
                    onClick={() => setActiveFlavor('blue-raspberry')}
                    className={`py-1.5 px-3 border text-center rounded-none font-bold text-xs sm:text-sm font-mono tracking-wider transition-all cursor-pointer ${
                      activeFlavor === 'blue-raspberry'
                        ? 'border-[#007BFF] bg-[#007BFF]/20 text-[#007BFF] shadow-[0_0_10px_rgba(0,123,255,0.3)]'
                        : 'border-[#2A2A2A] bg-[#0B0B0B] text-[#8A8A8A]'
                    }`}
                  >
                    BLUE RASPBERRY
                  </button>
                </div>

                {/* Active Flavor Card Content */}
                {activeFlavor === 'watermelon' ? (
                  <div key="flavor-watermelon" className="p-3 border border-[#39B54A]/40 bg-[#0B0B0B]/90 space-y-2 rounded-none text-left">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono text-[#39B54A] tracking-widest font-bold">
                        CRISP. REFRESHING. CLINICAL.
                      </span>
                      <span className="text-[10px] font-mono text-[#8A8A8A] border border-[#2A2A2A] px-1.5 py-0.5">
                        LAUNCH EDITION
                      </span>
                    </div>
                    <p className="text-base sm:text-lg text-[#D6D6D6] leading-relaxed font-sans font-normal">
                      Infused with cold-pressed natural watermelon extract and crisp peppermint leaves. Fast inter-round fluid replacement.
                    </p>
                    <div className="flex flex-wrap gap-1.5 pt-0.5 text-[10px] font-mono">
                      <span className="px-2 py-0.5 border border-[#2A2A2A] bg-[#141414] text-white">✓ 1,000mg Sodium</span>
                      <span className="px-2 py-0.5 border border-[#2A2A2A] bg-[#141414] text-white">✓ Zero Sugar</span>
                      <span className="px-2 py-0.5 border border-[#2A2A2A] bg-[#141414] text-white">✓ Organic Mint Extract</span>
                    </div>
                  </div>
                ) : (
                  <div key="flavor-blue-raspberry" className="p-3 border border-[#007BFF]/40 bg-[#0B0B0B]/90 space-y-2 rounded-none text-left">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono text-[#007BFF] tracking-widest font-bold">
                        ELECTRIFYING. SMOOTH. TARGETED.
                      </span>
                      <span className="text-[10px] font-mono text-[#8A8A8A] border border-[#2A2A2A] px-1.5 py-0.5">
                        LAUNCH EDITION
                      </span>
                    </div>
                    <p className="text-base sm:text-lg text-[#D6D6D6] leading-relaxed font-sans font-normal">
                      A sharp, tart blue raspberry blend formulated with essential amino acids and green coffee bean caffeine for peak focus.
                    </p>
                    <div className="flex flex-wrap gap-1.5 pt-0.5 text-[10px] font-mono">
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
                  className="w-full py-2.5 bg-[#00AEEF] hover:bg-[#0093C7] text-black font-sans font-black text-xs uppercase tracking-widest flex items-center justify-center space-x-2 shadow-[0_0_15px_rgba(0,174,239,0.3)] cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>ADD TO CART // £45.00</span>
                </button>
              </div>
            )}

            {/* ROUND 4: EARLY ACCESS / PRE-LAUNCH ALLOCATION */}
            {mobileRound === 4 && (
              <div className="space-y-2 text-left">
                <div className="inline-flex items-center gap-2 px-3 py-1 border border-[#2A2A2A] text-xs font-mono uppercase tracking-widest text-[#00AEEF] bg-[#0B0B0B]">
                  <span>{newsletterContent.badgePrefix || 'RD 4'}</span>
                  <span className="text-[#8A8A8A]">//</span>
                  <span>{newsletterContent.badgeLabel || 'EARLY ACCESS'}</span>
                </div>

                <h2 className="text-2xl sm:text-3xl font-black text-white uppercase leading-tight font-heading tracking-tight">
                  {newsletterContent.headlineLine1 || 'RESERVE FIRST BATCH'}{' '}
                  <span className="text-[#00AEEF]">{newsletterContent.headlineAccent || 'ALLOCATION'}</span>
                </h2>

                <p className="text-xs text-[#D6D6D6] leading-relaxed font-sans font-normal">
                  {newsletterContent.subtitle ||
                    'Join the exclusive VIP pre-launch list. Initial batch limited to 1,000 canisters worldwide.'}
                </p>

                <form onSubmit={handleAllocationSubmit} className="space-y-1.5 pt-0.5">
                  {/* Row 1: Name & Email */}
                  <div className="grid grid-cols-2 gap-1.5">
                    <input
                      type="text"
                      required
                      placeholder="FULL NAME *"
                      value={formData.name}
                      disabled={allocationStatus === 'submitting'}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-2 py-1.5 bg-[#141414] border border-[#2A2A2A] text-white text-xs font-mono placeholder:text-[#555] focus:outline-none focus:border-[#00AEEF]"
                    />
                    <input
                      type="email"
                      required
                      placeholder="EMAIL *"
                      value={formData.email}
                      disabled={allocationStatus === 'submitting'}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-2 py-1.5 bg-[#141414] border border-[#2A2A2A] text-white text-xs font-mono placeholder:text-[#555] focus:outline-none focus:border-[#00AEEF]"
                    />
                  </div>

                  {/* Row 2: City, Country, Phone */}
                  <div className="grid grid-cols-3 gap-1.5">
                    <input
                      type="text"
                      required
                      placeholder="CITY *"
                      value={formData.city}
                      disabled={allocationStatus === 'submitting'}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      className="w-full px-2 py-1.5 bg-[#141414] border border-[#2A2A2A] text-white text-xs font-mono placeholder:text-[#555] focus:outline-none focus:border-[#00AEEF]"
                    />
                    <input
                      type="text"
                      required
                      placeholder="COUNTRY *"
                      value={formData.country}
                      disabled={allocationStatus === 'submitting'}
                      onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                      className="w-full px-2 py-1.5 bg-[#141414] border border-[#2A2A2A] text-white text-xs font-mono placeholder:text-[#555] focus:outline-none focus:border-[#00AEEF]"
                    />
                    <input
                      type="tel"
                      placeholder="PHONE"
                      value={formData.phone}
                      disabled={allocationStatus === 'submitting'}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-2 py-1.5 bg-[#141414] border border-[#2A2A2A] text-white text-xs font-mono placeholder:text-[#555] focus:outline-none focus:border-[#00AEEF]"
                    />
                  </div>

                  {/* Checkboxes */}
                  <div className="flex items-center justify-between text-[9px] font-mono text-[#D6D6D6] pt-0.5">
                    <label className="flex items-center gap-1 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={formData.freeSamples}
                        onChange={(e) => setFormData({ ...formData, freeSamples: e.target.checked })}
                        className="accent-[#00AEEF] w-3 h-3"
                      />
                      <span>Free Samples</span>
                    </label>
                    <label className="flex items-center gap-1 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={formData.launchDiscounts}
                        onChange={(e) => setFormData({ ...formData, launchDiscounts: e.target.checked })}
                        className="accent-[#00AEEF] w-3 h-3"
                      />
                      <span>Launch Discounts</span>
                    </label>
                  </div>

                  {allocationStatus === 'error' && (
                    <p className="text-[10px] font-mono text-[#FF3B30] flex items-center gap-1">
                      <AlertCircle className="w-3 h-3 shrink-0" /> {allocationMsg}
                    </p>
                  )}

                  {allocationStatus === 'success' && allocationMsg && (
                    <div
                      role="status"
                      aria-live="polite"
                      className="w-full p-2.5 border border-[#00AEEF] bg-[#00AEEF]/10 text-left rounded-none"
                    >
                      <p className="text-[11px] font-mono text-white leading-snug">{allocationMsg}</p>
                    </div>
                  )}

                  {/* CTA Button */}
                  <button
                    type="submit"
                    disabled={allocationStatus === 'submitting'}
                    className="w-full py-2 bg-[#00AEEF] hover:bg-[#0093C7] text-black font-sans font-black text-xs uppercase tracking-widest flex items-center justify-center space-x-1.5 shadow-[0_0_15px_rgba(0,174,239,0.3)] cursor-pointer disabled:opacity-50"
                  >
                    {allocationStatus === 'submitting' ? (
                      <>
                        <svg className="animate-spin h-3.5 w-3.5 text-black" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                        </svg>
                        <span>RESERVING...</span>
                      </>
                    ) : (
                      <>
                        <span>{newsletterContent.buttonText || 'RESERVE PRE-LAUNCH ACCESS'}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </>
                    )}
                  </button>

                  {/* Social Media Links (Below CTA) */}
                  <div className="flex items-center justify-center space-x-3 pt-1">
                    <button
                      type="button"
                      onClick={() => {
                        setAllocationStatus('success');
                        setAllocationMsg(
                          'Preview Mode — Thanks for testing the waitlist flow (external CRM intentionally disconnected).'
                        );
                      }}
                      className="p-1.5 border border-[#2A2A2A] bg-[#141414] hover:border-[#00AEEF] hover:bg-[#1a1a1a] text-[#8A8A8A] hover:text-[#00AEEF] transition-all cursor-pointer"
                      aria-label="Instagram"
                    >
                      <InstagramIcon className="w-3.5 h-3.5" />
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setAllocationStatus('success');
                        setAllocationMsg(
                          'Preview Mode — Thanks for testing the waitlist flow (external CRM intentionally disconnected).'
                        );
                      }}
                      className="p-1.5 border border-[#2A2A2A] bg-[#141414] hover:border-[#00AEEF] hover:bg-[#1a1a1a] text-[#8A8A8A] hover:text-[#00AEEF] transition-all cursor-pointer"
                      aria-label="TikTok"
                    >
                      <TikTokIcon className="w-3.5 h-3.5" />
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setAllocationStatus('success');
                        setAllocationMsg(
                          'Preview Mode — Thanks for testing the waitlist flow (external CRM intentionally disconnected).'
                        );
                      }}
                      className="p-1.5 border border-[#2A2A2A] bg-[#141414] hover:border-[#00AEEF] hover:bg-[#1a1a1a] text-[#8A8A8A] hover:text-[#00AEEF] transition-all cursor-pointer"
                      aria-label="X (Twitter)"
                    >
                      <TwitterXIcon className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </form>
              </div>
            )}
          </div>
        </div>

        {/* 5. COMPACT MOBILE FOOTER */}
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
