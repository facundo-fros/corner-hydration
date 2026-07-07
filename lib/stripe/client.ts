import { loadStripe, Stripe } from '@stripe/stripe-js';

let stripePromise: Promise<Stripe | null>;

/**
 * Singleton helper to load Stripe on the client side.
 * Used for Stripe Checkout redirection or integrating Stripe Elements.
 */
export const getStripeClient = (): Promise<Stripe | null> => {
  if (!stripePromise) {
    const publishableKey = process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY;
    
    if (!publishableKey || publishableKey === 'pk_test_placeholder') {
      console.warn(
        'Stripe Client Warning: NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY is not configured or is a placeholder.'
      );
    }
    
    stripePromise = loadStripe(publishableKey || '');
  }
  return stripePromise;
};
