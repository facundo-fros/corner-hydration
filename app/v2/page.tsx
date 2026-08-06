'use client';

import React, { useState } from 'react';
import Hero from '@/components/Hero';
import ClinicalScience from '@/components/ClinicalScience';
import FlavorShowcase from '@/components/FlavorShowcase';
import NewsletterSignup from '@/components/NewsletterSignup';
import Footer from '@/components/Footer';
import Scroll3DController from '@/components/Scroll3DController';

export default function V2LandingPage() {
  const [activeFlavor, setActiveFlavor] = useState<'watermelon' | 'blue-raspberry'>('watermelon');

  return (
    <main className="relative w-full min-h-screen bg-[#0B0B0B] text-[#D6D6D6] overflow-x-hidden selection:bg-[#00AEEF] selection:text-[#0B0B0B]">
      {/* 3D Physical Canister Viewport Controlled by GSAP ScrollTrigger */}
      <Scroll3DController activeFlavor={activeFlavor} />

      {/* Dynamic Background Ambient Glow Shifting with Flavor Hover */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden transition-colors duration-700">
        <div
          className="absolute top-[30%] left-[50%] -translate-x-1/2 w-[700px] h-[700px] rounded-full filter blur-[160px] opacity-20 transition-all duration-700 pointer-events-none"
          style={{
            backgroundColor: activeFlavor === 'watermelon' ? '#39B54A' : '#007BFF',
          }}
        />
        <div className="absolute -top-[10%] left-[15%] w-[600px] h-[600px] bg-[#00AEEF]/5 rounded-full filter blur-[140px]" />
      </div>

      {/* Viewport Corner Brackets (Ring Corner Brackets Aesthetic) */}
      <div className="fixed top-4 left-4 w-4 h-4 border-t-2 border-l-2 border-white/20 z-50 pointer-events-none rounded-none" />
      <div className="fixed top-4 right-4 w-4 h-4 border-t-2 border-r-2 border-white/20 z-50 pointer-events-none rounded-none" />
      <div className="fixed bottom-4 left-4 w-4 h-4 border-b-2 border-l-2 border-white/20 z-50 pointer-events-none rounded-none" />
      <div className="fixed bottom-4 right-4 w-4 h-4 border-b-2 border-r-2 border-white/20 z-50 pointer-events-none rounded-none" />

      {/* Single Scrollable Flow of Transparent Overlays */}
      <div className="relative z-10 w-full flex flex-col space-y-12">
        <Hero activeFlavor={activeFlavor} />
        <ClinicalScience />
        <FlavorShowcase onFlavorHover={setActiveFlavor} />
        <NewsletterSignup />
        <Footer />
      </div>
    </main>
  );
}
