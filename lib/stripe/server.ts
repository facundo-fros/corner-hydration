import Stripe from 'stripe';

const stripeSecretKey = process.env.STRIPE_SECRET_KEY || 'sk_test_placeholder';

export const stripeServer = new Stripe(stripeSecretKey, {
  apiVersion: '2025-02-24.acacia' as any,
  appInfo: {
    name: 'CORNER Hydration',
    version: '1.0.0',
  },
});

export const PRODUCT_CATALOG_CENTS: Record<string, { name: string; priceCents: number; flavor: string }> = {
  'watermelon': {
    name: 'CORNER™ Watermelon & Mint Tin',
    priceCents: 4500, // $45.00
    flavor: 'Watermelon & Mint',
  },
  'blue-raspberry': {
    name: 'CORNER™ Blue Raspberry Tin',
    priceCents: 4500, // $45.00
    flavor: 'Blue Raspberry',
  },
  'bundle-2pack': {
    name: 'CORNER™ Dual Pack (Watermelon + Blue Raspberry)',
    priceCents: 8000, // $80.00
    flavor: 'Dual Pack',
  },
};
