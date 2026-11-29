'use client';

import React, { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ShoppingBag,
  ShieldCheck,
  Atom,
  Droplets,
  ArrowRight,
  CheckCircle2,
  Swords,
  Shield,
  Award,
  Sparkles,
  Mail,
  Send,
  AlertCircle,
} from 'lucide-react';
import ThreeCanvasWrapper from '@/components/ThreeCanvasWrapper';
import { useCartStore } from '@/lib/store/cartStore';
import {
  FormulaContent,
  DEFAULT_FORMULA_CONTENT,
  DEFAULT_CLINICAL_INTEGRITY,
  DEFAULT_BRAND_DISCOVERY,
} from '@/lib/content/defaults';

interface MobileFormulaCarouselProps {
  activeFlavor: 'watermelon' | 'blue-raspberry';
  setActiveFlavor: (flavor: 'watermelon' | 'blue-raspberry') => void;
  content?: FormulaContent;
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

// Custom Icons for TikTok and X (Twitter)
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

export default function MobileFormulaCarousel({
  activeFlavor,
  setActiveFlavor,
  content = DEFAULT_FORMULA_CONTENT,
}: MobileFormulaCarouselProps) {
  const [mobileRound, setMobileRound] = useState<number>(1);
  const [activeFormulaTab, setActiveFormulaTab] = useState<'electrolytes' | 'amino' | 'pure'>('electrolytes');
  const [activePillarTab, setActivePillarTab] = useState<number>(0);
  const [activeDiscoveryTab, setActiveDiscoveryTab] = useState<'newsletter' | 'allocation'>('newsletter');
  const [isTransitioning, setIsTransitioning] = useState<boolean>(false);

  // Form states for RD 4
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterStatus, setNewsletterStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [newsletterMsg, setNewsletterMsg] = useState('');

  const [allocationForm, setAllocationForm] = useState({
    name: '',
    email: '',
    phone: '',
    city: '',
    country: '',
    freeSamples: true,
    launchDiscounts: true,
  });
  const [allocationStatus, setAllocationStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [allocationMsg, setAllocationMsg] = useState('');

  const formulaContent = content || DEFAULT_FORMULA_CONTENT;
  const integrityContent = content?.clinicalIntegrity || DEFAULT_CLINICAL_INTEGRITY;
  const flavorsContent = content?.flavorsSection || DEFAULT_FORMULA_CONTENT.flavorsSection;
  const discoveryContent = content?.brandDiscovery || DEFAULT_BRAND_DISCOVERY;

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

  // Wheel Listener for trackpads
  const handleWheel = (e: React.WheelEvent) => {
    if (Math.abs(e.deltaY) > 20) {
      if (e.deltaY > 0 && mobileRound < 4) {
        handleRoundChange(mobileRound + 1);
      } else if (e.deltaY < 0 && mobileRound > 1) {
        handleRoundChange(mobileRound - 1);
      }
    }
  };

  // 3D Canister Transform state for Formula (4 Rounds - Mathematically Verified)
  const get3DTransform = () => {
    const FIXED_Y = -0.3;
    const ENLARGED_SCALE = 0.9;
    switch (mobileRound) {
      case 4: // Discover the Brand - Full 360-degree rotation spin transition from R3 to R4
        return {
          position: [0, FIXED_Y, 0] as [number, number, number],
          rotation: [0.02, Math.PI * 6.55, 0] as [number, number, number],
          scale: ENLARGED_SCALE,
        };
      case 3: // Flavors & Shop - 180-degree rotation back to FRONT showing selected Flavor label dead-center
        return {
          position: [0, FIXED_Y, 0] as [number, number, number],
          rotation: [0, Math.PI * 4.45, 0] as [number, number, number],
          scale: ENLARGED_SCALE,
        };
      case 2: // Clinical Integrity - 180-degree rotation showing CLINICAL NUTRITION FACTS table dead-center
        return {
          position: [0, FIXED_Y, 0] as [number, number, number],
          rotation: [0, Math.PI * 3.55, 0] as [number, number, number],
          scale: ENLARGED_SCALE,
        };
      case 1:
      default: // Formula Breakdown - Front Face (CORNER centered)
        return {
          position: [0, FIXED_Y, 0] as [number, number, number],
          rotation: [0.02, Math.PI * 2.45, 0] as [number, number, number],
          scale: ENLARGED_SCALE,
        };
    }
  };

  const currentTransform = get3DTransform();

  // Mobile Handlers for Discovery Forms
  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) {
      setNewsletterStatus('error');
      setNewsletterMsg('Please enter a valid email address.');
      return;
    }

    setNewsletterStatus('loading');
    setNewsletterMsg('');

    await new Promise((resolve) => setTimeout(resolve, 400));

    setNewsletterEmail('');
    setNewsletterStatus('success');
    setNewsletterMsg(
      'Preview Mode — Thanks for testing the waitlist flow (external CRM intentionally disconnected).'
    );
  };

  const handleAllocationSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!allocationForm.name.trim() || !allocationForm.email.trim() || !allocationForm.city.trim() || !allocationForm.country.trim()) {
      setAllocationStatus('error');
      setAllocationMsg('Please complete all required fields.');
      return;
    }

    setAllocationStatus('loading');
    setAllocationMsg('');

    await new Promise((resolve) => setTimeout(resolve, 400));

    setAllocationForm({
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
      'Concept Preview — Message simulated. Direct form routing is disabled in this demo.'
    );
  };

  return (
    <div
      ref={containerRef}
      className="block lg:hidden relative w-full h-screen overflow-hidden bg-[#0B0B0B] text-[#D6D6D6] selection:bg-[#00AEEF] selection:text-[#0B0B0B] overscroll-none touch-pan-y"
      style={{ overscrollBehavior: 'none', touchAction: 'pan-y' }}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onWheel={handleWheel}
    >
      <div className="relative w-full h-full p-4 sm:p-5 flex flex-col justify-between overscroll-none">
        
        {/* 1. COMPACT MOBILE HEADER */}
        <header className="w-full flex items-center justify-between z-40 pb-2 border-b border-[#2A2A2A]">
          <Link href="/v2">
            <Image
              src="/logo-corner-transparent.png"
              alt="CORNER™ Logo"
              width={260}
              height={80}
              className="h-12 sm:h-14 w-auto object-contain"
              priority
            />
          </Link>

          <div className="flex items-center gap-2">
            <button
              onClick={() => handleRoundChange(1)}
              className={`px-3 py-1.5 bg-[#141414] border text-xs font-mono font-bold uppercase tracking-wider ${
                mobileRound === 1 ? 'text-[#00AEEF] border-[#00AEEF]' : 'text-[#D6D6D6] border-[#2A2A2A]'
              }`}
            >
              FORMULA
            </button>

            <button
              onClick={() => handleRoundChange(3)}
              className={`px-3 py-1.5 bg-[#141414] border text-xs font-mono font-bold uppercase tracking-wider ${
                mobileRound === 3 ? 'text-[#00AEEF] border-[#00AEEF]' : 'text-[#00AEEF] border-[#2A2A2A]'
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

        {/* 2. 4 CORNER SATELLITE SQUARES (Matching v2 corner positions) */}
        {/* Top-Left: RD 1 */}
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

        {/* Top-Right: RD 2 */}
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

        {/* Bottom-Left: RD 3 */}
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

        {/* Bottom-Right: RD 4 */}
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

        {/* 3. CENTERED ENLARGED 3D CANISTER CANVAS WITH INTERACTIVE TOUCH ROTATION */}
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
            {/* ROUND 1: THE CLINICAL FORMULA */}
            {mobileRound === 1 && (
              <div className="space-y-2.5 text-left">
                <div className="inline-flex items-center gap-2 px-2.5 py-0.5 border border-[#2A2A2A] text-[10px] font-mono uppercase tracking-widest text-[#00AEEF] bg-[#0B0B0B]">
                  <Atom className="w-3 h-3" />
                  <span>{formulaContent.badgeLabel || 'FULL TRANSPARENCY DISCLOSURE'}</span>
                </div>

                <h1 className="text-2xl sm:text-3xl font-black text-white uppercase leading-none font-heading tracking-tight">
                  THE CLINICAL <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00AEEF] to-[#007BFF]">
                    FORMULA
                  </span>
                </h1>

                <p className="text-base sm:text-lg text-[#D6D6D6] leading-relaxed font-sans font-normal">
                  {formulaContent.subtitle ||
                    'Engineered specifically for high-intensity combat sports and elite athletics.'}
                </p>

                {/* Informed Sport Trust Banner */}
                <div className="p-2 border border-[#2A2A2A] bg-[#121212] flex items-center justify-between gap-2 text-xs">
                  <div className="flex items-center space-x-2">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#39B54A] shrink-0" />
                    <span className="font-bold text-white font-mono text-[10px]">{formulaContent.trustBadge?.title || 'INFORMED SPORT CERTIFIED'}</span>
                  </div>
                  <span className="text-[8px] font-mono px-1.5 py-0.5 border border-[#2A2A2A] bg-[#0B0B0B] text-[#39B54A] font-bold">
                    ✓ {formulaContent.trustBadge?.verifiedText || 'VERIFIED'}
                  </span>
                </div>

                {/* Interactive 3-Tab Selector */}
                <div className="grid grid-cols-3 gap-1.5 pt-0.5 text-[9px] font-mono">
                  {(formulaContent.tabs || DEFAULT_FORMULA_CONTENT.tabs).map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveFormulaTab(tab.id as 'electrolytes' | 'amino' | 'pure')}
                      className={`py-1.5 px-1 border text-center font-bold uppercase transition-all ${
                        activeFormulaTab === tab.id
                          ? 'border-[#00AEEF] bg-[#00AEEF]/20 text-[#00AEEF]'
                          : 'border-[#2A2A2A] bg-[#0B0B0B] text-[#8A8A8A]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                {/* Active Tab Breakdown Card */}
                {formulaContent.tabs.map((tab) => {
                  if (tab.id !== activeFormulaTab) return null;
                  return (
                    <div key={tab.id} className="p-2.5 border border-[#2A2A2A] bg-[#0B0B0B]/90 space-y-1.5 rounded-none">
                      <div className="flex items-center space-x-2 border-b border-[#2A2A2A] pb-1">
                        <Droplets className="w-3.5 h-3.5 text-[#00AEEF]" />
                        <span className="font-bold text-white text-[11px] font-mono">{tab.headerTitle}</span>
                      </div>
                      <ul className="space-y-0.5 text-[11px] font-mono text-[#D6D6D6]">
                        {tab.nutrients.map((n, i) => (
                          <li key={i} className="flex justify-between py-0.5 border-b border-[#2A2A2A]/40">
                            <span>{n.name}</span>
                            <span className="text-white font-bold">{n.amount}</span>
                          </li>
                        ))}
                      </ul>
                      <p className="text-[9px] font-mono text-[#8A8A8A] pt-0.5">
                        {tab.clinicalNote}
                      </p>
                    </div>
                  );
                })}

                <button
                  onClick={() => handleRoundChange(3)}
                  className="w-full py-2.5 bg-[#00AEEF] hover:bg-[#0093C7] text-black font-sans font-black text-xs uppercase tracking-widest flex items-center justify-center space-x-2 shadow-[0_0_15px_rgba(0,174,239,0.3)]"
                >
                  <span>EXPLORE LAUNCH FLAVORS</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            )}

            {/* ROUND 2: CLINICAL INTEGRITY (3 Pillars) */}
            {mobileRound === 2 && (
              <div className="space-y-2.5 text-left">
                <div className="inline-flex items-center gap-2 px-2.5 py-0.5 border border-[#2A2A2A] text-[10px] font-mono uppercase tracking-widest text-[#00AEEF] bg-[#0B0B0B]">
                  <Shield className="w-3 h-3" />
                  <span>{integrityContent.badgeLabel || 'PHILOSOPHY & VISION'}</span>
                </div>

                <h2 className="text-2xl sm:text-3xl font-black text-white uppercase leading-none font-heading tracking-tight">
                  {integrityContent.headlineLine1 || 'CLINICAL'} <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00AEEF] to-[#007BFF]">
                    {integrityContent.headlineAccent || 'INTEGRITY'}
                  </span>
                </h2>

                <p className="text-[10px] sm:text-xs text-[#00AEEF] font-mono tracking-wider uppercase font-semibold">
                  {integrityContent.subtitle || 'ENGINEERED FOR THE EXTREME LIMITS'}
                </p>

                {/* 3-Pillar Tab Selector */}
                <div className="grid grid-cols-3 gap-1 pt-0.5 text-[9px] font-mono">
                  {integrityContent.cards.map((card, idx) => (
                    <button
                      key={card.id || idx}
                      onClick={() => setActivePillarTab(idx)}
                      className={`py-1.5 px-1 border text-center font-bold uppercase transition-all ${
                        activePillarTab === idx
                          ? 'border-[#00AEEF] bg-[#00AEEF]/20 text-[#00AEEF]'
                          : 'border-[#2A2A2A] bg-[#0B0B0B] text-[#8A8A8A]'
                      }`}
                    >
                      {idx === 0 ? 'PURPOSE' : idx === 1 ? 'TRANSPARENCY' : 'SAFETY'}
                    </button>
                  ))}
                </div>

                {/* Active Pillar Card */}
                {integrityContent.cards[activePillarTab] && (
                  <div className="p-3.5 border border-[#2A2A2A] bg-[#0B0B0B]/90 space-y-2 rounded-none text-left">
                    <div className="flex items-center justify-between pb-1 border-b border-[#2A2A2A]">
                      <span className="text-xs font-mono text-[#00AEEF] font-bold">
                        {integrityContent.cards[activePillarTab].tag}
                      </span>
                      <span className="text-[10px] font-mono text-[#00AEEF]">✓ COMMITTED</span>
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-white uppercase font-display">
                        {integrityContent.cards[activePillarTab].title}
                      </h3>
                      <p className="text-xs font-mono text-[#8A8A8A] uppercase">
                        {integrityContent.cards[activePillarTab].subtitle}
                      </p>
                    </div>
                    <p className="text-base sm:text-lg text-[#D6D6D6] leading-relaxed font-sans font-normal">
                      {integrityContent.cards[activePillarTab].description}
                    </p>
                  </div>
                )}

                <button
                  onClick={() => handleRoundChange(4)}
                  className="w-full py-2.5 bg-[#00AEEF] hover:bg-[#0093C7] text-black font-sans font-black text-xs uppercase tracking-widest flex items-center justify-center space-x-2 shadow-[0_0_15px_rgba(0,174,239,0.3)]"
                >
                  <span>EXPLORE THE BRAND</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            )}

            {/* ROUND 3: FLAVORS & SHOP */}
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

                {/* Active Flavor Card Content */}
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
                    <p className="text-base sm:text-lg text-[#D6D6D6] leading-relaxed font-sans font-normal">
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
                    <p className="text-base sm:text-lg text-[#D6D6D6] leading-relaxed font-sans font-normal">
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

            {/* ROUND 4: DISCOVER THE BRAND (Newsletter, Socials & VIP Allocation) */}
            {mobileRound === 4 && (
              <div className="space-y-2.5 text-left">
                <div className="inline-flex items-center gap-2 px-2.5 py-0.5 border border-[#2A2A2A] text-[10px] font-mono uppercase tracking-widest text-[#00AEEF] bg-[#0B0B0B]">
                  <Award className="w-3 h-3" />
                  <span>{discoveryContent.badgeLabel || 'COMMUNITY & ACCESS'}</span>
                </div>

                <h2 className="text-2xl sm:text-3xl font-black text-white uppercase leading-none font-heading tracking-tight">
                  {discoveryContent.headlineLine1 || 'DISCOVER THE'}{' '}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00AEEF] to-[#007BFF]">
                    {discoveryContent.headlineAccent || 'BRAND'}
                  </span>
                </h2>

                <p className="text-[10px] sm:text-xs text-[#00AEEF] font-mono tracking-wider uppercase font-semibold">
                  {discoveryContent.subtitle || 'JOIN THE COMMUNITY & SECURE ALLOCATION'}
                </p>

                {/* 2-Tab Switcher: Newsletter vs VIP Allocation */}
                <div className="grid grid-cols-2 gap-1.5 pt-0.5 text-[10px] font-mono">
                  <button
                    onClick={() => setActiveDiscoveryTab('newsletter')}
                    className={`py-1.5 px-2 border text-center font-bold uppercase transition-all ${
                      activeDiscoveryTab === 'newsletter'
                        ? 'border-[#00AEEF] bg-[#00AEEF]/20 text-[#00AEEF]'
                        : 'border-[#2A2A2A] bg-[#0B0B0B] text-[#8A8A8A]'
                    }`}
                  >
                    NEWSLETTER &amp; SOCIALS
                  </button>

                  <button
                    onClick={() => setActiveDiscoveryTab('allocation')}
                    className={`py-1.5 px-2 border text-center font-bold uppercase transition-all ${
                      activeDiscoveryTab === 'allocation'
                        ? 'border-[#00AEEF] bg-[#00AEEF]/20 text-[#00AEEF]'
                        : 'border-[#2A2A2A] bg-[#0B0B0B] text-[#8A8A8A]'
                    }`}
                  >
                    VIP ALLOCATION
                  </button>
                </div>

                {/* Sub-Card 1: Newsletter & Socials */}
                {activeDiscoveryTab === 'newsletter' && (
                  <div className="p-3 border border-[#2A2A2A] bg-[#0B0B0B]/95 space-y-2.5 rounded-none text-left">
                    <p className="text-base sm:text-lg text-[#D6D6D6] leading-relaxed font-sans font-normal">
                      {discoveryContent.newsletterCard?.description}
                    </p>

                    <form onSubmit={handleNewsletterSubmit} className="space-y-1.5">
                      <div className="flex">
                        <input
                          type="email"
                          required
                          value={newsletterEmail}
                          disabled={newsletterStatus === 'loading'}
                          onChange={(e) => setNewsletterEmail(e.target.value)}
                          placeholder="ENTER YOUR EMAIL *"
                          className="w-full bg-[#141414] border border-[#2A2A2A] px-2.5 py-1.5 text-xs font-mono text-white placeholder:text-[#555] focus:outline-none focus:border-[#00AEEF] rounded-none"
                        />
                        <button
                          type="submit"
                          disabled={newsletterStatus === 'loading'}
                          className="px-3 bg-[#00AEEF] hover:bg-[#0093C7] text-black font-mono font-bold text-xs uppercase flex items-center justify-center disabled:opacity-50"
                        >
                          {newsletterStatus === 'loading' ? '...' : <Send className="w-3.5 h-3.5" />}
                        </button>
                      </div>
                      {newsletterStatus === 'error' && (
                        <p className="text-[10px] font-mono text-[#FF3B30]">{newsletterMsg}</p>
                      )}
                      {newsletterStatus === 'success' && newsletterMsg && (
                        <div
                          role="status"
                          aria-live="polite"
                          className="p-2 border border-[#00AEEF] bg-[#00AEEF]/10 text-white text-[11px] font-mono"
                        >
                          {newsletterMsg}
                        </div>
                      )}
                    </form>

                    {/* Socials */}
                    <div className="grid grid-cols-3 gap-1.5 pt-1">
                      <button
                        type="button"
                        onClick={() => {
                          setNewsletterStatus('success');
                          setNewsletterMsg(
                            'Preview Mode — Thanks for testing the waitlist flow (external CRM intentionally disconnected).'
                          );
                        }}
                        className="p-1.5 border border-[#2A2A2A] bg-[#141414] flex flex-col items-center justify-center text-[#8A8A8A]"
                      >
                        <InstagramIcon className="w-3.5 h-3.5 text-[#00AEEF]" />
                        <span className="text-[8px] font-mono">INSTA</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setNewsletterStatus('success');
                          setNewsletterMsg(
                            'Preview Mode — Thanks for testing the waitlist flow (external CRM intentionally disconnected).'
                          );
                        }}
                        className="p-1.5 border border-[#2A2A2A] bg-[#141414] flex flex-col items-center justify-center text-[#8A8A8A]"
                      >
                        <TikTokIcon className="w-3.5 h-3.5 text-[#00AEEF]" />
                        <span className="text-[8px] font-mono">TIKTOK</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setNewsletterStatus('success');
                          setNewsletterMsg(
                            'Preview Mode — Thanks for testing the waitlist flow (external CRM intentionally disconnected).'
                          );
                        }}
                        className="p-1.5 border border-[#2A2A2A] bg-[#141414] flex flex-col items-center justify-center text-[#8A8A8A]"
                      >
                        <TwitterXIcon className="w-3.5 h-3.5 text-[#00AEEF]" />
                        <span className="text-[8px] font-mono">X / TWITTER</span>
                      </button>
                    </div>
                  </div>
                )}

                {/* Sub-Card 2: VIP Allocation Form */}
                {activeDiscoveryTab === 'allocation' && (
                  <div className="p-3 border border-[#2A2A2A] hover:border-[#00AEEF] bg-[#0B0B0B]/95 space-y-2 rounded-none text-left">
                    <form onSubmit={handleAllocationSubmit} className="space-y-1.5">
                      <div className="grid grid-cols-2 gap-1.5">
                        <input
                          type="text"
                          required
                          value={allocationForm.name}
                          disabled={allocationStatus === 'loading'}
                          onChange={(e) => setAllocationForm({ ...allocationForm, name: e.target.value })}
                          placeholder="NAME *"
                          className="bg-[#141414] border border-[#2A2A2A] px-2 py-1 text-xs font-mono text-white placeholder:text-[#555] focus:outline-none focus:border-[#00AEEF]"
                        />
                        <input
                          type="email"
                          required
                          value={allocationForm.email}
                          disabled={allocationStatus === 'loading'}
                          onChange={(e) => setAllocationForm({ ...allocationForm, email: e.target.value })}
                          placeholder="EMAIL *"
                          className="bg-[#141414] border border-[#2A2A2A] px-2 py-1 text-xs font-mono text-white placeholder:text-[#555] focus:outline-none focus:border-[#00AEEF]"
                        />
                      </div>
                      <div className="grid grid-cols-3 gap-1.5">
                        <input
                          type="text"
                          required
                          value={allocationForm.city}
                          disabled={allocationStatus === 'loading'}
                          onChange={(e) => setAllocationForm({ ...allocationForm, city: e.target.value })}
                          placeholder="CITY *"
                          className="bg-[#141414] border border-[#2A2A2A] px-2 py-1 text-xs font-mono text-white placeholder:text-[#555] focus:outline-none focus:border-[#00AEEF]"
                        />
                        <input
                          type="text"
                          required
                          value={allocationForm.country}
                          disabled={allocationStatus === 'loading'}
                          onChange={(e) => setAllocationForm({ ...allocationForm, country: e.target.value })}
                          placeholder="COUNTRY *"
                          className="bg-[#141414] border border-[#2A2A2A] px-2 py-1 text-xs font-mono text-white placeholder:text-[#555] focus:outline-none focus:border-[#00AEEF]"
                        />
                        <input
                          type="tel"
                          value={allocationForm.phone}
                          disabled={allocationStatus === 'loading'}
                          onChange={(e) => setAllocationForm({ ...allocationForm, phone: e.target.value })}
                          placeholder="PHONE"
                          className="bg-[#141414] border border-[#2A2A2A] px-2 py-1 text-xs font-mono text-white placeholder:text-[#555] focus:outline-none focus:border-[#00AEEF]"
                        />
                      </div>
                      <div className="flex items-center justify-between text-[9px] font-mono text-[#D6D6D6]">
                        <label className="flex items-center gap-1 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={allocationForm.freeSamples}
                            onChange={(e) => setAllocationForm({ ...allocationForm, freeSamples: e.target.checked })}
                            className="accent-[#00AEEF] w-3 h-3"
                          />
                          <span>Samples</span>
                        </label>
                        <label className="flex items-center gap-1 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={allocationForm.launchDiscounts}
                            onChange={(e) => setAllocationForm({ ...allocationForm, launchDiscounts: e.target.checked })}
                            className="accent-[#00AEEF] w-3 h-3"
                          />
                          <span>Discounts</span>
                        </label>
                      </div>
                      {allocationStatus === 'error' && (
                        <p className="text-[10px] font-mono text-[#FF3B30]">{allocationMsg}</p>
                      )}
                      {allocationStatus === 'success' && allocationMsg && (
                        <div
                          role="status"
                          aria-live="polite"
                          className="p-2 border border-[#00AEEF] bg-[#00AEEF]/10 text-white text-[11px] font-mono"
                        >
                          {allocationMsg}
                        </div>
                      )}
                      <button
                        type="submit"
                        disabled={allocationStatus === 'loading'}
                        className="w-full py-2 bg-[#00AEEF] hover:bg-[#0093C7] text-black font-mono font-bold text-xs uppercase tracking-wider flex items-center justify-center space-x-1 shadow-[0_0_12px_rgba(0,174,239,0.3)] disabled:opacity-50"
                      >
                        <span>{allocationStatus === 'loading' ? 'SUBMITTING...' : 'RESERVE ALLOCATION'}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </form>
                  </div>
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
          ) : mobileRound === 3 ? (
            <span>
              NEXT ROUND <span className="text-[#333]">//</span> <span className="text-white font-bold">DISCOVER</span>
            </span>
          ) : mobileRound === 2 ? (
            <span>
              NEXT ROUND <span className="text-[#333]">//</span> <span className="text-white font-bold">FLAVORS</span>
            </span>
          ) : (
            <span>
              NEXT ROUND <span className="text-[#333]">//</span> <span className="text-white font-bold">INTEGRITY</span>
            </span>
          )}
          <span className="text-[#00AEEF]">0{mobileRound} / 04</span>
        </footer>
      </div>
    </div>
  );
}
