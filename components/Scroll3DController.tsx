'use client';

import React, { useState, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ThreeCanvasWrapper from './ThreeCanvasWrapper';

interface Scroll3DControllerProps {
  activeFlavor?: 'watermelon' | 'blue-raspberry';
}

/**
 * 🎯 ROTATION TUNING GUIDE FOR DEVELOPER:
 * Adjust ROTATION_OFFSET to fine-tune the front-facing alignment.
 * - Negative values (e.g. -0.35, -0.40) turn the canister to the LEFT.
 * - Positive values (e.g. +0.1, +0.2) turn the canister to the RIGHT.
 */
const ROTATION_OFFSET = -0.30;

export default function Scroll3DController({ activeFlavor = 'watermelon' }: Scroll3DControllerProps) {
  const frontRot = Math.PI * 2.5 + ROTATION_OFFSET;
  const backRot = Math.PI * 3.5 + ROTATION_OFFSET;
  const endRot = Math.PI * 4.5 + ROTATION_OFFSET;

  // Initial position Y shifted down to -0.20 to give clear headroom below top header line
  const [transform, setTransform] = useState<{
    position: [number, number, number];
    rotation: [number, number, number];
    scale: number;
  }>({
    position: [2.0, -0.45, 0],
    rotation: [0.02, frontRot, 0],
    scale: 0.58,
  });

  useEffect(() => {
    if (typeof window === 'undefined') return;

    gsap.registerPlugin(ScrollTrigger);

    // Read Invisible Spatial Anchor (#3d-hero-anchor) coordinates
    const updateHeroAnchorPosition = () => {
      const anchorEl = document.getElementById('3d-hero-anchor');
      if (anchorEl) {
        const rect = anchorEl.getBoundingClientRect();
        const isMobile = window.innerWidth < 1024;
        if (isMobile) {
          return { x: 0, y: -0.15, scale: 0.48 };
        } else {
          const xOffset = ((rect.left + rect.width / 2) / window.innerWidth - 0.5) * 6.5;
          return { x: Math.min(Math.max(xOffset, 1.4), 2.2), y: -0.20, scale: 0.58 };
        }
      }
      return { x: 2.0, y: -0.20, scale: 0.58 };
    };

    const initialAnchor = updateHeroAnchorPosition();

    // Fluid continuous choreography starting the INSTANT scrolling begins
    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: 'main',
        start: 'top top',
        end: 'bottom bottom',
        scrub: 1.0,
        onUpdate: (self) => {
          const progress = self.progress;

          // 1. Hero -> Clinical Science (0% -> 32%):
          // Immediately begins 180° spin and left-shift to reach back-panel by "FORMULATED" section
          if (progress <= 0.32) {
            const p = progress / 0.32;
            setTransform({
              position: [
                gsap.utils.interpolate(initialAnchor.x, -1.6, p),
                gsap.utils.interpolate(-0.20, 0.05, p),
                0,
              ],
              rotation: [
                gsap.utils.interpolate(0.02, 0, p),
                gsap.utils.interpolate(frontRot, backRot, p),
                0,
              ],
              scale: gsap.utils.interpolate(initialAnchor.scale, 0.75, p),
            });
          }
          // 2. Clinical Science -> Flavor Showcase (32% -> 68%):
          // Shifts to center, tilts lid down, and spins 180° back to FRONT face
          else if (progress > 0.32 && progress <= 0.68) {
            const p = (progress - 0.32) / 0.36;
            setTransform({
              position: [
                gsap.utils.interpolate(-1.6, 0, p),
                gsap.utils.interpolate(0.05, -0.15, p),
                0,
              ],
              rotation: [
                gsap.utils.interpolate(0, 0.35, p),
                gsap.utils.interpolate(backRot, endRot, p),
                0,
              ],
              scale: gsap.utils.interpolate(0.75, 0.65, p),
            });
          }
          // 3. Flavor Showcase -> Early Access Signup (68% -> 100%):
          // Settles behind form facing 100% FRONT
          else {
            const p = (progress - 0.68) / 0.32;
            setTransform({
              position: [
                gsap.utils.interpolate(0, 0, p),
                gsap.utils.interpolate(-0.15, 0.1, p),
                gsap.utils.interpolate(0, -0.5, p),
              ],
              rotation: [
                gsap.utils.interpolate(0.35, 0.02, p),
                gsap.utils.interpolate(endRot, endRot, p),
                0,
              ],
              scale: gsap.utils.interpolate(0.65, 0.55, p),
            });
          }
        },
      },
    });

    const handleResize = () => {
      ScrollTrigger.refresh();
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      timeline.kill();
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <div className="fixed inset-0 w-full h-screen z-0 pointer-events-none">
      <ThreeCanvasWrapper
        position={transform.position}
        rotation={transform.rotation}
        scale={transform.scale}
        activeFlavor={activeFlavor}
      />
    </div>
  );
}
