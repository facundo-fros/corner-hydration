'use client';

import React, { useState } from 'react';
import { CreditCard, Lock, ShieldCheck, AlertCircle, Zap } from 'lucide-react';

interface StripeCheckoutFormProps {
  onSuccess: () => void;
  onCancel: () => void;
  totalCents: number;
}

const CHECKOUT_PREVIEW_MESSAGE =
  'Interactive Concept Preview — Live Stripe checkout is disabled in this showcase build.';

export const StripeCheckoutForm: React.FC<StripeCheckoutFormProps> = ({
  onCancel,
  totalCents,
}) => {
  const [paymentTab, setPaymentTab] = useState<'card' | 'link'>('card');
  const [formData, setFormData] = useState({
    email: '',
    fullName: '',
    address: '',
    city: '',
    postalCode: '',
    country: '',
    cardNumber: '',
    expiry: '',
    cvc: '',
    linkPhone: '',
  });

  const [isProcessing, setIsProcessing] = useState(false);
  const [isLinkProcessing, setIsLinkProcessing] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [previewBanner, setPreviewBanner] = useState<string | null>(null);

  const resetFields = () => {
    setFormData({
      email: '',
      fullName: '',
      address: '',
      city: '',
      postalCode: '',
      country: '',
      cardNumber: '',
      expiry: '',
      cvc: '',
      linkPhone: '',
    });
  };

  const handleExpressStripeLink = async () => {
    setErrorMessage(null);
    setPreviewBanner(null);
    setIsLinkProcessing(true);

    await new Promise((resolve) => setTimeout(resolve, 400));

    setIsLinkProcessing(false);
    resetFields();
    setPreviewBanner(CHECKOUT_PREVIEW_MESSAGE);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setPreviewBanner(null);

    if (
      !formData.email.trim() ||
      !formData.fullName.trim() ||
      !formData.address.trim() ||
      !formData.city.trim() ||
      !formData.postalCode.trim() ||
      !formData.country.trim()
    ) {
      setErrorMessage('Please complete all required shipping & contact fields.');
      return;
    }

    if (paymentTab === 'card') {
      if (!formData.cardNumber.trim() || !formData.expiry.trim() || !formData.cvc.trim()) {
        setErrorMessage('Please enter your card number, expiration date, and CVC.');
        return;
      }
    }

    setIsProcessing(true);

    await new Promise((resolve) => setTimeout(resolve, 400));

    setIsProcessing(false);
    resetFields();
    setPreviewBanner(CHECKOUT_PREVIEW_MESSAGE);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5 text-white">
      {/* Express Checkout: Stripe Link */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-widest text-[#8A8A8A]">
          <span>EXPRESS CHECKOUT</span>
          <span className="text-[#00AEEF]">ENCRYPTED TLS 1.3</span>
        </div>
        <button
          type="button"
          onClick={handleExpressStripeLink}
          disabled={isLinkProcessing || isProcessing}
          className="w-full py-3 px-4 bg-[#00D66F]/15 hover:bg-[#00D66F]/25 border border-[#00D66F]/60 text-white font-mono text-xs font-bold uppercase tracking-wider rounded-none transition-all flex items-center justify-center space-x-2 cursor-pointer disabled:opacity-50"
        >
          {isLinkProcessing ? (
            <>
              <svg className="animate-spin h-4 w-4 text-[#00D66F]" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
              <span>CONNECTING TO STRIPE LINK...</span>
            </>
          ) : (
            <>
              <Zap className="w-4 h-4 text-[#00D66F]" />
              <span>PAY WITH STRIPE</span>
              <span className="px-1.5 py-0.5 bg-[#00D66F] text-black font-black text-[10px] tracking-normal">
                link
              </span>
            </>
          )}
        </button>
      </div>

      <div className="flex items-center gap-3">
        <div className="h-px flex-1 bg-[#2A2A2A]" />
        <span className="text-[10px] font-mono uppercase tracking-widest text-[#8A8A8A]">
          OR PAY WITH SHIPPING &amp; CARD
        </span>
        <div className="h-px flex-1 bg-[#2A2A2A]" />
      </div>

      {/* Contact & Shipping Details */}
      <div className="bg-[#0B0B0B] border border-[#2A2A2A] p-4 rounded-none space-y-3">
        <div className="flex items-center justify-between border-b border-[#2A2A2A] pb-2">
          <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#00AEEF]">
            01 // SHIPPING &amp; DISPATCH
          </span>
          <span className="text-[10px] font-mono text-[#8A8A8A]">REQUIRED *</span>
        </div>

        <div className="space-y-2">
          <input
            type="email"
            required
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            placeholder="EMAIL ADDRESS *"
            disabled={isProcessing || isLinkProcessing}
            className="w-full bg-[#141414] border border-[#2A2A2A] px-3 py-2 text-xs font-mono text-white placeholder:text-[#555] focus:outline-none focus:border-[#00AEEF] rounded-none transition-colors"
          />

          <input
            type="text"
            required
            value={formData.fullName}
            onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
            placeholder="FULL NAME *"
            disabled={isProcessing || isLinkProcessing}
            className="w-full bg-[#141414] border border-[#2A2A2A] px-3 py-2 text-xs font-mono text-white placeholder:text-[#555] focus:outline-none focus:border-[#00AEEF] rounded-none transition-colors"
          />

          <input
            type="text"
            required
            value={formData.address}
            onChange={(e) => setFormData({ ...formData, address: e.target.value })}
            placeholder="STREET ADDRESS *"
            disabled={isProcessing || isLinkProcessing}
            className="w-full bg-[#141414] border border-[#2A2A2A] px-3 py-2 text-xs font-mono text-white placeholder:text-[#555] focus:outline-none focus:border-[#00AEEF] rounded-none transition-colors"
          />

          <div className="grid grid-cols-3 gap-2">
            <input
              type="text"
              required
              value={formData.city}
              onChange={(e) => setFormData({ ...formData, city: e.target.value })}
              placeholder="CITY *"
              disabled={isProcessing || isLinkProcessing}
              className="bg-[#141414] border border-[#2A2A2A] px-2.5 py-2 text-xs font-mono text-white placeholder:text-[#555] focus:outline-none focus:border-[#00AEEF] rounded-none transition-colors"
            />
            <input
              type="text"
              required
              value={formData.postalCode}
              onChange={(e) => setFormData({ ...formData, postalCode: e.target.value })}
              placeholder="POSTAL *"
              disabled={isProcessing || isLinkProcessing}
              className="bg-[#141414] border border-[#2A2A2A] px-2.5 py-2 text-xs font-mono text-white placeholder:text-[#555] focus:outline-none focus:border-[#00AEEF] rounded-none transition-colors"
            />
            <input
              type="text"
              required
              value={formData.country}
              onChange={(e) => setFormData({ ...formData, country: e.target.value })}
              placeholder="COUNTRY *"
              disabled={isProcessing || isLinkProcessing}
              className="bg-[#141414] border border-[#2A2A2A] px-2.5 py-2 text-xs font-mono text-white placeholder:text-[#555] focus:outline-none focus:border-[#00AEEF] rounded-none transition-colors"
            />
          </div>
        </div>
      </div>

      {/* Stripe Elements Night-Theme Payment Box */}
      <div className="bg-[#0B0B0B] border border-[#2A2A2A] p-4 rounded-none space-y-3">
        <div className="flex items-center justify-between border-b border-[#2A2A2A] pb-2">
          <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#00AEEF]">
            02 // STRIPE PAYMENT ELEMENT
          </span>
          <div className="flex items-center space-x-1 text-[10px] font-mono text-[#8A8A8A]">
            <Lock className="w-3 h-3 text-[#00AEEF]" />
            <span>STRIPE SECURE</span>
          </div>
        </div>

        {/* Payment Method Tabs */}
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => setPaymentTab('card')}
            className={`py-2 px-3 border text-xs font-mono font-bold uppercase tracking-wider flex items-center justify-center space-x-1.5 rounded-none transition-all cursor-pointer ${
              paymentTab === 'card'
                ? 'border-[#00AEEF] bg-[#00AEEF]/15 text-[#00AEEF]'
                : 'border-[#2A2A2A] bg-[#141414] text-[#8A8A8A]'
            }`}
          >
            <CreditCard className="w-3.5 h-3.5" />
            <span>CARD</span>
          </button>

          <button
            type="button"
            onClick={() => setPaymentTab('link')}
            className={`py-2 px-3 border text-xs font-mono font-bold uppercase tracking-wider flex items-center justify-center space-x-1.5 rounded-none transition-all cursor-pointer ${
              paymentTab === 'link'
                ? 'border-[#00D66F] bg-[#00D66F]/15 text-[#00D66F]'
                : 'border-[#2A2A2A] bg-[#141414] text-[#8A8A8A]'
            }`}
          >
            <Zap className="w-3.5 h-3.5" />
            <span>STRIPE LINK</span>
          </button>
        </div>

        {paymentTab === 'card' ? (
          <div className="space-y-2 pt-1">
            <input
              type="text"
              required
              inputMode="numeric"
              value={formData.cardNumber}
              onChange={(e) => setFormData({ ...formData, cardNumber: e.target.value })}
              placeholder="CARD NUMBER (4242 •••• •••• 4242) *"
              disabled={isProcessing || isLinkProcessing}
              className="w-full bg-[#141414] border border-[#2A2A2A] px-3 py-2 text-xs font-mono text-white placeholder:text-[#555] focus:outline-none focus:border-[#00AEEF] rounded-none transition-colors"
            />
            <div className="grid grid-cols-2 gap-2">
              <input
                type="text"
                required
                value={formData.expiry}
                onChange={(e) => setFormData({ ...formData, expiry: e.target.value })}
                placeholder="MM / YY *"
                disabled={isProcessing || isLinkProcessing}
                className="bg-[#141414] border border-[#2A2A2A] px-3 py-2 text-xs font-mono text-white placeholder:text-[#555] focus:outline-none focus:border-[#00AEEF] rounded-none transition-colors"
              />
              <input
                type="text"
                required
                inputMode="numeric"
                value={formData.cvc}
                onChange={(e) => setFormData({ ...formData, cvc: e.target.value })}
                placeholder="CVC *"
                disabled={isProcessing || isLinkProcessing}
                className="bg-[#141414] border border-[#2A2A2A] px-3 py-2 text-xs font-mono text-white placeholder:text-[#555] focus:outline-none focus:border-[#00AEEF] rounded-none transition-colors"
              />
            </div>
          </div>
        ) : (
          <div className="space-y-2 pt-1">
            <p className="text-[11px] font-mono text-[#D6D6D6] leading-relaxed">
              Fast, 1-click checkout powered by Stripe Link. Confirm your mobile number to authorize with your saved Link credentials.
            </p>
            <input
              type="tel"
              value={formData.linkPhone}
              onChange={(e) => setFormData({ ...formData, linkPhone: e.target.value })}
              placeholder="MOBILE PHONE (OPTIONAL FOR 1-CLICK)"
              disabled={isProcessing || isLinkProcessing}
              className="w-full bg-[#141414] border border-[#2A2A2A] px-3 py-2 text-xs font-mono text-white placeholder:text-[#555] focus:outline-none focus:border-[#00D66F] rounded-none transition-colors"
            />
          </div>
        )}
      </div>

      {/* Validation Error Banner */}
      {errorMessage && (
        <div className="p-3 bg-red-950/80 border border-red-500/50 text-red-200 text-xs font-mono rounded-none flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0 text-red-400" />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* Sleek Concept Preview Feedback Banner */}
      {previewBanner && (
        <div
          role="status"
          aria-live="polite"
          className="p-3.5 bg-[#00AEEF]/10 border border-[#00AEEF] text-white text-xs font-mono rounded-none shadow-[0_0_20px_rgba(0,174,239,0.2)] flex items-start gap-2.5 animate-fade-in"
        >
          <ShieldCheck className="w-4 h-4 text-[#00AEEF] shrink-0 mt-0.5" />
          <div className="space-y-1">
            <p className="text-[10px] font-bold uppercase tracking-widest text-[#00AEEF]">
              CONCEPT SHOWCASE // STRIPE GATEWAY
            </p>
            <p className="text-xs text-[#FFFFFF] leading-relaxed">{previewBanner}</p>
          </div>
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex items-center space-x-3">
        <button
          type="button"
          onClick={onCancel}
          disabled={isProcessing || isLinkProcessing}
          className="w-1/3 py-3 bg-[#1A1A1A] border border-[#2A2A2A] hover:bg-[#2A2A2A] text-white font-sans text-xs font-bold uppercase tracking-wider rounded-none transition-colors disabled:opacity-50 cursor-pointer"
        >
          BACK
        </button>

        <button
          type="submit"
          disabled={isProcessing || isLinkProcessing}
          className="w-2/3 py-3 bg-[#00AEEF] hover:bg-[#0093C7] active:bg-[#007BFF] text-black font-sans text-xs font-black uppercase tracking-widest rounded-none transition-all duration-150 disabled:opacity-50 disabled:cursor-not-allowed shadow-[0_0_15px_rgba(0,174,239,0.3)] flex items-center justify-center space-x-2 cursor-pointer"
        >
          {isProcessing ? (
            <>
              <svg className="animate-spin h-4 w-4 text-black" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
              <span>PROCESSING...</span>
            </>
          ) : (
            <span>PAY NOW // ${(totalCents / 100).toFixed(2)} USD</span>
          )}
        </button>
      </div>
    </form>
  );
};

