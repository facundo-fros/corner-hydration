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
import Footer from '@/components/Footer';
import ThreeCanvasWrapper from '@/components/ThreeCanvasWrapper';
import MobileTacticalCarousel from '@/components/MobileTacticalCarousel';
import { useCartStore } from '@/lib/store/cartStore';

export default function V2LandingPage() {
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
    // R3 (Flavor Showcase) is active at progress ~0.58 of the 6500px scroll timeline
    const targetScroll = stageTop + 6500 * 0.58;
    window.scrollTo({
      top: targetScroll,
      behavior: 'smooth',
    });
  };

  useEffect(() => {
    if (typeof window === 'undefined') return;

    gsap.registerPlugin(ScrollTrigger);

    const ROTATION_OFFSET = -0.30;
    // Front rotation (Hero face on right, canister at x=2.0)
    const frontRot = Math.PI * 2.5 + ROTATION_OFFSET;
    const PERSPECTIVE_CORRECTION = 0.55;
    const backRot = frontRot + 3 * Math.PI + PERSPECTIVE_CORRECTION;
    const midRot = frontRot + 4 * Math.PI;
    const fullSpinRot = frontRot + 6 * Math.PI + PERSPECTIVE_CORRECTION;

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

      // Master GSAP Pinned Stage Timeline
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

            // Round 1 (Hero - Home: Bottom-Left)
            if (p <= 0.16) {
              applyCornerLayer(round1Ref.current, 1, 0, 0, true);
              applyCornerLayer(round2Ref.current, 0, 160, -160, false);
              applyCornerLayer(round3Ref.current, 0, -160, -160, false);
              applyCornerLayer(round4Ref.current, 0, 160, 160, false);
              setActiveRoundText('01 / 04');
            } else if (p > 0.16 && p <= 0.24) {
              const exitP = (p - 0.16) / 0.08;
              applyCornerLayer(round1Ref.current, 1 - exitP, -exitP * 160, exitP * 160, false);
              applyCornerLayer(round2Ref.current, 0, 160, -160, false);
              applyCornerLayer(round3Ref.current, 0, -160, -160, false);
              applyCornerLayer(round4Ref.current, 0, 160, 160, false);
            }
            // Round 2 (Clinical Science - Home: Top-Right)
            else if (p > 0.24 && p <= 0.30) {
              const animP = (p - 0.24) / 0.06;
              applyCornerLayer(round1Ref.current, 0, -160, 160, false);
              applyCornerLayer(round2Ref.current, animP, (1 - animP) * 160, (animP - 1) * 160, false);
              applyCornerLayer(round3Ref.current, 0, -160, -160, false);
              applyCornerLayer(round4Ref.current, 0, 160, 160, false);
              setActiveRoundText('02 / 04');
            } else if (p > 0.30 && p <= 0.44) {
              applyCornerLayer(round1Ref.current, 0, -160, 160, false);
              applyCornerLayer(round2Ref.current, 1, 0, 0, true);
              applyCornerLayer(round3Ref.current, 0, -160, -160, false);
              applyCornerLayer(round4Ref.current, 0, 160, 160, false);
              setActiveRoundText('02 / 04');
            } else if (p > 0.44 && p <= 0.50) {
              const exitP = (p - 0.44) / 0.06;
              applyCornerLayer(round1Ref.current, 0, -160, 160, false);
              applyCornerLayer(round2Ref.current, 1 - exitP, exitP * 160, -exitP * 160, false);
              applyCornerLayer(round3Ref.current, 0, -160, -160, false);
              applyCornerLayer(round4Ref.current, 0, 160, 160, false);
            }
            // Round 3 (Flavor Showcase - Home: Top-Left)
            else if (p > 0.50 && p <= 0.56) {
              const animP = (p - 0.50) / 0.06;
              applyCornerLayer(round1Ref.current, 0, -160, 160, false);
              applyCornerLayer(round2Ref.current, 0, 160, -160, false);
              applyCornerLayer(round3Ref.current, animP, (animP - 1) * 160, (animP - 1) * 160, false);
              applyCornerLayer(round4Ref.current, 0, 160, 160, false);
              setActiveRoundText('03 / 04');
            } else if (p > 0.56 && p <= 0.69) {
              applyCornerLayer(round1Ref.current, 0, -160, 160, false);
              applyCornerLayer(round2Ref.current, 0, 160, -160, false);
              applyCornerLayer(round3Ref.current, 1, 0, 0, true);
              applyCornerLayer(round4Ref.current, 0, 160, 160, false);
              setActiveRoundText('03 / 04');
            } else if (p > 0.69 && p <= 0.75) {
              const exitP = (p - 0.69) / 0.06;
              applyCornerLayer(round1Ref.current, 0, -160, 160, false);
              applyCornerLayer(round2Ref.current, 0, 160, -160, false);
              applyCornerLayer(round3Ref.current, 1 - exitP, -exitP * 160, -exitP * 160, false);
              applyCornerLayer(round4Ref.current, 0, 160, 160, false);
            }
            // Round 4 (Early Access Newsletter - Home: Bottom-Right)
            else if (p > 0.75 && p <= 0.81) {
              const animP = (p - 0.75) / 0.06;
              applyCornerLayer(round1Ref.current, 0, -160, 160, false);
              applyCornerLayer(round2Ref.current, 0, 160, -160, false);
              applyCornerLayer(round3Ref.current, 0, -160, -160, false);
              applyCornerLayer(round4Ref.current, animP, (1 - animP) * 160, (1 - animP) * 160, false);
              setActiveRoundText('04 / 04');
            } else {
              applyCornerLayer(round1Ref.current, 0, -160, 160, false);
              applyCornerLayer(round2Ref.current, 0, 160, -160, false);
              applyCornerLayer(round3Ref.current, 0, -160, -160, false);
              applyCornerLayer(round4Ref.current, 1, 0, 0, true);
              setActiveRoundText('04 / 04');
            }

            // 3D CANISTER MOTION SCHEDULE
            if (p <= 0.06) {
              setTransform({
                position: [2.0, FIXED_Y, 0],
                rotation: [0.02, frontRot, 0],
                scale: 0.58,
              });
            } else if (p > 0.06 && p <= 0.26) {
              const canP = (p - 0.06) / 0.20;
              setTransform({
                position: [
                  gsap.utils.interpolate(2.0, -1.9, canP),
                  FIXED_Y,
                  0,
                ],
                rotation: [
                  gsap.utils.interpolate(0.02, 0, canP),
                  gsap.utils.interpolate(frontRot, backRot, canP),
                  0,
                ],
                scale: gsap.utils.interpolate(0.58, 0.78, canP),
              });
            } else if (p > 0.26 && p <= 0.44) {
              setTransform({
                position: [-1.9, FIXED_Y, 0],
                rotation: [0, backRot, 0],
                scale: 0.78,
              });
            } else if (p > 0.40 && p <= 0.58) {
              const canP = (p - 0.40) / 0.18;
              setTransform({
                position: [
                  gsap.utils.interpolate(-1.9, 1.8, canP),
                  FIXED_Y,
                  0,
                ],
                rotation: [
                  gsap.utils.interpolate(0, 0.35, canP),
                  gsap.utils.interpolate(backRot, midRot, canP),
                  0,
                ],
                scale: gsap.utils.interpolate(0.78, 0.68, canP),
              });
            } else if (p > 0.58 && p <= 0.69) {
              setTransform({
                position: [1.8, FIXED_Y, 0],
                rotation: [0.35, midRot, 0],
                scale: 0.68,
              });
            } else if (p > 0.65 && p <= 0.83) {
              const canP = (p - 0.65) / 0.18;
              setTransform({
                position: [
                  gsap.utils.interpolate(1.8, -1.9, canP),
                  FIXED_Y,
                  0,
                ],
                rotation: [
                  gsap.utils.interpolate(0.35, 0.02, canP),
                  gsap.utils.interpolate(midRot, fullSpinRot, canP),
                  0,
                ],
                scale: gsap.utils.interpolate(0.68, 0.75, canP),
              });
            } else {
              setTransform({
                position: [-1.9, FIXED_Y, 0],
                rotation: [0.02, fullSpinRot, 0],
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
      {/* 1. DEDICATED MOBILE TACTICAL CAROUSEL (< 768px) */}
      <MobileTacticalCarousel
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
        <div className="relative z-20 w-full flex-1 flex items-center">
          {/* Round 1: Hero Section */}
          <div
            ref={round1Ref}
            className="absolute inset-0 w-full h-full flex items-center opacity-100 pointer-events-auto"
          >
            <Hero activeFlavor={activeFlavor} />
          </div>

          {/* Round 2: Clinical Science Section */}
          <div
            ref={round2Ref}
            className="absolute inset-0 w-full h-full flex items-center opacity-0 pointer-events-none"
          >
            <ClinicalScience />
          </div>

          {/* Round 3: Dynamic Flavor Showcase Section */}
          <div
            ref={round3Ref}
            className="absolute inset-0 w-full h-full flex items-center opacity-0 pointer-events-none"
          >
            <FlavorShowcase onFlavorHover={setActiveFlavor} />
          </div>

          {/* Round 4: Early Access Newsletter Section */}
          <div
            ref={round4Ref}
            className="absolute inset-0 w-full h-full flex flex-col justify-center opacity-0 pointer-events-none"
          >
            <NewsletterSignup />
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
                  ? 'CLINICAL SCIENCE'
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
