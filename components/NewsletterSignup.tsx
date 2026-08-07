'use client';

import React, { useState } from 'react';

export default function NewsletterSignup() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setStatus('submitting');
    setTimeout(() => {
      setStatus('success');
    }, 800);
  };

  return (
    <div className="max-w-7xl w-full mx-auto flex flex-col items-end text-right my-auto z-10 py-4">
      {/* Right-Aligned High-Contrast Container (Canister sits on Left) */}
      <div className="relative max-w-xl w-full bg-[#0B0B0B]/90 backdrop-blur-md border border-[#2A2A2A] p-6 md:p-10 flex flex-col items-start text-left space-y-6 rounded-none shadow-[0_0_50px_rgba(0,174,239,0.12)] ml-auto mr-0">
        {/* Subtle Ambient Glow */}
        <div className="absolute w-64 h-64 bg-[#00AEEF]/10 rounded-full filter blur-3xl pointer-events-none -z-10" />

        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1 border border-[#2A2A2A] text-xs font-mono uppercase tracking-widest text-[#00AEEF] rounded-none">
          <span>RD 4</span>
          <span className="text-[#8A8A8A]">//</span>
          <span>EARLY ACCESS</span>
        </div>

        {/* Heading */}
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-[#FFFFFF] font-display uppercase">
          SECURE YOUR <br />
          <span className="text-[#00AEEF]">PRE-LAUNCH SPOT</span>
        </h2>

        <p className="text-sm md:text-base text-[#D6D6D6] max-w-md font-normal leading-relaxed font-sans">
          Be the first to receive exclusive flavor drop allocations, clinical batch results, and subscriber-only launch pricing.
        </p>

        {/* Form */}
        {status === 'success' ? (
          <div className="w-full max-w-md p-5 border border-[#00AEEF] bg-[#00AEEF]/10 text-center space-y-2 rounded-none animate-fade-in">
            <p className="text-sm font-bold font-mono text-[#FFFFFF] uppercase tracking-wider">
              ✓ YOU'RE IN THE CORNER
            </p>
            <p className="text-xs text-[#D6D6D6]">
              Check your inbox for your early access verification code.
            </p>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="w-full max-w-md flex flex-col sm:flex-row items-stretch gap-3 pt-2"
          >
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="ENTER YOUR EMAIL..."
              className="flex-1 px-4 py-3 bg-[#0B0B0B] border border-[#2A2A2A] text-white placeholder-[#8A8A8A] text-xs font-mono tracking-wider focus:outline-none focus:border-[#00AEEF] rounded-none transition-colors duration-200"
            />
            <button
              type="submit"
              disabled={status === 'submitting'}
              className="px-6 py-3 bg-[#00AEEF] text-[#0B0B0B] font-bold text-xs uppercase tracking-wider rounded-none hover:bg-[#0093C7] transition-all duration-200 shadow-[0_0_20px_rgba(0,174,239,0.3)] disabled:opacity-50 whitespace-nowrap"
            >
              {status === 'submitting' ? 'JOINING...' : 'JOIN THE TEAM'}
            </button>
          </form>
        )}

        {/* Small On-Brand Caption */}
        <p className="text-xs font-mono tracking-widest text-[#8A8A8A] uppercase pt-3 border-t border-[#2A2A2A]/50 w-full max-w-md">
          “Winning is Done Between Rounds.”
        </p>
      </div>
    </div>
  );
}
