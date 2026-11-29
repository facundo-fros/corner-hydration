'use client';

import React, { useRef, useState, useEffect } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ShoppingBag, ShieldCheck, CheckCircle2, Droplet, Atom, Sparkles, ArrowRight } from 'lucide-react';
import ThreeCanvasWrapper from '@/components/ThreeCanvasWrapper';
import FlavorShowcase from '@/components/FlavorShowcase';
import ClinicalIntegrity from '@/components/ClinicalIntegrity';
import BrandDiscovery from '@/components/BrandDiscovery';
import MobileFormulaCarousel from '@/components/MobileFormulaCarousel';
import { useCartStore } from '@/lib/store/cartStore';
import { FormulaContent, DEFAULT_FORMULA_CONTENT } from '@/lib/content/defaults';

interface FormulaPageStageProps {
  content?: FormulaContent;
}

export default function FormulaPageStage({
  content = DEFAULT_FORMULA_CONTENT,
}: FormulaPageStageProps) {
  const [activeFlavor, setActiveFlavor] = useState<'watermelon' | 'blue-raspberry'>('blue-raspberry');
  const [activeRoundText, setActiveRoundText] = useState<string>('01 / 04');
  const [transform, setTransform] = useState<{
    position: [number, number, number];
    rotation: [number, number, number];
    scale: number;
  }>({
    position: [0, -0.3, 0],
    rotation: [0.02, Math.PI * 2.45, 0],
    scale: 0.78,
  });

  const data = content || DEFAULT_FORMULA_CONTENT;

  const { openCart, getItemCount } = useCartStore();
  const itemCount = getItemCount();

  const rootRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const section1Ref = useRef<HTMLDivElement>(null);
  const section2Ref = useRef<HTMLDivElement>(null);
  const section3Ref = useRef<HTMLDivElement>(null);
  const section4Ref = useRef<HTMLDivElement>(null);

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
    const targetScroll = stageTop + 6500 * 0.38;
    window.scrollTo({
      top: targetScroll,
      behavior: 'smooth',
    });
  };

  const scrollToSection3 = () => {
    if (typeof window === 'undefined') return;
    const stageTop = stageRef.current ? stageRef.current.offsetTop : 0;
    const targetScroll = stageTop + 6500 * 0.65;
    window.scrollTo({
      top: targetScroll,
      behavior: 'smooth',
    });
  };

  const scrollToSection4 = () => {
    if (typeof window === 'undefined') return;
    const stageTop = stageRef.current ? stageRef.current.offsetTop : 0;
    const targetScroll = stageTop + 6500 * 0.90;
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

      gsap.timeline({
        scrollTrigger: {
          trigger: stageRef.current,
          start: 'top top',
          end: '+=6500',
          pin: true,
          scrub: 0.5,
          anticipatePin: 1,
          onUpdate: (self) => {
            const p = self.progress;

            // SECTION 1: FORMULA MATRIX (01 / 04) - Top-Left Corner (-X, -Y)
            if (p <= 0.14) {
              applyCornerLayer(section1Ref.current, 1, 0, 0, true);
              applyCornerLayer(section2Ref.current, 0, 180, -180, false);
              applyCornerLayer(section3Ref.current, 0, -180, 180, false);
              applyCornerLayer(section4Ref.current, 0, 180, 180, false);
              setActiveRoundText('01 / 04');
            } else if (p > 0.14 && p <= 0.24) {
              const exitP = (p - 0.14) / 0.10;
              applyCornerLayer(section1Ref.current, 1 - exitP, -exitP * 180, -exitP * 180, false);
              applyCornerLayer(section2Ref.current, 0, 180, -180, false);
              applyCornerLayer(section3Ref.current, 0, -180, 180, false);
              applyCornerLayer(section4Ref.current, 0, 180, 180, false);
              setActiveRoundText('01 / 04');
            }
            // SECTION 2: CLINICAL INTEGRITY (02 / 04) - Top-Right Corner (+X, -Y)
            else if (p > 0.24 && p <= 0.34) {
              const enterP = (p - 0.24) / 0.10;
              applyCornerLayer(section1Ref.current, 0, -180, -180, false);
              applyCornerLayer(section2Ref.current, enterP, (1 - enterP) * 180, (1 - enterP) * -180, false);
              applyCornerLayer(section3Ref.current, 0, -180, 180, false);
              applyCornerLayer(section4Ref.current, 0, 180, 180, false);
              setActiveRoundText('02 / 04');
            } else if (p > 0.34 && p <= 0.44) {
              applyCornerLayer(section1Ref.current, 0, -180, -180, false);
              applyCornerLayer(section2Ref.current, 1, 0, 0, true);
              applyCornerLayer(section3Ref.current, 0, -180, 180, false);
              applyCornerLayer(section4Ref.current, 0, 180, 180, false);
              setActiveRoundText('02 / 04');
            } else if (p > 0.44 && p <= 0.54) {
              const exitP = (p - 0.44) / 0.10;
              applyCornerLayer(section1Ref.current, 0, -180, -180, false);
              applyCornerLayer(section2Ref.current, 1 - exitP, exitP * 180, -exitP * 180, false);
              applyCornerLayer(section3Ref.current, 0, -180, 180, false);
              applyCornerLayer(section4Ref.current, 0, 180, 180, false);
              setActiveRoundText('02 / 04');
            }
            // SECTION 3: FLAVORS & SHOP (03 / 04) - Bottom-Left Corner (-X, +Y)
            else if (p > 0.54 && p <= 0.64) {
              const enterP = (p - 0.54) / 0.10;
              applyCornerLayer(section1Ref.current, 0, -180, -180, false);
              applyCornerLayer(section2Ref.current, 0, 180, -180, false);
              applyCornerLayer(section3Ref.current, enterP, (1 - enterP) * -180, (1 - enterP) * 180, false);
              applyCornerLayer(section4Ref.current, 0, 180, 180, false);
              setActiveRoundText('03 / 04');
            } else if (p > 0.64 && p <= 0.74) {
              applyCornerLayer(section1Ref.current, 0, -180, -180, false);
              applyCornerLayer(section2Ref.current, 0, 180, -180, false);
              applyCornerLayer(section3Ref.current, 1, 0, 0, true);
              applyCornerLayer(section4Ref.current, 0, 180, 180, false);
              setActiveRoundText('03 / 04');
            } else if (p > 0.74 && p <= 0.82) {
              const exitP = (p - 0.74) / 0.08;
              applyCornerLayer(section1Ref.current, 0, -180, -180, false);
              applyCornerLayer(section2Ref.current, 0, 180, -180, false);
              applyCornerLayer(section3Ref.current, 1 - exitP, -exitP * 180, exitP * 180, false);
              applyCornerLayer(section4Ref.current, 0, 180, 180, false);
              setActiveRoundText('03 / 04');
            }
            // SECTION 4: DISCOVER THE BRAND (04 / 04) - Bottom-Right Corner (+X, +Y)
            else if (p > 0.82 && p <= 0.90) {
              const enterP = (p - 0.82) / 0.08;
              applyCornerLayer(section1Ref.current, 0, -180, -180, false);
              applyCornerLayer(section2Ref.current, 0, 180, -180, false);
              applyCornerLayer(section3Ref.current, 0, -180, 180, false);
              applyCornerLayer(section4Ref.current, enterP, (1 - enterP) * 180, (1 - enterP) * 180, false);
              setActiveRoundText('04 / 04');
            } else {
              applyCornerLayer(section1Ref.current, 0, -180, -180, false);
              applyCornerLayer(section2Ref.current, 0, 180, -180, false);
              applyCornerLayer(section3Ref.current, 0, -180, 180, false);
              applyCornerLayer(section4Ref.current, 1, 0, 0, true);
              setActiveRoundText('04 / 04');
            }

            // 3D CANISTER INTERPOLATION FOR FORMULA PAGE (Automatic scroll rotation + Manual Drag Enabled)
            const frontRot = Math.PI * 2.45;
            const backRot = Math.PI * 3.55;
            const flavorRot = Math.PI * 4.45;
            const vipRot = Math.PI * 6.55;
            const FIXED_Y = -0.3;
            const CANISTER_SCALE = 0.78;

            if (p <= 0.14) {
              setTransform({
                position: [0, FIXED_Y, 0],
                rotation: [0.02, frontRot, 0],
                scale: CANISTER_SCALE,
              });
            } else if (p > 0.14 && p <= 0.34) {
              const canP = (p - 0.14) / 0.20;
              setTransform({
                position: [0, FIXED_Y, 0],
                rotation: [
                  0,
                  gsap.utils.interpolate(frontRot, backRot, canP),
                  0,
                ],
                scale: CANISTER_SCALE,
              });
            } else if (p > 0.34 && p <= 0.44) {
              setTransform({
                position: [0, FIXED_Y, 0],
                rotation: [0, backRot, 0],
                scale: CANISTER_SCALE,
              });
            } else if (p > 0.44 && p <= 0.64) {
              const canP = (p - 0.44) / 0.20;
              setTransform({
                position: [0, FIXED_Y, 0],
                rotation: [
                  0,
                  gsap.utils.interpolate(backRot, flavorRot, canP),
                  0,
                ],
                scale: CANISTER_SCALE,
              });
            } else if (p > 0.64 && p <= 0.74) {
              setTransform({
                position: [0, FIXED_Y, 0],
                rotation: [0, flavorRot, 0],
                scale: CANISTER_SCALE,
              });
            } else if (p > 0.74 && p <= 0.90) {
              const canP = (p - 0.74) / 0.16;
              setTransform({
                position: [0, FIXED_Y, 0],
                rotation: [
                  0,
                  gsap.utils.interpolate(flavorRot, vipRot, canP),
                  0,
                ],
                scale: CANISTER_SCALE,
              });
            } else {
              setTransform({
                position: [0, FIXED_Y, 0],
                rotation: [0.02, vipRot, 0],
                scale: CANISTER_SCALE,
              });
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
      {/* 1. DEDICATED MOBILE FORMULA CAROUSEL (< 1024px) */}
      <MobileFormulaCarousel
        activeFlavor={activeFlavor}
        setActiveFlavor={setActiveFlavor}
        content={content}
      />

      {/* 2. DEDICATED DESKTOP STAGE (>= 1024px) */}
      <div
        ref={stageRef}
        className="hidden lg:flex relative w-full h-screen overflow-hidden px-6 lg:px-12 xl:px-20 py-6 flex-col justify-between"
      >
        {/* 1. PERMANENT FIXED HEADER */}
        <header className="w-full flex items-center justify-between z-30 pb-4 border-b border-[#2A2A2A]">
          <a href="/" className="flex items-center gap-3 cursor-pointer">
            <Image
              src="/logo-corner-transparent.png"
              alt="CORNER™ Hydration Logo"
              width={480}
              height={144}
              className="h-20 lg:h-24 xl:h-28 w-auto object-contain rounded-none drop-shadow-[0_0_15px_rgba(255,255,255,0.15)]"
              priority
            />
          </a>

          {/* Action Links & Cart Trigger */}
          <div className="flex items-center gap-4">
            <a
              href="/"
              className="px-4 py-2 bg-[#141414] hover:bg-[#222222] border border-[#2A2A2A] hover:border-[#00AEEF] text-[#D6D6D6] hover:text-[#00AEEF] text-xs font-mono font-extrabold uppercase tracking-widest rounded-none transition-all cursor-pointer"
            >
              HOME
            </a>
            <button
              onClick={scrollToSection1}
              className="px-4 py-2 bg-[#141414] hover:bg-[#222222] border border-[#2A2A2A] hover:border-[#00AEEF] text-[#D6D6D6] hover:text-[#00AEEF] text-xs font-mono font-extrabold uppercase tracking-widest rounded-none transition-all cursor-pointer"
            >
              THE FORMULA
            </button>

            <button
              onClick={scrollToSection3}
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

        {/* 2. RIGHT-SIDE INVISIBLE CONTAINER FOR 3D CANISTER (100% Right-Aligned with Manual & Scroll Rotation) */}
        <div className="absolute right-0 lg:right-4 xl:right-12 top-0 bottom-0 w-[42%] lg:w-[40%] xl:w-[36%] h-full z-10 pointer-events-auto flex items-center justify-center bg-transparent border-0 opacity-100">
          <ThreeCanvasWrapper
            position={transform.position}
            rotation={transform.rotation}
            scale={transform.scale}
            activeFlavor={activeFlavor}
            enableTouchSpin={true}
          />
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
            className="absolute inset-0 w-full h-full flex flex-col justify-start pt-4 lg:pt-6 xl:pt-8 items-start max-w-[56%] lg:max-w-[56%] xl:max-w-[60%] 2xl:max-w-[64%] opacity-100 pointer-events-auto"
          >
            <div className="space-y-3 lg:space-y-4 w-full">
              <div className="inline-flex items-center gap-2 px-3 py-1 border border-[#2A2A2A] text-[11px] lg:text-xs font-mono uppercase tracking-widest text-[#00AEEF] bg-[#141414] rounded-none">
                <Atom className="w-3.5 h-3.5" />
                <span>{data.badgeLabel || 'FULL TRANSPARENCY DISCLOSURE'}</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-black tracking-tight text-white font-heading uppercase leading-tight">
                {data.headlineLine1 || 'THE CLINICAL'} <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00AEEF] to-[#007BFF]">
                  {data.headlineAccent || 'FORMULA'}
                </span>
              </h1>

              <p className="text-xs lg:text-sm xl:text-base text-[#D6D6D6] leading-relaxed font-sans max-w-2xl">
                {data.subtitle ||
                  'Engineered specifically for high-intensity combat sports and elite athletics. Every milligram is fully disclosed with zero proprietary blend secrecy.'}
              </p>

              {/* Compact Trust Seal (Immediately Below Subtitle) */}
              <div className="p-3 lg:p-4 border border-[#2A2A2A] bg-[#121212] flex items-center justify-between gap-4 rounded-none w-full shadow-lg">
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-[#00AEEF]/10 border border-[#00AEEF] text-[#00AEEF]">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-heading font-extrabold text-white uppercase text-xs lg:text-sm xl:text-base tracking-wider">
                      {data.trustBadge?.title || 'INFORMED SPORT CERTIFIED // BATCH TESTED'}
                    </h3>
                    <p className="text-[11px] lg:text-xs text-[#D6D6D6] font-mono mt-0.5">
                      {data.trustBadge?.description ||
                        'Screened for over 250 WADA banned substances. 100% drug-tested compliance for professional competition.'}
                    </p>
                  </div>
                </div>
                <div className="hidden sm:flex items-center space-x-1.5 text-xs font-mono px-2.5 py-1 border border-[#2A2A2A] bg-[#0B0B0B] text-[#39B54A]">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>{data.trustBadge?.verifiedText || 'VERIFIED'}</span>
                </div>
              </div>

              {/* 3-Column Dynamic Supplement Breakdown Matrix */}
              <div className="grid grid-cols-3 gap-2 lg:gap-3 xl:gap-4 w-full pt-1">
                {(data.tabs || DEFAULT_FORMULA_CONTENT.tabs).map((tab, idx) => {
                  const getIcon = (i: number) => {
                    switch (i) {
                      case 0:
                        return Droplet;
                      case 1:
                        return Atom;
                      case 2:
                      default:
                        return Sparkles;
                    }
                  };
                  const Icon = getIcon(idx);
                  const hoverColor = idx === 0 ? 'hover:border-[#39B54A]' : idx === 1 ? 'hover:border-[#007BFF]' : 'hover:border-[#00AEEF]';
                  const iconColor = idx === 0 ? 'text-[#39B54A]' : idx === 1 ? 'text-[#007BFF]' : 'text-[#00AEEF]';

                  return (
                    <div
                      key={tab.id || idx}
                      className={`p-3 lg:p-3.5 xl:p-4 border border-[#2A2A2A] bg-[#111111] space-y-2 lg:space-y-3 rounded-none ${hoverColor} transition-colors`}
                    >
                      <div className="flex items-center space-x-1.5 pb-1.5 border-b border-[#2A2A2A]">
                        <Icon className={`w-3.5 h-3.5 ${iconColor}`} />
                        <h4 className="font-heading font-bold text-[11px] lg:text-xs xl:text-sm uppercase tracking-wider text-white">
                          {tab.label}
                        </h4>
                      </div>
                      <ul className="space-y-1 text-[10px] lg:text-xs font-mono text-[#D6D6D6]">
                        {(tab.nutrients || []).map((item, itemIdx) => (
                          <li
                            key={itemIdx}
                            className={`flex justify-between py-0.5 ${
                              itemIdx < tab.nutrients.length - 1 ? 'border-b border-[#2A2A2A]/40' : ''
                            }`}
                          >
                            <span>{item.name}</span>
                            <span className="text-white font-bold">{item.amount}</span>
                          </li>
                        ))}
                      </ul>
                      <p className="text-[10px] lg:text-[11px] text-[#8A8A8A] font-sans leading-tight pt-0.5">
                        {tab.clinicalNote}
                      </p>
                    </div>
                  );
                })}
              </div>

              {/* Section 1 CTA: Explore Launch Flavors */}
              <div className="pt-2">
                <button
                  onClick={scrollToSection3}
                  className="px-5 py-2.5 bg-[#141414] hover:bg-[#222222] border border-[#2A2A2A] hover:border-[#00AEEF] text-[#00AEEF] hover:text-white text-xs font-mono font-bold uppercase tracking-widest flex items-center gap-2 rounded-none transition-all cursor-pointer shadow-[0_0_15px_rgba(0,174,239,0.15)]"
                >
                  <span>EXPLORE LAUNCH FLAVORS</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* SECTION 2: CLINICAL INTEGRITY (3 Pillars: Purpose, Transparency, Safety) */}
          <div
            ref={section2Ref}
            className="absolute inset-0 w-full h-full flex flex-col justify-start pt-4 lg:pt-6 xl:pt-8 items-start opacity-0 pointer-events-none"
          >
            <div className="pointer-events-auto w-full">
              <ClinicalIntegrity
                content={data.clinicalIntegrity}
                onExploreBrand={scrollToSection4}
              />
            </div>
          </div>

          {/* SECTION 3: FLAVORS & SHOP (Bottom-Left Anchor) */}
          <div
            ref={section3Ref}
            className="absolute inset-0 w-full h-full flex flex-col justify-center items-start opacity-0 pointer-events-none"
          >
            <div className="pointer-events-auto max-w-[56%] lg:max-w-[56%] xl:max-w-[60%] w-full">
              <FlavorShowcase onFlavorHover={setActiveFlavor} customBadge="LAUNCH FLAVORS" content={data.flavorsSection} />
            </div>
          </div>

          {/* SECTION 4: DISCOVER THE BRAND (Bottom-Right Anchor) */}
          <div
            ref={section4Ref}
            className="absolute inset-0 w-full h-full flex flex-col justify-start pt-2 lg:pt-4 items-start opacity-0 pointer-events-none"
          >
            <div className="pointer-events-auto w-full">
              <BrandDiscovery content={data.brandDiscovery} />
            </div>
          </div>

        </div>

        {/* 6. PERMANENT FIXED BOTTOM FOOTER CUE / LEGAL CROSS-FADE */}
        <footer className="w-full flex items-center justify-between text-xs font-mono text-[#8A8A8A] uppercase tracking-widest pt-4 border-t border-[#2A2A2A]/50 z-30">
          {activeRoundText === '04 / 04' ? (
            <div className="flex items-center space-x-3 text-xs text-[#8A8A8A]">
              <a href="/legal/terms" target="_blank" className="hover:text-[#00AEEF] transition-colors">TERMS</a>
              <span className="text-[#333]">//</span>
              <a href="/legal/privacy" target="_blank" className="hover:text-[#00AEEF] transition-colors">PRIVACY</a>
              <span className="text-[#333]">//</span>
              <a href="/legal/refunds" target="_blank" className="hover:text-[#00AEEF] transition-colors">REFUNDS</a>
              <span className="text-[#333]">//</span>
              <a href="/legal/shipping" target="_blank" className="hover:text-[#00AEEF] transition-colors">SHIPPING</a>
            </div>
          ) : activeRoundText === '03 / 04' ? (
            <span>
              NEXT ROUND <span className="text-[#333]">//</span>{' '}
              <span className="text-white font-bold">DISCOVER THE BRAND</span>
            </span>
          ) : activeRoundText === '02 / 04' ? (
            <span>
              NEXT ROUND <span className="text-[#333]">//</span>{' '}
              <span className="text-white font-bold">FLAVORS</span>
            </span>
          ) : (
            <span>
              NEXT ROUND <span className="text-[#333]">//</span>{' '}
              <span className="text-white font-bold">CLINICAL INTEGRITY</span>
            </span>
          )}
          <span className="text-[#00AEEF]">↓ {activeRoundText}</span>
        </footer>
      </div>
    </main>
  );
}
