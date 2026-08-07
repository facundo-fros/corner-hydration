'use client';

import React, { useRef, useState, useEffect } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Hero from '@/components/Hero';
import ClinicalScience from '@/components/ClinicalScience';
import FlavorShowcase from '@/components/FlavorShowcase';
import NewsletterSignup from '@/components/NewsletterSignup';
import Footer from '@/components/Footer';
import ThreeCanvasWrapper from '@/components/ThreeCanvasWrapper';

export default function V2LandingPage() {
  const [activeFlavor, setActiveFlavor] = useState<'watermelon' | 'blue-raspberry'>('watermelon');
  const [activeRoundText, setActiveRoundText] = useState<string>('01 / 04');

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

  useEffect(() => {
    if (typeof window === 'undefined') return;

    gsap.registerPlugin(ScrollTrigger);

    const ROTATION_OFFSET = -0.30;
    // Front rotation (Hero face on right, canister at x=2.0)
    const frontRot = Math.PI * 2.5 + ROTATION_OFFSET;
    // PERSPECTIVE CORRECTION for R2:
    // Camera is at (0,0,7). Canister moves from x=2.0 (R1) to x=-1.9 (R2).
    // The viewing angle shifts by atan2(1.9,7) + atan2(2.0,7) ≈ 0.55 rad (31°).
    // Without this correction, the back label appears rotated ~31° to the left.
    const PERSPECTIVE_CORRECTION = 0.55;
    // Dramatic 540° spin + perspective correction to back panel on left
    const backRot = frontRot + 3 * Math.PI + PERSPECTIVE_CORRECTION;
    // Spin back to front face on right for R3 (canister at x=1.8, nearly same angle as R1)
    const midRot = frontRot + 4 * Math.PI;
    // Full 360° spin to front face on left for R4 (canister at x=-1.9, same perspective as R2)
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

            // =================================================================
            // FOUR CORNERS SWEEP CONTENT SCHEDULE
            // =================================================================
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

            // =================================================================
            // 3D CANISTER MOTION SCHEDULE (Graceful Rotations)
            // =================================================================
            // Round 1 (Hero): Right side (x: 2.0)
            if (p <= 0.06) {
              setTransform({
                position: [2.0, FIXED_Y, 0],
                rotation: [0.02, frontRot, 0],
                scale: 0.58,
              });
            }
            // Round 2 (Clinical Science): 540° spin & left shift (0.06 → 0.26, 20% scroll range)
            else if (p > 0.06 && p <= 0.26) {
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
              // Clinical Science Hold Stage: resting at backRot on left
              setTransform({
                position: [-1.9, FIXED_Y, 0],
                rotation: [0, backRot, 0],
                scale: 0.78,
              });
            }
            // Round 3 (Flavor Showcase): Spin & right shift (0.40 → 0.58, 18% scroll range)
            else if (p > 0.40 && p <= 0.58) {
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
              // Flavor Showcase Hold Stage: resting facing front on right
              setTransform({
                position: [1.8, FIXED_Y, 0],
                rotation: [0.35, midRot, 0],
                scale: 0.68,
              });
            }
            // Round 4 (Early Access Checkout): 360° spin & left shift (0.65 → 0.83, 18% scroll range)
            else if (p > 0.65 && p <= 0.83) {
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
              // Early Access Checkout Hold Stage: 100% resting facing front on left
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
      id="pinned-stage-root"
      className="relative w-full bg-[#0B0B0B] text-[#D6D6D6] selection:bg-[#00AEEF] selection:text-[#0B0B0B]"
    >
      {/* GSAP Pinned Stage Container */}
      <div
        ref={stageRef}
        className="relative w-full h-screen overflow-hidden px-6 md:px-16 lg:px-24 py-6 flex flex-col justify-between"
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
          <div className="hidden md:flex items-center gap-6 text-xs uppercase tracking-widest text-[#8A8A8A]">
            <span className="text-[#00AEEF]">● PRE-LAUNCH ACCESS</span>
            <span>// CLINICAL FORMULA</span>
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

        {/* 6. PERMANENT FIXED BOTTOM FOOTER CUE */}
        <footer className="w-full flex items-center justify-between text-xs font-mono text-[#8A8A8A] uppercase tracking-widest pt-4 border-t border-[#2A2A2A]/50 z-30">
          <span>SCROLL TO UNLOCK SCIENCE</span>
          <span className="text-[#00AEEF]">↓ {activeRoundText}</span>
        </footer>
      </div>
    </main>
  );
}
