import { NextRequest, NextResponse } from 'next/server';
import { stripeServer, PRODUCT_CATALOG_CENTS } from '@/lib/stripe/server';

export interface CartItemInput {
  id: string;
  quantity: number;
}

export async function POST(req: NextRequest) {
  try {
    const secretKey = process.env.STRIPE_SECRET_KEY;
    if (!secretKey || secretKey === 'sk_test_placeholder') {
      return NextResponse.json(
        {
          error:
            'Stripe API keys are not configured. Please add your real STRIPE_SECRET_KEY and NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY to .env.local',
        },
        { status: 400 }
      );
    }

    const body = await req.json().catch(() => null);

    if (!body || !Array.isArray(body.items) || body.items.length === 0) {
      return NextResponse.json(
        { error: 'Invalid checkout request. Array of items is required.' },
        { status: 400 }
      );
    }

    const items: CartItemInput[] = body.items;

    // Bulletproof Server-Side Price Calculation
    let subtotalCents = 0;
    const validatedLineItems = [];

    for (const item of items) {
      if (!item.id || typeof item.quantity !== 'number' || item.quantity <= 0) {
        return NextResponse.json(
          { error: `Invalid item format or non-positive quantity for product ID: ${item.id}` },
          { status: 400 }
        );
      }

      const catalogProduct = PRODUCT_CATALOG_CENTS[item.id];
      if (!catalogProduct) {
        return NextResponse.json(
          { error: `Product ID "${item.id}" not found in server catalog.` },
          { status: 400 }
        );
      }

      // Enforce strict integer quantities
      const quantity = Math.min(Math.floor(item.quantity), 10);
      const lineTotalCents = catalogProduct.priceCents * quantity;
      subtotalCents += lineTotalCents;

      validatedLineItems.push({
        id: item.id,
        name: catalogProduct.name,
        flavor: catalogProduct.flavor,
        unitPriceCents: catalogProduct.priceCents,
        quantity,
        lineTotalCents,
      });
    }

    // Calculate shipping on server: Free shipping over $70 (7000 cents), otherwise $5.00 (500 cents)
    const shippingCents = subtotalCents >= 7000 ? 0 : 500;

    // Calculate taxes on server: estimated at 8%
    const taxCents = Math.round(subtotalCents * 0.08);

    // True server-authoritative total amount
    const totalAmountCents = subtotalCents + shippingCents + taxCents;

    if (totalAmountCents < 50) {
      return NextResponse.json(
        { error: 'Order total must be at least $0.50 USD.' },
        { status: 400 }
      );
    }

    // Create Stripe PaymentIntent with server-computed total
    const paymentIntent = await stripeServer.paymentIntents.create({
      amount: totalAmountCents,
      currency: 'usd',
      automatic_payment_methods: {
        enabled: true,
      },
      metadata: {
        itemCount: items.length.toString(),
        subtotalCents: subtotalCents.toString(),
        shippingCents: shippingCents.toString(),
        taxCents: taxCents.toString(),
        itemsSummary: JSON.stringify(
          validatedLineItems.map((i) => `${i.quantity}x ${i.name}`)
        ),
      },
    });

    console.log(`[Stripe Checkout] Created PaymentIntent ${paymentIntent.id} for $${(totalAmountCents / 100).toFixed(2)}`);

    return NextResponse.json({
      clientSecret: paymentIntent.client_secret,
      paymentIntentId: paymentIntent.id,
      amountCents: totalAmountCents,
      subtotalCents,
      shippingCents,
      taxCents,
      currency: 'usd',
      validatedLineItems,
    });
  } catch (error: any) {
    console.error('[Stripe Checkout Error]:', error);
    return NextResponse.json(
      { error: error?.message || 'Failed to create checkout payment intent.' },
      { status: 500 }
    );
  }
}
