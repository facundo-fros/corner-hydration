'use client';

import React, { useState, useEffect } from 'react';
import { useCartStore, MAX_STOCK_PER_ITEM } from '@/lib/store/cartStore';
import { Elements } from '@stripe/react-stripe-js';
import { getStripeClient } from '@/lib/stripe/client';
import { StripeCheckoutForm } from './StripeCheckoutForm';
import { X, Trash2, Plus, Minus, ShieldCheck, Droplet, Atom, ShoppingBag } from 'lucide-react';

export const CartDrawer: React.FC = () => {
  const {
    isOpen,
    closeCart,
    items,
    removeItem,
    updateQuantity,
    getSubtotalCents,
    getShippingCents,
    getTaxCents,
    getTotalCents,
    getItemCount,
  } = useCartStore();

  const [checkoutStep, setCheckoutStep] = useState<'cart' | 'checkout' | 'success'>('cart');
  const [clientSecret, setClientSecret] = useState<string | null>(null);
  const [isLoadingSecret, setIsLoadingSecret] = useState(false);
  const [checkoutError, setCheckoutError] = useState<string | null>(null);

  // Reset checkout state when drawer closes
  useEffect(() => {
    if (!isOpen) {
      setTimeout(() => {
        setCheckoutStep('cart');
        setClientSecret(null);
        setCheckoutError(null);
      }, 300);
    }
  }, [isOpen]);

  const handleInitiateCheckout = async () => {
    if (items.length === 0) return;

    setIsLoadingSecret(true);
    setCheckoutError(null);

    try {
      const response = await fetch('/api/checkout/create-intent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          items: items.map((item) => ({ id: item.id, quantity: item.quantity })),
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.clientSecret) {
        throw new Error(data.error || 'Failed to initialize payment gateway.');
      }

      setClientSecret(data.clientSecret);
      setCheckoutStep('checkout');
    } catch (err: any) {
      console.error('[Checkout Error]:', err);
      setCheckoutError(err.message || 'Unable to connect to Stripe server.');
    } finally {
      setIsLoadingSecret(false);
    }
  };

  const subtotalCents = getSubtotalCents();
  const shippingCents = getShippingCents();
  const taxCents = getTaxCents();
  const totalCents = getTotalCents();
  const itemCount = getItemCount();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Dark Overlay Backdrop */}
      <div
        className="fixed inset-0 bg-black/80 backdrop-blur-sm transition-opacity duration-300"
        onClick={closeCart}
      />

      {/* Slide-out Cart Panel */}
      <div className="relative w-full max-w-md bg-[#0B0B0B] border-l border-[#2A2A2A] h-full flex flex-col z-10 text-white shadow-2xl rounded-none font-sans">
        
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-[#2A2A2A]">
          <div className="flex items-center space-x-3">
            <ShoppingBag className="w-5 h-5 text-[#00AEEF]" />
            <h2 className="font-heading font-extrabold text-base uppercase tracking-wider text-white">
              {checkoutStep === 'checkout'
                ? 'CHECKOUT // SECURE PAYMENT'
                : checkoutStep === 'success'
                ? 'ORDER CONFIRMED'
                : `YOUR GEAR // CHOOSE YOUR ROUNDS (${itemCount})`}
            </h2>
          </div>
          <button
            onClick={closeCart}
            className="p-2 text-[#D6D6D6] hover:text-white hover:bg-[#1A1A1A] rounded-none transition-colors"
            aria-label="Close cart"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {checkoutStep === 'cart' && (
            <>
              {items.length === 0 ? (
                <div className="h-64 flex flex-col items-center justify-center text-center space-y-4">
                  <div className="p-4 border border-[#2A2A2A] bg-[#141414] text-[#D6D6D6]">
                    <ShoppingBag className="w-8 h-8 text-[#00AEEF] stroke-1" />
                  </div>
                  <p className="font-heading font-bold text-sm uppercase tracking-wide text-white">
                    YOUR BAG IS EMPTY
                  </p>
                  <p className="text-xs text-[#D6D6D6] max-w-xs font-sans">
                    Equip your corner with clinical hydration before your next round.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {items.map((item) => (
                    <div
                      key={item.id}
                      className="p-4 border border-[#2A2A2A] bg-[#111111] flex items-center justify-between space-x-4 rounded-none"
                    >
                      <div className="flex-1 space-y-1">
                        <div className="flex justify-between">
                          <h3 className="font-heading font-bold text-sm uppercase tracking-wider text-white">
                            {item.name}
                          </h3>
                        </div>
                        <p className="text-xs text-[#00AEEF] font-mono uppercase">
                          FLAVOR: {item.flavor}
                        </p>
                        <p className="text-xs text-[#D6D6D6] font-mono">
                          ${(item.priceCents / 100).toFixed(2)} USD
                        </p>
                      </div>

                      {/* Quantity & Actions */}
                      <div className="flex items-center space-x-3">
                        <div className="flex items-center border border-[#2A2A2A] bg-[#0B0B0B]">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="p-1.5 hover:bg-[#2A2A2A] text-white transition-colors rounded-none"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="px-3 text-xs font-mono font-bold text-white">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            disabled={item.quantity >= MAX_STOCK_PER_ITEM}
                            className="p-1.5 hover:bg-[#2A2A2A] text-white disabled:opacity-30 transition-colors rounded-none"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <button
                          onClick={() => removeItem(item.id)}
                          className="p-1.5 text-red-400 hover:bg-red-950/40 transition-colors rounded-none"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}

          {checkoutStep === 'checkout' && clientSecret && (
            <div className="space-y-4">
              <Elements
                stripe={getStripeClient()}
                options={{
                  clientSecret,
                  appearance: {
                    theme: 'night',
                    variables: {
                      colorBackground: '#0B0B0B',
                      colorText: '#FFFFFF',
                      colorPrimary: '#00AEEF',
                      colorDanger: '#FF4D4D',
                      fontFamily: 'Inter, sans-serif',
                      borderRadius: '0px',
                    },
                  },
                }}
              >
                <StripeCheckoutForm
                  totalCents={totalCents}
                  onSuccess={() => setCheckoutStep('success')}
                  onCancel={() => setCheckoutStep('cart')}
                />
              </Elements>
            </div>
          )}

          {checkoutStep === 'success' && (
            <div className="py-12 flex flex-col items-center justify-center text-center space-y-6">
              <div className="w-16 h-16 border border-[#00AEEF] bg-[#00AEEF]/10 flex items-center justify-center text-[#00AEEF]">
                <ShieldCheck className="w-10 h-10" />
              </div>
              <div className="space-y-2">
                <h3 className="font-heading font-extrabold text-lg uppercase tracking-wider text-white">
                  ORDER CONFIRMED // PREPARED FOR THE RING
                </h3>
                <p className="text-xs text-[#D6D6D6] max-w-xs font-sans">
                  Your order has been authorized. A confirmation receipt has been dispatched.
                </p>
              </div>
              <button
                onClick={closeCart}
                className="w-full py-3 bg-[#00AEEF] hover:bg-[#0093C7] text-black font-sans text-xs font-black uppercase tracking-widest rounded-none"
              >
                RETURN TO CORNER
              </button>
            </div>
          )}
        </div>

        {/* Footer Breakdown & Trust Banner */}
        {checkoutStep === 'cart' && items.length > 0 && (
          <div className="p-6 border-t border-[#2A2A2A] bg-[#0E0E0E] space-y-4">
            
            {/* Price Calculations */}
            <div className="space-y-2 text-xs font-sans text-[#D6D6D6]">
              <div className="flex justify-between">
                <span>SUBTOTAL</span>
                <span className="font-mono font-bold text-white">${(subtotalCents / 100).toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>SHIPPING {subtotalCents >= 7000 && '(FREE OVER $70)'}</span>
                <span className="font-mono font-bold text-white">
                  {shippingCents === 0 ? 'FREE' : `$${(shippingCents / 100).toFixed(2)}`}
                </span>
              </div>
              <div className="flex justify-between">
                <span>ESTIMATED TAX (8%)</span>
                <span className="font-mono font-bold text-white">${(taxCents / 100).toFixed(2)}</span>
              </div>
              <div className="pt-2 border-t border-[#2A2A2A] flex justify-between text-sm font-bold text-white">
                <span className="font-heading tracking-wider">TOTAL</span>
                <span className="font-mono text-[#00AEEF] text-base font-black">
                  ${(totalCents / 100).toFixed(2)} USD
                </span>
              </div>
            </div>

            {/* Error Message */}
            {checkoutError && (
              <div className="p-3 bg-red-950/80 border border-red-500/50 text-red-200 text-xs font-mono">
                {checkoutError}
              </div>
            )}

            {/* Checkout Action Button */}
            <button
              onClick={handleInitiateCheckout}
              disabled={isLoadingSecret}
              className="w-full py-4 bg-[#00AEEF] hover:bg-[#0093C7] active:bg-[#007BFF] text-black font-sans text-xs font-black uppercase tracking-widest rounded-none transition-all shadow-[0_0_20px_rgba(0,174,239,0.3)] flex items-center justify-center space-x-2 disabled:opacity-50"
            >
              {isLoadingSecret ? (
                <>
                  <svg className="animate-spin h-4 w-4 text-black" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  <span>INITIALIZING SECURE CHECKOUT...</span>
                </>
              ) : (
                <span>PROCEED TO CHECKOUT // ${(totalCents / 100).toFixed(2)}</span>
              )}
            </button>

            {/* Athletic Trust Banner */}
            <div className="pt-3 border-t border-[#2A2A2A] flex items-center justify-center space-x-3 text-[10px] text-[#D6D6D6] font-mono tracking-tighter">
              <div className="flex items-center space-x-1">
                <Droplet className="w-3 h-3 text-[#39B54A]" />
                <Atom className="w-3 h-3 text-[#007BFF]" />
                <ShieldCheck className="w-3 h-3 text-[#00AEEF]" />
              </div>
              <span className="uppercase text-[#FFFFFF]">INFORMED SPORT CERTIFIED // DRUG-TESTED & CLINICAL</span>
            </div>

            {/* Drawer Legal Backup Links */}
            <div className="pt-2 border-t border-[#2A2A2A]/40 flex items-center justify-center space-x-2.5 text-[10px] font-mono text-[#8A8A8A]">
              <a href="/legal/terms" target="_blank" className="hover:text-[#00AEEF] transition-colors">TERMS</a>
              <span className="text-[#333]">//</span>
              <a href="/legal/privacy" target="_blank" className="hover:text-[#00AEEF] transition-colors">PRIVACY</a>
              <span className="text-[#333]">//</span>
              <a href="/legal/refunds" target="_blank" className="hover:text-[#00AEEF] transition-colors">REFUNDS</a>
              <span className="text-[#333]">//</span>
              <a href="/legal/shipping" target="_blank" className="hover:text-[#00AEEF] transition-colors">SHIPPING</a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
