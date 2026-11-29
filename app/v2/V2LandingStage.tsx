'use client';

import React, { useRef, useState, useEffect } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ShoppingBag } from 'lucide-react';
import Hero from '@/components/Hero';
import ClinicalScience from '@/components/ClinicalScience';
import FlavorShowcase from '@/components/FlavorShowcase';
import NewsletterSignup from '@/components/NewsletterSignup';
import ThreeCanvasWrapper from '@/components/ThreeCanvasWrapper';
import MobileTacticalCarousel from '@/components/MobileTacticalCarousel';
import { useCartStore } from '@/lib/store/cartStore';
import { LandingContent, DEFAULT_LANDING_CONTENT } from '@/lib/content/defaults';

interface V2LandingStageProps {
  content?: LandingContent;
}

export default function V2LandingStage({
  content = DEFAULT_LANDING_CONTENT,
}: V2LandingStageProps) {
  const [activeFlavor, setActiveFlavor] = useState<'watermelon' | 'blue-raspberry'>('blue-raspberry');
  const [activeRoundText, setActiveRoundText] = useState<string>('01 / 04');

  const { openCart, getItemCount } = useCartStore();
  const itemCount = getItemCount();

  const rootRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const round1Ref = useRef<HTMLDivElement>(null);
  const round2Ref = useRef<HTMLDivElement>(null);
  const round3Ref = useRef<HTMLDivElement>(null);
  const round4Ref = useRef<HTMLDivElement>(null);

  // STRICT CONSTANT Y POSITION: -0.45 (Canister NEVER moves vertically!)
  const FIXED_Y = -0.45;

  const [transform, setTransform] = useState<{
    position: [number, number, number];
    rotation: [number, number, number];
    scale: number;
  }>({
    position: [2.0, FIXED_Y, 0],
    rotation: [0.02, Math.PI * 2.5 - 0.30, 0],
    scale: 0.58,
  });

  const scrollToR3 = () => {
    if (typeof window === 'undefined') return;
    const stageTop = stageRef.current ? stageRef.current.offsetTop : 0;
    const targetScroll = stageTop + 9000 * 0.68;
    window.scrollTo({
      top: targetScroll,
      behavior: 'smooth',
    });
  };

  const scrollToR4 = () => {
    if (typeof window === 'undefined') return;
    const stageTop = stageRef.current ? stageRef.current.offsetTop : 0;
    const targetScroll = stageTop + 9000 * 0.95;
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
          end: '+=9000',
          pin: true,
          scrub: 0.5,
          anticipatePin: 1,
          onUpdate: (self) => {
            const p = self.progress;

            // ROUND 1: HERO
            if (p <= 0.16) {
              // Steady dwell plateau for Round 1
              applyCornerLayer(round1Ref.current, 1, 0, 0, true);
              applyCornerLayer(round2Ref.current, 0, 200, 200, false);
              applyCornerLayer(round3Ref.current, 0, 200, 200, false);
              applyCornerLayer(round4Ref.current, 0, 200, 200, false);
              setActiveRoundText('01 / 04');
            } else if (p > 0.16 && p <= 0.23) {
              const exitP = (p - 0.16) / 0.07;
              applyCornerLayer(round1Ref.current, 1 - exitP, -exitP * 200, -exitP * 200, false);
              applyCornerLayer(round2Ref.current, 0, 200, 200, false);
              applyCornerLayer(round3Ref.current, 0, 200, 200, false);
              applyCornerLayer(round4Ref.current, 0, 200, 200, false);
              setActiveRoundText('01 / 04');
            } else if (p > 0.23 && p <= 0.25) {
              applyCornerLayer(round1Ref.current, 0, -200, -200, false);
              applyCornerLayer(round2Ref.current, 0, 200, 200, false);
              applyCornerLayer(round3Ref.current, 0, 200, 200, false);
              applyCornerLayer(round4Ref.current, 0, 200, 200, false);
              setActiveRoundText('01 / 04');
            }
            // ROUND 2: CLINICAL SCIENCE
            else if (p > 0.25 && p <= 0.32) {
              const enterP = (p - 0.25) / 0.07;
              applyCornerLayer(round1Ref.current, 0, -200, -200, false);
              applyCornerLayer(round2Ref.current, enterP, (1 - enterP) * 200, (1 - enterP) * 200, false);
              applyCornerLayer(round3Ref.current, 0, 200, 200, false);
              applyCornerLayer(round4Ref.current, 0, 200, 200, false);
              setActiveRoundText('02 / 04');
            } else if (p > 0.32 && p <= 0.46) {
              // Generous steady dwell plateau for Round 2 (Nutrition Facts)
              applyCornerLayer(round1Ref.current, 0, -200, -200, false);
              applyCornerLayer(round2Ref.current, 1, 0, 0, true);
              applyCornerLayer(round3Ref.current, 0, 200, 200, false);
              applyCornerLayer(round4Ref.current, 0, 200, 200, false);
              setActiveRoundText('02 / 04');
            } else if (p > 0.46 && p <= 0.53) {
              const exitP = (p - 0.46) / 0.07;
              applyCornerLayer(round1Ref.current, 0, -200, -200, false);
              applyCornerLayer(round2Ref.current, 1 - exitP, -exitP * 200, -exitP * 200, false);
              applyCornerLayer(round3Ref.current, 0, 200, 200, false);
              applyCornerLayer(round4Ref.current, 0, 200, 200, false);
              setActiveRoundText('02 / 04');
            } else if (p > 0.53 && p <= 0.55) {
              applyCornerLayer(round1Ref.current, 0, -200, -200, false);
              applyCornerLayer(round2Ref.current, 0, -200, -200, false);
              applyCornerLayer(round3Ref.current, 0, 200, 200, false);
              applyCornerLayer(round4Ref.current, 0, 200, 200, false);
              setActiveRoundText('02 / 04');
            }
            // ROUND 3: FLAVOR SHOWCASE
            else if (p > 0.55 && p <= 0.62) {
              const enterP = (p - 0.55) / 0.07;
              applyCornerLayer(round1Ref.current, 0, -200, -200, false);
              applyCornerLayer(round2Ref.current, 0, -200, -200, false);
              applyCornerLayer(round3Ref.current, enterP, (1 - enterP) * 200, (1 - enterP) * 200, false);
              applyCornerLayer(round4Ref.current, 0, 200, 200, false);
              setActiveRoundText('03 / 04');
            } else if (p > 0.62 && p <= 0.76) {
              // Generous steady dwell plateau for Round 3 (Flavors)
              applyCornerLayer(round1Ref.current, 0, -200, -200, false);
              applyCornerLayer(round2Ref.current, 0, -200, -200, false);
              applyCornerLayer(round3Ref.current, 1, 0, 0, true);
              applyCornerLayer(round4Ref.current, 0, 200, 200, false);
              setActiveRoundText('03 / 04');
            } else if (p > 0.76 && p <= 0.83) {
              const exitP = (p - 0.76) / 0.07;
              applyCornerLayer(round1Ref.current, 0, -200, -200, false);
              applyCornerLayer(round2Ref.current, 0, -200, -200, false);
              applyCornerLayer(round3Ref.current, 1 - exitP, -exitP * 200, -exitP * 200, false);
              applyCornerLayer(round4Ref.current, 0, 200, 200, false);
              setActiveRoundText('03 / 04');
            } else if (p > 0.83 && p <= 0.85) {
              applyCornerLayer(round1Ref.current, 0, -200, -200, false);
              applyCornerLayer(round2Ref.current, 0, -200, -200, false);
              applyCornerLayer(round3Ref.current, 0, -200, -200, false);
              applyCornerLayer(round4Ref.current, 0, 200, 200, false);
              setActiveRoundText('03 / 04');
            }
            // ROUND 4: NEWSLETTER / VIP
            else if (p > 0.85 && p <= 0.92) {
              const enterP = (p - 0.85) / 0.07;
              applyCornerLayer(round1Ref.current, 0, -200, -200, false);
              applyCornerLayer(round2Ref.current, 0, -200, -200, false);
              applyCornerLayer(round3Ref.current, 0, -200, -200, false);
              applyCornerLayer(round4Ref.current, enterP, (1 - enterP) * 200, (1 - enterP) * 200, false);
              setActiveRoundText('04 / 04');
            } else {
              // Generous steady dwell plateau for Round 4
              applyCornerLayer(round1Ref.current, 0, -200, -200, false);
              applyCornerLayer(round2Ref.current, 0, -200, -200, false);
              applyCornerLayer(round3Ref.current, 0, -200, -200, false);
              applyCornerLayer(round4Ref.current, 1, 0, 0, true);
              setActiveRoundText('04 / 04');
            }

            // 3D CANISTER INTERPOLATION (Calibrated Angles)
            // R1: Front Face (CORNER logo dead-center facing camera)
            const frontRot = Math.PI * 2.45;
            // R2: 180-degree rotation showing CLINICAL NUTRITION FACTS table dead-center facing camera
            const backRot = Math.PI * 3.55;
            // R3: 180-degree rotation back to FRONT showing selected Flavor label dead-center facing camera
            const flavorRot = Math.PI * 4.45;
            // R4: Full 360-degree rotation spin transition from R3 to R4 (vipRot = flavorRot + 2*PI)
            const vipRot = Math.PI * 6.55;

            if (p <= 0.16) {
              setTransform({
                position: [2.0, FIXED_Y, 0],
                rotation: [0, frontRot, 0],
                scale: 0.58,
              });
            } else if (p > 0.16 && p <= 0.32) {
              const canP = (p - 0.16) / 0.16;
              setTransform({
                position: [
                  gsap.utils.interpolate(2.0, -1.9, canP),
                  FIXED_Y,
                  0,
                ],
                rotation: [
                  0,
                  gsap.utils.interpolate(frontRot, backRot, canP),
                  0,
                ],
                scale: gsap.utils.interpolate(0.58, 0.78, canP),
              });
            } else if (p > 0.32 && p <= 0.46) {
              setTransform({
                position: [-1.9, FIXED_Y, 0],
                rotation: [0, backRot, 0],
                scale: 0.78,
              });
            } else if (p > 0.46 && p <= 0.62) {
              const canP = (p - 0.46) / 0.16;
              setTransform({
                position: [
                  gsap.utils.interpolate(-1.9, 1.8, canP),
                  FIXED_Y,
                  0,
                ],
                rotation: [
                  0,
                  gsap.utils.interpolate(backRot, flavorRot, canP),
                  0,
                ],
                scale: gsap.utils.interpolate(0.78, 0.68, canP),
              });
            } else if (p > 0.62 && p <= 0.76) {
              setTransform({
                position: [1.8, FIXED_Y, 0],
                rotation: [0, flavorRot, 0],
                scale: 0.68,
              });
            } else if (p > 0.76 && p <= 0.92) {
              const canP = (p - 0.76) / 0.16;
              setTransform({
                position: [
                  gsap.utils.interpolate(1.8, -1.9, canP),
                  FIXED_Y,
                  0,
                ],
                rotation: [
                  0,
                  gsap.utils.interpolate(flavorRot, vipRot, canP),
                  0,
                ],
                scale: gsap.utils.interpolate(0.68, 0.75, canP),
              });
            } else {
              setTransform({
                position: [-1.9, FIXED_Y, 0],
                rotation: [0, vipRot, 0],
                scale: 0.75,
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
      id="v2-stage-root"
      className="relative w-full bg-[#0B0B0B] text-[#D6D6D6] selection:bg-[#00AEEF] selection:text-[#0B0B0B]"
    >
      {/* 1. DEDICATED MOBILE TACTICAL CAROUSEL (< 1024px) */}
      <MobileTacticalCarousel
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
          <div className="flex items-center gap-3">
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
            <a
              href="/formula"
              className="px-4 py-2 bg-[#141414] hover:bg-[#222222] border border-[#2A2A2A] hover:border-[#00AEEF] text-[#D6D6D6] hover:text-[#00AEEF] text-xs font-mono font-extrabold uppercase tracking-widest rounded-none transition-all flex items-center gap-2 group cursor-pointer"
            >
              <span>THE FORMULA</span>
            </a>

            <button
              onClick={scrollToR3}
              className="px-4 py-2 bg-[#141414] hover:bg-[#222222] border border-[#2A2A2A] hover:border-[#00AEEF] text-[#00AEEF] hover:text-white text-xs font-mono font-extrabold uppercase tracking-widest rounded-none transition-all flex items-center gap-2 group cursor-pointer shadow-[0_0_15px_rgba(0,174,239,0.15)]"
            >
              <span>SHOP</span>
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

        {/* 2. SINGLE GLOBAL 3D CANISTER CANVAS */}
        <div className="absolute inset-0 w-full h-screen z-0 pointer-events-none">
          <ThreeCanvasWrapper
            position={transform.position}
            rotation={transform.rotation}
            scale={transform.scale}
            activeFlavor={activeFlavor}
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

        {/* 5. DYNAMIC CONTENT STAGE */}
        <div className="relative z-20 w-full flex-1 pointer-events-none">
          {/* Round 1: Hero Section */}
          <div
            ref={round1Ref}
            className="absolute inset-0 w-full h-full flex flex-col justify-start pt-4 lg:pt-6 xl:pt-8 items-start opacity-100 pointer-events-auto"
          >
            <Hero
              activeFlavor={activeFlavor}
              content={content?.hero}
              onPrimaryCtaClick={scrollToR4}
            />
          </div>

          {/* Round 2: Clinical Science Section */}
          <div
            ref={round2Ref}
            className="absolute inset-0 w-full h-full flex flex-col justify-start pt-4 lg:pt-6 xl:pt-8 items-end ml-auto opacity-0 pointer-events-none"
          >
            <div className="pointer-events-auto w-full">
              <ClinicalScience content={content?.clinicalScience} />
            </div>
          </div>

          {/* Round 3: Flavor Showcase Section */}
          <div
            ref={round3Ref}
            className="absolute inset-0 w-full h-full flex flex-col justify-center items-start opacity-0 pointer-events-none"
          >
            <div className="pointer-events-auto max-w-[56%] lg:max-w-[56%] xl:max-w-[60%] w-full">
              <FlavorShowcase onFlavorHover={setActiveFlavor} content={content?.flavors} />
            </div>
          </div>

          {/* Round 4: Newsletter / Early Access Section */}
          <div
            ref={round4Ref}
            className="absolute inset-0 w-full h-full flex flex-col justify-start pt-2 lg:pt-4 items-end ml-auto opacity-0 pointer-events-none"
          >
            <div className="pointer-events-auto w-full">
              <NewsletterSignup content={content?.newsletter} />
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
          ) : (
            <span>
              NEXT ROUND <span className="text-[#333]">//</span>{' '}
              <span className="text-white font-bold">
                {activeRoundText === '01 / 04'
                  ? 'SCIENCE'
                  : activeRoundText === '02 / 04'
                    ? 'FLAVORS'
                    : 'EARLY ACCESS'}
              </span>
            </span>
          )}
          <span className="text-[#00AEEF]">↓ {activeRoundText}</span>
        </footer>
      </div>
    </main>
  );
}
