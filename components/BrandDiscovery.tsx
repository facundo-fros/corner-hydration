'use client';

import React, { useState } from 'react';
import Script from 'next/script';
import {
  Mail,
  Send,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  ShieldCheck,
  Award,
} from 'lucide-react';
import {
  SectionBrandDiscoveryContent,
  DEFAULT_BRAND_DISCOVERY,
} from '@/lib/content/defaults';

interface BrandDiscoveryProps {
  content?: SectionBrandDiscoveryContent;
}

// Custom SVG Icons for Instagram, TikTok and X (Twitter)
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
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.88 2.89 2.89 0 0 1-2.88-2.88 2.89 2.89 0 0 1 2.88-2.88c.48 0 .93.12 1.33.32V9.61a6.34 6.34 0 0 0-1.33-.14A6.33 6.33 0 0 0 3 15.8a6.33 6.33 0 0 0 6.33 6.33 6.33 6.33 0 0 0 6.33-6.33V8.87a8.28 8.28 0 0 0 4.88 1.57V7a4.84 4.84 0 0 1-.95-.31z" />
    </svg>
  );
}

function TwitterXIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

export default function BrandDiscovery({
  content = DEFAULT_BRAND_DISCOVERY,
}: BrandDiscoveryProps) {
  const data = content || DEFAULT_BRAND_DISCOVERY;

  // State for Card 1 (Newsletter & Socials)
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterStatus, setNewsletterStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [newsletterMsg, setNewsletterMsg] = useState('');

  // State for Card 2 (VIP Pre-Launch Allocation Form)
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

  // Helper for reCAPTCHA v3 execution
  const executeRecaptcha = async (actionName: string): Promise<string | null> => {
    try {
      const siteKey = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY;
      if (!siteKey || typeof window === 'undefined' || !(window as any).grecaptcha) {
        return 'mock-client-token';
      }
      return await new Promise<string>((resolve) => {
        (window as any).grecaptcha.ready(() => {
          (window as any).grecaptcha.execute(siteKey, { action: actionName }).then((token: string) => {
            resolve(token);
          });
        });
      });
    } catch {
      return 'mock-client-token';
    }
  };

  // Submit Handler for Card 1 (Newsletter quick subscribe)
  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;

    setNewsletterStatus('loading');
    setNewsletterMsg('');

    try {
      const token = await executeRecaptcha('newsletter_submit');
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: newsletterEmail.trim(),
          source: 'formula-newsletter',
          recaptchaToken: token || 'token',
          interests: { freeSamples: false, launchDiscounts: true, productUpdates: true },
        }),
      });

      const resData = await res.json();
      if (!res.ok) {
        throw new Error(resData.error || 'Failed to subscribe');
      }

      setNewsletterStatus('success');
      setNewsletterMsg('You are officially on the protocol dispatch list.');
      setNewsletterEmail('');
    } catch (err: any) {
      setNewsletterStatus('error');
      setNewsletterMsg(err.message || 'Subscription failed. Please retry.');
    }
  };

  // Submit Handler for Card 2 (VIP Pre-launch allocation)
  const handleAllocationSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!allocationForm.name.trim() || !allocationForm.email.trim() || !allocationForm.city.trim() || !allocationForm.country.trim()) {
      setAllocationStatus('error');
      setAllocationMsg('Please complete all required fields.');
      return;
    }

    setAllocationStatus('loading');
    setAllocationMsg('');

    try {
      const token = await executeRecaptcha('allocation_submit');
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: allocationForm.name.trim(),
          email: allocationForm.email.trim(),
          phone: allocationForm.phone.trim(),
          location: {
            city: allocationForm.city.trim(),
            country: allocationForm.country.trim(),
          },
          interests: {
            freeSamples: allocationForm.freeSamples,
            launchDiscounts: allocationForm.launchDiscounts,
            productUpdates: true,
          },
          source: 'formula-vip-allocation',
          recaptchaToken: token || 'token',
        }),
      });

      const resData = await res.json();
      if (!res.ok) {
        throw new Error(resData.error || 'Failed to submit allocation application');
      }

      setAllocationStatus('success');
      setAllocationMsg('Allocation reserved! Check your inbox for confirmation.');
    } catch (err: any) {
      setAllocationStatus('error');
      setAllocationMsg(err.message || 'Submission failed. Please try again.');
    }
  };

  return (
    <div className="w-full flex flex-col items-start justify-start pt-2 lg:pt-4 text-left space-y-3 max-w-[56%] lg:max-w-[56%] xl:max-w-[60%] 2xl:max-w-[64%]">
      {/* reCAPTCHA v3 Script */}
      {process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY && (
        <Script
          src={`https://www.google.com/recaptcha/api.js?render=${process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY}`}
          strategy="lazyOnload"
        />
      )}

      {/* Header Tag / Badge */}
      <div className="inline-flex items-center gap-2 px-3 py-1 border border-[#2A2A2A] text-xs font-mono uppercase tracking-widest text-[#00AEEF] bg-[#141414] rounded-none">
        <Award className="w-3.5 h-3.5" />
        <span>{data.badgePrefix || 'RD 4'}</span>
        <span className="text-[#8A8A8A]">//</span>
        <span>{data.badgeLabel || 'COMMUNITY & ACCESS'}</span>
      </div>

      {/* Main Heading */}
      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white font-heading uppercase leading-tight">
        {data.headlineLine1 || 'DISCOVER THE'}{' '}
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00AEEF] to-[#007BFF]">
          {data.headlineAccent || 'BRAND'}
        </span>
      </h2>

      {/* Subtitle */}
      <p className="text-xs sm:text-sm text-[#00AEEF] font-mono tracking-wider uppercase font-semibold">
        {data.subtitle || 'JOIN THE COMMUNITY & SECURE FIRST-BATCH ATHLETE ALLOCATION'}
      </p>

      {/* 2-Column High-Contrast Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 lg:gap-4 w-full pt-1">
        
        {/* CARD 1: NEWSLETTER & SOCIAL CHANNELS */}
        <div className="p-4 sm:p-5 border border-[#2A2A2A] bg-[#111111]/95 backdrop-blur-md space-y-3.5 rounded-none hover:border-[#00AEEF] transition-all duration-300 shadow-xl flex flex-col justify-between">
          <div className="space-y-2.5">
            <div className="flex items-center justify-between pb-2 border-b border-[#2A2A2A]">
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-[#00AEEF]" />
                <span className="text-xs font-mono font-bold text-[#00AEEF] uppercase tracking-wider">
                  01 // PROTOCOL DISPATCH
                </span>
              </div>
              <span className="text-[10px] font-mono text-[#8A8A8A]">WEEKLY</span>
            </div>

            <h3 className="text-sm sm:text-base font-extrabold text-white uppercase font-display tracking-tight leading-snug">
              {data.newsletterCard?.title || 'CORNER™ PROTOCOL DISPATCH'}
            </h3>

            <p className="text-base md:text-lg text-[#D6D6D6] leading-relaxed font-sans font-normal">
              {data.newsletterCard?.description ||
                'Join our insider community. Receive combat hydration protocols, training updates, and exclusive brand drop notifications.'}
            </p>

            {/* Newsletter Input Form */}
            {newsletterStatus === 'success' ? (
              <div className="p-3 border border-[#00AEEF] bg-[#00AEEF]/10 text-[#00AEEF] text-xs font-mono flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>{newsletterMsg}</span>
              </div>
            ) : (
              <form onSubmit={handleNewsletterSubmit} className="space-y-2 pt-1">
                <div className="flex">
                  <input
                    type="email"
                    required
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="ENTER YOUR EMAIL"
                    className="w-full bg-[#141414] border border-[#2A2A2A] px-3 py-2 text-xs font-mono text-white placeholder:text-[#555] focus:outline-none focus:border-[#00AEEF] rounded-none transition-colors"
                  />
                  <button
                    type="submit"
                    disabled={newsletterStatus === 'loading'}
                    className="px-3.5 bg-[#00AEEF] hover:bg-[#0093C7] text-black font-mono font-bold text-xs uppercase tracking-wider flex items-center justify-center shrink-0 transition-all cursor-pointer"
                  >
                    {newsletterStatus === 'loading' ? '...' : <Send className="w-3.5 h-3.5" />}
                  </button>
                </div>
                {newsletterStatus === 'error' && (
                  <p className="text-[10px] font-mono text-[#FF3B30] flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" /> {newsletterMsg}
                  </p>
                )}
              </form>
            )}
          </div>

          {/* Social Channels Section */}
          <div className="pt-3 border-t border-[#2A2A2A]/80 space-y-2">
            <span className="text-[10px] font-mono text-[#8A8A8A] uppercase tracking-wider block">
              FOLLOW OUR FIGHT LABS
            </span>
            <div className="grid grid-cols-3 gap-2">
              <a
                href="https://instagram.com/cornerhydration"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 border border-[#2A2A2A] bg-[#141414] hover:border-[#00AEEF] hover:bg-[#1a1a1a] text-white flex flex-col items-center justify-center space-y-1 transition-all group cursor-pointer"
              >
                <InstagramIcon className="w-4 h-4 text-[#8A8A8A] group-hover:text-[#00AEEF] transition-colors" />
                <span className="text-[9px] font-mono text-[#8A8A8A] group-hover:text-white">INSTAGRAM</span>
              </a>

              <a
                href="https://tiktok.com/@cornerhydration"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 border border-[#2A2A2A] bg-[#141414] hover:border-[#00AEEF] hover:bg-[#1a1a1a] text-white flex flex-col items-center justify-center space-y-1 transition-all group cursor-pointer"
              >
                <TikTokIcon className="w-4 h-4 text-[#8A8A8A] group-hover:text-[#00AEEF] transition-colors" />
                <span className="text-[9px] font-mono text-[#8A8A8A] group-hover:text-white">TIKTOK</span>
              </a>

              <a
                href="https://x.com/cornerhydration"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 border border-[#2A2A2A] bg-[#141414] hover:border-[#00AEEF] hover:bg-[#1a1a1a] text-white flex flex-col items-center justify-center space-y-1 transition-all group cursor-pointer"
              >
                <TwitterXIcon className="w-4 h-4 text-[#8A8A8A] group-hover:text-[#00AEEF] transition-colors" />
                <span className="text-[9px] font-mono text-[#8A8A8A] group-hover:text-white">X / TWITTER</span>
              </a>
            </div>
          </div>
        </div>

        {/* CARD 2: VIP PRE-LAUNCH ALLOCATION (Blue Styling) */}
        <div className="p-4 sm:p-5 border border-[#2A2A2A] bg-[#111111]/95 backdrop-blur-md space-y-3 rounded-none hover:border-[#00AEEF] transition-all duration-300 shadow-xl flex flex-col justify-between">
          <div className="space-y-2">
            <div className="flex items-center justify-between pb-2 border-b border-[#2A2A2A]">
              <div className="flex items-center space-x-2">
                <ShieldCheck className="w-4 h-4 text-[#00AEEF]" />
                <span className="text-xs font-mono font-bold text-[#00AEEF] uppercase tracking-wider">
                  02 // VIP ALLOCATION
                </span>
              </div>
              <span className="text-[10px] font-mono text-[#00AEEF] font-bold">BATCH 001</span>
            </div>

            <h3 className="text-sm sm:text-base font-extrabold text-white uppercase font-display tracking-tight leading-snug">
              {data.allocationCard?.title || 'VIP LAUNCH ALLOCATION'}
            </h3>

            <p className="text-base md:text-lg text-[#D6D6D6] leading-relaxed font-sans font-normal">
              {data.allocationCard?.description ||
                'Apply for priority allocation before general public release. Includes free samples and subscriber pricing.'}
            </p>

            {/* Allocation Form with Optional Phone */}
            {allocationStatus === 'success' ? (
              <div className="p-3 border border-[#00AEEF] bg-[#00AEEF]/10 text-[#00AEEF] text-xs font-mono space-y-1">
                <p className="font-bold uppercase">✓ ALLOCATION CONFIRMED</p>
                <p className="text-[11px] text-[#D6D6D6]">{allocationMsg}</p>
              </div>
            ) : (
              <form onSubmit={handleAllocationSubmit} className="space-y-2 pt-1">
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    required
                    value={allocationForm.name}
                    onChange={(e) => setAllocationForm({ ...allocationForm, name: e.target.value })}
                    placeholder="FULL NAME *"
                    className="bg-[#141414] border border-[#2A2A2A] px-2.5 py-1.5 text-xs font-mono text-white placeholder:text-[#555] focus:outline-none focus:border-[#00AEEF] rounded-none"
                  />
                  <input
                    type="email"
                    required
                    value={allocationForm.email}
                    onChange={(e) => setAllocationForm({ ...allocationForm, email: e.target.value })}
                    placeholder="EMAIL *"
                    className="bg-[#141414] border border-[#2A2A2A] px-2.5 py-1.5 text-xs font-mono text-white placeholder:text-[#555] focus:outline-none focus:border-[#00AEEF] rounded-none"
                  />
                </div>

                <div className="grid grid-cols-3 gap-2">
                  <input
                    type="text"
                    required
                    value={allocationForm.city}
                    onChange={(e) => setAllocationForm({ ...allocationForm, city: e.target.value })}
                    placeholder="CITY *"
                    className="bg-[#141414] border border-[#2A2A2A] px-2.5 py-1.5 text-xs font-mono text-white placeholder:text-[#555] focus:outline-none focus:border-[#00AEEF] rounded-none"
                  />
                  <input
                    type="text"
                    required
                    value={allocationForm.country}
                    onChange={(e) => setAllocationForm({ ...allocationForm, country: e.target.value })}
                    placeholder="COUNTRY *"
                    className="bg-[#141414] border border-[#2A2A2A] px-2.5 py-1.5 text-xs font-mono text-white placeholder:text-[#555] focus:outline-none focus:border-[#00AEEF] rounded-none"
                  />
                  <input
                    type="tel"
                    value={allocationForm.phone}
                    onChange={(e) => setAllocationForm({ ...allocationForm, phone: e.target.value })}
                    placeholder="PHONE (OPTIONAL)"
                    className="bg-[#141414] border border-[#2A2A2A] px-2.5 py-1.5 text-xs font-mono text-white placeholder:text-[#555] focus:outline-none focus:border-[#00AEEF] rounded-none"
                  />
                </div>

                {/* Checkboxes */}
                <div className="flex items-center justify-between text-[10px] font-mono text-[#D6D6D6] pt-0.5">
                  <label className="flex items-center gap-1.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={allocationForm.freeSamples}
                      onChange={(e) => setAllocationForm({ ...allocationForm, freeSamples: e.target.checked })}
                      className="accent-[#00AEEF] w-3 h-3"
                    />
                    <span>Free Samples</span>
                  </label>
                  <label className="flex items-center gap-1.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={allocationForm.launchDiscounts}
                      onChange={(e) => setAllocationForm({ ...allocationForm, launchDiscounts: e.target.checked })}
                      className="accent-[#00AEEF] w-3 h-3"
                    />
                    <span>Launch Discounts</span>
                  </label>
                </div>

                {allocationStatus === 'error' && (
                  <p className="text-[10px] font-mono text-[#FF3B30] flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" /> {allocationMsg}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={allocationStatus === 'loading'}
                  className="w-full py-2 bg-[#00AEEF] hover:bg-[#0093C7] text-black font-mono font-bold text-xs uppercase tracking-wider flex items-center justify-center space-x-1.5 transition-all shadow-[0_0_12px_rgba(0,174,239,0.3)] cursor-pointer"
                >
                  <span>{allocationStatus === 'loading' ? 'PROCESSING ALLOCATION...' : 'RESERVE ALLOCATION'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </form>
            )}
          </div>

          <div className="pt-2 border-t border-[#2A2A2A]/60 flex items-center justify-between text-[10px] font-mono text-[#8A8A8A]">
            <span>BATCH 001 ALLOCATION</span>
            <span className="text-[#00AEEF]">1,000 CANISTERS WORLDWIDE</span>
          </div>
        </div>

      </div>
    </div>
  );
}
