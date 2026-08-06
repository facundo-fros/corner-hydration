import React from 'react';
import Image from 'next/image';

export default function Footer() {
  return (
    <footer className="w-full bg-[#0B0B0B] border-t border-[#2A2A2A] py-16 px-6 md:px-16 lg:px-24 z-20">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="flex flex-col items-center md:items-start space-y-4">
          <div>
            <Image
              src="/logo-corner-transparent.png"
              alt="CORNER™ Hydration Logo"
              width={400}
              height={120}
              className="h-20 sm:h-24 md:h-28 w-auto object-contain rounded-none drop-shadow-[0_0_15px_rgba(255,255,255,0.15)]"
            />
          </div>
          <p className="text-xs font-mono text-[#8A8A8A] uppercase tracking-widest text-center md:text-left">
            CORNER HYDRATION LTD © {new Date().getFullYear()} // ALL RIGHTS RESERVED
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-6 text-xs font-mono text-[#D6D6D6] uppercase tracking-wider">
          <a href="/legal/privacy" className="hover:text-[#00AEEF] transition-colors">
            Privacy Policy
          </a>
          <span className="text-[#2A2A2A]">//</span>
          <a href="/legal/terms" className="hover:text-[#00AEEF] transition-colors">
            Terms of Service
          </a>
          <span className="text-[#2A2A2A]">//</span>
          <a href="/legal/cookies" className="hover:text-[#00AEEF] transition-colors">
            Cookie Settings
          </a>
        </div>

        <div className="text-xs font-mono text-[#00AEEF] uppercase tracking-widest">
          BUILT BETWEEN ROUNDS™
        </div>
      </div>
    </footer>
  );
}
