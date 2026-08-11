'use client';

import React, { useState } from 'react';
import {
  PaymentElement,
  useStripe,
  useElements,
} from '@stripe/react-stripe-js';
import { useCartStore } from '@/lib/store/cartStore';

interface StripeCheckoutFormProps {
  onSuccess: () => void;
  onCancel: () => void;
  totalCents: number;
}

export const StripeCheckoutForm: React.FC<StripeCheckoutFormProps> = ({
  onSuccess,
  onCancel,
  totalCents,
}) => {
  const stripe = useStripe();
  const elements = useElements();
  const { clearCart } = useCartStore();

  const [isProcessing, setIsProcessing] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!stripe || !elements) {
      return;
    }

    setIsProcessing(true);
    setErrorMessage(null);

    const { error, paymentIntent } = await stripe.confirmPayment({
      elements,
      confirmParams: {
        return_url: `${window.location.origin}/checkout/success`,
      },
      redirect: 'if_required',
    });

    if (error && error.message) {
      console.error('[Payment Error]:', error.message);
      setErrorMessage(error.message);
      setIsProcessing(false);
    } else if (paymentIntent && paymentIntent.status === 'succeeded') {
      console.log('[Payment Succeeded]:', paymentIntent.id);
      clearCart();
      setIsProcessing(false);
      onSuccess();
    } else {
      setIsProcessing(false);
      onSuccess();
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 text-white">
      <div className="bg-[#0B0B0B] border border-[#2A2A2A] p-4 rounded-none">
        <PaymentElement
          options={{
            layout: 'tabs',
          }}
        />
      </div>

      {errorMessage && (
        <div className="p-3 bg-red-950/80 border border-red-500/50 text-red-200 text-xs font-mono rounded-none">
          {errorMessage}
        </div>
      )}

      <div className="flex items-center space-x-3">
        <button
          type="button"
          onClick={onCancel}
          disabled={isProcessing}
          className="w-1/3 py-3 bg-[#1A1A1A] border border-[#2A2A2A] hover:bg-[#2A2A2A] text-white font-sans text-xs font-bold uppercase tracking-wider rounded-none transition-colors disabled:opacity-50"
        >
          BACK
        </button>

        <button
          type="submit"
          disabled={!stripe || isProcessing}
          className="w-2/3 py-3 bg-[#00AEEF] hover:bg-[#0093C7] active:bg-[#007BFF] text-black font-sans text-xs font-black uppercase tracking-widest rounded-none transition-all duration-150 disabled:opacity-50 disabled:cursor-not-allowed shadow-[0_0_15px_rgba(0,174,239,0.3)] flex items-center justify-center space-x-2"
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
