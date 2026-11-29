'use client';

import React, { useState } from 'react';
import { CheckCircle2, AlertCircle, ArrowRight, Loader2, Mail, MessageSquare } from 'lucide-react';
import { SectionNewsletterContent, DEFAULT_LANDING_CONTENT } from '@/lib/content/defaults';

interface NewsletterSignupProps {
  content?: SectionNewsletterContent;
}

const WAITLIST_PREVIEW_MESSAGE =
  'Preview Mode — Thanks for testing the waitlist flow (external CRM intentionally disconnected).';
const CONTACT_PREVIEW_MESSAGE =
  'Concept Preview — Message simulated. Direct form routing is disabled in this demo.';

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

export default function NewsletterSignup({
  content = DEFAULT_LANDING_CONTENT.newsletter,
}: NewsletterSignupProps) {
  const [activeMode, setActiveMode] = useState<'waitlist' | 'contact'>('waitlist');

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    city: '',
    country: '',
    freeSamples: true,
    launchDiscounts: true,
  });

  const [contactData, setContactData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [feedbackMessage, setFeedbackMessage] = useState('');

  const data = content || DEFAULT_LANDING_CONTENT.newsletter;

  const handleWaitlistSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.city.trim() || !formData.country.trim()) {
      setStatus('error');
      setFeedbackMessage('Please fill in all required fields.');
      return;
    }

    setStatus('submitting');
    setFeedbackMessage('');

    await new Promise((resolve) => setTimeout(resolve, 400));

    setFormData({
      name: '',
      email: '',
      phone: '',
      city: '',
      country: '',
      freeSamples: true,
      launchDiscounts: true,
    });
    setStatus('success');
    setFeedbackMessage(WAITLIST_PREVIEW_MESSAGE);
  };

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactData.name.trim() || !contactData.email.trim() || !contactData.message.trim()) {
      setStatus('error');
      setFeedbackMessage('Please fill in your name, email, and message.');
      return;
    }

    setStatus('submitting');
    setFeedbackMessage('');

    await new Promise((resolve) => setTimeout(resolve, 400));

    setContactData({
      name: '',
      email: '',
      subject: '',
      message: '',
    });
    setStatus('success');
    setFeedbackMessage(CONTACT_PREVIEW_MESSAGE);
  };

  const handleSocialPreview = (e: React.MouseEvent) => {
    e.preventDefault();
    setStatus('success');
    setFeedbackMessage(WAITLIST_PREVIEW_MESSAGE);
  };

  return (
    <div className="max-w-7xl w-full mx-auto flex flex-col items-end text-right z-10 py-2">
      {/* Right-Aligned High-Contrast Container (Canister sits on Left) */}
      <div className="relative max-w-xl w-full bg-[#0B0B0B]/90 backdrop-blur-md border border-[#2A2A2A] p-6 md:p-8 flex flex-col items-start text-left space-y-3.5 rounded-none shadow-[0_0_50px_rgba(0,174,239,0.12)] ml-auto mr-0">
        {/* Subtle Ambient Glow */}
        <div className="absolute w-64 h-64 bg-[#00AEEF]/10 rounded-full filter blur-3xl pointer-events-none -z-10" />

        {/* Badge & Mode Switcher */}
        <div className="w-full flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 border border-[#2A2A2A] text-xs font-mono uppercase tracking-widest text-[#00AEEF] rounded-none">
            <span>{data.badgePrefix || 'RD 4'}</span>
            <span className="text-[#8A8A8A]">//</span>
            <span>{activeMode === 'waitlist' ? data.badgeLabel || 'EARLY ACCESS' : 'DIRECT INQUIRY'}</span>
          </div>

          <div className="inline-flex border border-[#2A2A2A] bg-[#141414]">
            <button
              type="button"
              onClick={() => {
                setActiveMode('waitlist');
                setStatus('idle');
                setFeedbackMessage('');
              }}
              className={`px-2.5 py-1 text-[10px] font-mono font-bold uppercase tracking-wider flex items-center gap-1 transition-colors cursor-pointer ${
                activeMode === 'waitlist'
                  ? 'bg-[#00AEEF] text-black'
                  : 'text-[#8A8A8A] hover:text-white'
              }`}
            >
              <Mail className="w-3 h-3" />
              <span>WAITLIST</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveMode('contact');
                setStatus('idle');
                setFeedbackMessage('');
              }}
              className={`px-2.5 py-1 text-[10px] font-mono font-bold uppercase tracking-wider flex items-center gap-1 transition-colors cursor-pointer ${
                activeMode === 'contact'
                  ? 'bg-[#00AEEF] text-black'
                  : 'text-[#8A8A8A] hover:text-white'
              }`}
            >
              <MessageSquare className="w-3 h-3" />
              <span>CONTACT</span>
            </button>
          </div>
        </div>

        {/* Heading */}
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-[#FFFFFF] font-display uppercase leading-tight">
          {activeMode === 'waitlist' ? (
            <>
              {data.headlineLine1 || 'RESERVE FIRST BATCH'} <br />
              <span className="text-[#00AEEF]">{data.headlineAccent || 'ALLOCATION'}</span>
            </>
          ) : (
            <>
              DIRECT TEAM <br />
              <span className="text-[#00AEEF]">CONTACT</span>
            </>
          )}
        </h2>

        <p className="text-base md:text-lg text-[#D6D6D6] max-w-md font-sans font-normal leading-relaxed">
          {activeMode === 'waitlist'
            ? data.subtitle ||
              'Join the exclusive VIP pre-launch list. Initial batch limited to 1,000 canisters worldwide.'
            : 'Reach out to our performance lab regarding athlete sponsorships, wholesale allocations, or press inquiries.'}
        </p>

        {/* Waitlist Form */}
        {activeMode === 'waitlist' ? (
          <form onSubmit={handleWaitlistSubmit} className="w-full max-w-md space-y-2.5">
            {/* 1. Name & Email */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="FULL NAME *"
                disabled={status === 'submitting'}
                className="bg-[#141414] border border-[#2A2A2A] px-3.5 py-2.5 text-xs font-mono text-white placeholder:text-[#555] focus:outline-none focus:border-[#00AEEF] rounded-none transition-colors"
              />
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="EMAIL ADDRESS *"
                disabled={status === 'submitting'}
                className="bg-[#141414] border border-[#2A2A2A] px-3.5 py-2.5 text-xs font-mono text-white placeholder:text-[#555] focus:outline-none focus:border-[#00AEEF] rounded-none transition-colors"
              />
            </div>

            {/* 2. City, Country & Phone (Optional) */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              <input
                type="text"
                required
                value={formData.city}
                onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                placeholder="CITY *"
                disabled={status === 'submitting'}
                className="bg-[#141414] border border-[#2A2A2A] px-3 py-2.5 text-xs font-mono text-white placeholder:text-[#555] focus:outline-none focus:border-[#00AEEF] rounded-none transition-colors"
              />
              <input
                type="text"
                required
                value={formData.country}
                onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                placeholder="COUNTRY *"
                disabled={status === 'submitting'}
                className="bg-[#141414] border border-[#2A2A2A] px-3 py-2.5 text-xs font-mono text-white placeholder:text-[#555] focus:outline-none focus:border-[#00AEEF] rounded-none transition-colors"
              />
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="PHONE (OPTIONAL)"
                disabled={status === 'submitting'}
                className="bg-[#141414] border border-[#2A2A2A] px-3 py-2.5 text-xs font-mono text-white placeholder:text-[#555] focus:outline-none focus:border-[#00AEEF] rounded-none transition-colors"
              />
            </div>

            {/* 3. Interest Checkboxes */}
            <div className="flex items-center justify-between text-xs font-mono text-[#D6D6D6] pt-1">
              <label className="flex items-center gap-1.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.freeSamples}
                  onChange={(e) => setFormData({ ...formData, freeSamples: e.target.checked })}
                  className="accent-[#00AEEF] w-3.5 h-3.5"
                />
                <span>Free Samples</span>
              </label>
              <label className="flex items-center gap-1.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.launchDiscounts}
                  onChange={(e) => setFormData({ ...formData, launchDiscounts: e.target.checked })}
                  className="accent-[#00AEEF] w-3.5 h-3.5"
                />
                <span>Launch Discounts</span>
              </label>
            </div>

            {status === 'error' && (
              <p className="text-xs font-mono text-[#FF3B30] flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" /> {feedbackMessage}
              </p>
            )}

            {status === 'success' && feedbackMessage && (
              <div
                role="status"
                aria-live="polite"
                className="p-3 border border-[#00AEEF] bg-[#00AEEF]/10 text-white text-xs font-mono rounded-none flex items-start gap-2 animate-fade-in"
              >
                <CheckCircle2 className="w-4 h-4 text-[#00AEEF] shrink-0 mt-0.5" />
                <span>{feedbackMessage}</span>
              </div>
            )}

            {/* CTA Button */}
            <button
              type="submit"
              disabled={status === 'submitting'}
              className="w-full py-3.5 bg-[#00AEEF] text-[#0B0B0B] font-bold text-xs font-mono uppercase tracking-wider rounded-none hover:bg-[#0093C7] transition-all disabled:opacity-50 flex items-center justify-center space-x-2 cursor-pointer shadow-[0_0_20px_rgba(0,174,239,0.25)]"
            >
              {status === 'submitting' ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>PROCESSING ALLOCATION...</span>
                </>
              ) : (
                <>
                  <span>{data.buttonText || 'RESERVE PRE-LAUNCH ACCESS'}</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>
        ) : (
          /* Contact Form */
          <form onSubmit={handleContactSubmit} className="w-full max-w-md space-y-2.5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <input
                type="text"
                required
                value={contactData.name}
                onChange={(e) => setContactData({ ...contactData, name: e.target.value })}
                placeholder="FULL NAME *"
                disabled={status === 'submitting'}
                className="bg-[#141414] border border-[#2A2A2A] px-3.5 py-2.5 text-xs font-mono text-white placeholder:text-[#555] focus:outline-none focus:border-[#00AEEF] rounded-none transition-colors"
              />
              <input
                type="email"
                required
                value={contactData.email}
                onChange={(e) => setContactData({ ...contactData, email: e.target.value })}
                placeholder="EMAIL ADDRESS *"
                disabled={status === 'submitting'}
                className="bg-[#141414] border border-[#2A2A2A] px-3.5 py-2.5 text-xs font-mono text-white placeholder:text-[#555] focus:outline-none focus:border-[#00AEEF] rounded-none transition-colors"
              />
            </div>

            <textarea
              required
              rows={2}
              value={contactData.message}
              onChange={(e) => setContactData({ ...contactData, message: e.target.value })}
              placeholder="YOUR MESSAGE OR INQUIRY *"
              disabled={status === 'submitting'}
              className="w-full bg-[#141414] border border-[#2A2A2A] px-3.5 py-2 text-xs font-mono text-white placeholder:text-[#555] focus:outline-none focus:border-[#00AEEF] rounded-none transition-colors resize-none"
            />

            {status === 'error' && (
              <p className="text-xs font-mono text-[#FF3B30] flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" /> {feedbackMessage}
              </p>
            )}

            {status === 'success' && feedbackMessage && (
              <div
                role="status"
                aria-live="polite"
                className="p-3 border border-[#00AEEF] bg-[#00AEEF]/10 text-white text-xs font-mono rounded-none flex items-start gap-2 animate-fade-in"
              >
                <CheckCircle2 className="w-4 h-4 text-[#00AEEF] shrink-0 mt-0.5" />
                <span>{feedbackMessage}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={status === 'submitting'}
              className="w-full py-3.5 bg-[#00AEEF] text-[#0B0B0B] font-bold text-xs font-mono uppercase tracking-wider rounded-none hover:bg-[#0093C7] transition-all disabled:opacity-50 flex items-center justify-center space-x-2 cursor-pointer shadow-[0_0_20px_rgba(0,174,239,0.25)]"
            >
              {status === 'submitting' ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>DISPATCHING MESSAGE...</span>
                </>
              ) : (
                <>
                  <span>SEND DIRECT MESSAGE</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>
        )}

        {/* Guarantee Text & Social Media Links */}
        <div className="w-full max-w-md flex items-center justify-between pt-1">
          <p className="text-[11px] font-mono text-[#8A8A8A] tracking-tight">
            {data.guaranteeText || 'NO SPAM. IMMEDIATE PROTOCOL DISCLOSURE.'}
          </p>

          <div className="flex items-center space-x-2">
            <button
              type="button"
              onClick={handleSocialPreview}
              className="p-2 border border-[#2A2A2A] bg-[#141414] hover:border-[#00AEEF] hover:bg-[#1a1a1a] text-[#8A8A8A] hover:text-[#00AEEF] transition-all cursor-pointer"
              aria-label="Instagram"
            >
              <InstagramIcon className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={handleSocialPreview}
              className="p-2 border border-[#2A2A2A] bg-[#141414] hover:border-[#00AEEF] hover:bg-[#1a1a1a] text-[#8A8A8A] hover:text-[#00AEEF] transition-all cursor-pointer"
              aria-label="TikTok"
            >
              <TikTokIcon className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={handleSocialPreview}
              className="p-2 border border-[#2A2A2A] bg-[#141414] hover:border-[#00AEEF] hover:bg-[#1a1a1a] text-[#8A8A8A] hover:text-[#00AEEF] transition-all cursor-pointer"
              aria-label="X (Twitter)"
            >
              <TwitterXIcon className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

